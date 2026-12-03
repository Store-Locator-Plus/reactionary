import selectorParser from 'postcss-selector-parser';

const coreStylesheetPath = /\/(?:wp-admin\/css\/|wp-includes\/).+\.css$|\/wp-admin\/load-styles\.php$/;
const wrapperExclusion = ':where(:not(div.react-wrapper, div.react-wrapper *))';
const exclusionNode = selectorParser().astSync(wrapperExclusion).first.first;
const processedSheets = new WeakSet<CSSStyleSheet>();

const excludeReactWrapper = selectorParser(selectors => {
    selectors.each(selector => {
        if (selector.nodes.some(node => node.toString().trim() === wrapperExclusion)) {
            return;
        }

        // Add the exclusion to the element being styled, before any pseudo-element.
        let firstPseudoElement: selectorParser.Node | undefined;
        for (const node of selector.nodes) {
            if (node.type === 'combinator') {
                firstPseudoElement = undefined;
            } else if (!firstPseudoElement && selectorParser.isPseudoElement(node)) {
                firstPseudoElement = node;
            }
        }

        if (firstPseudoElement) {
            selector.insertBefore(firstPseudoElement, exclusionNode.clone());
        } else {
            selector.append(exclusionNode.clone());
        }
    });
});

/** Recognize linked core styles without touching locator themes or plugin styles. */
function coreStylesheetUrl(sheet: CSSStyleSheet, origin: string): URL | null {
    if (!sheet.href) {
        return null;
    }

    const url = new URL(sheet.href);
    return url.origin === origin && coreStylesheetPath.test(url.pathname) ? url : null;
}

/** Transform a readable sheet in place so its original order and URL base are preserved. */
function excludeWrapperFromSheet(sheet: CSSStyleSheet): void {
    if (processedSheets.has(sheet)) {
        return;
    }

    let rules: CSSRuleList;
    try {
        rules = sheet.cssRules;
    } catch {
        // Browsers deny CSSOM access to some stylesheets, including cross-origin redirects.
        return;
    }

    processedSheets.add(sheet);
    excludeWrapperFromRules(rules);
}

/** Apply the exclusion separately to each selector, including rules inside media queries. */
function excludeWrapperFromRules(rules: CSSRuleList): void {
    for (const rule of Array.from(rules)) {
        if ('selectorText' in rule) {
            const styleRule = rule as CSSStyleRule;
            try {
                styleRule.selectorText = excludeReactWrapper.processSync(styleRule.selectorText);
            } catch {
                // Preserve selectors the parser cannot read.
            }
        }

        if ('cssRules' in rule) {
            excludeWrapperFromRules((rule as CSSGroupingRule).cssRules);
        }
    }
}

/** Scope linked core CSS and inline CSS attached to the corresponding WordPress handles. */
function scopeCoreStylesheets(doc: Document): void {
    const coreHandles = new Set<string>();
    const sheets = Array.from(doc.styleSheets);
    for (const sheet of sheets) {
        const url = coreStylesheetUrl(sheet, doc.location.origin);
        if (!url) {
            continue;
        }

        const handleId = sheet.ownerNode instanceof Element ? sheet.ownerNode.id : '';
        if (handleId.endsWith('-css')) {
            coreHandles.add(handleId.slice(0, -4));
        }

        if (url.pathname.endsWith('/load-styles.php')) {
            // Older WordPress versions concatenate core sheets and split load[] across parameters.
            url.searchParams.forEach((value, name) => {
                if (name === 'load' || name.startsWith('load[')) {
                    value.split(',').forEach(handle => coreHandles.add(handle));
                }
            });
        }

        excludeWrapperFromSheet(sheet);
    }

    for (const sheet of sheets) {
        const node = sheet.ownerNode;
        if (node instanceof HTMLStyleElement && node.id.endsWith('-inline-css') &&
            coreHandles.has(node.id.slice(0, -11))) {
            excludeWrapperFromSheet(sheet);
        }
    }
}

/** Exclude React wrappers from core admin selectors before paint and as sheets are loaded. */
export default function isolateWordPressAdminStyles(): (() => void) | undefined {
    if (typeof document === 'undefined' || !document.body?.classList.contains('wp-admin') ||
        typeof CSS === 'undefined' || !CSS.supports(`selector(${wrapperExclusion})`)) {
        return;
    }

    const scopeStyles = () => scopeCoreStylesheets(document);
    scopeStyles();

    const stylesheetElements = 'link[rel~="stylesheet"], style';
    const observer = new MutationObserver(records => {
        const stylesheetAdded = records.some(record =>
            record.target instanceof HTMLStyleElement || Array.from(record.addedNodes).some(node =>
                node instanceof Element && (node.matches(stylesheetElements) || node.querySelector(stylesheetElements)),
            ),
        );
        if (stylesheetAdded) {
            scopeStyles();
        }
    });
    observer.observe(document.documentElement, { childList: true, subtree: true });
    // Linked styles can finish loading after the insertion observer runs.
    const onLoad = (event: Event) => {
        if (event.target instanceof HTMLLinkElement && event.target.relList.contains('stylesheet')) {
            scopeStyles();
        }
    };
    document.addEventListener('load', onLoad, true);

    return () => {
        observer.disconnect();
        document.removeEventListener('load', onLoad, true);
    };
}
