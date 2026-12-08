import { jsx as _jsx, Fragment as _Fragment, jsxs as _jsxs } from "react/jsx-runtime";
/**
 * Shared styles for Store Locator Plus React components.
 * Version: 2611.10.02
 */
import { useInsertionEffect } from 'react';
import { SLP_ACTIVE_PALETTE } from '../SLPBrandPalette';
import CssBaseline from '@mui/material/CssBaseline';
import GlobalStyles from '@mui/material/GlobalStyles';
import isolateWordPressAdminStyles from './isolateWordPressAdminStyles';
/**
 * Global styles for Store Locator Plus custom components.
 * Uses Material UI CssBaseline to reset CSS.
 */
const SLPGlobalStyles = () => {
    useInsertionEffect(isolateWordPressAdminStyles, []);
    return (_jsxs(_Fragment, { children: [_jsx(CssBaseline, {}), _jsx(GlobalStyles, { styles: (theme) => ({
                    // Let MUI's notched outline own the border instead of WordPress's native input styles.
                    '.MuiOutlinedInput-root input.MuiOutlinedInput-input': {
                        border: 0,
                        boxShadow: 'none',
                        backgroundColor: 'transparent',
                        minHeight: 0,
                        padding: '16.5px 14px',
                    },
                    '.MuiOutlinedInput-root input.MuiOutlinedInput-input:focus': {
                        boxShadow: 'none',
                        outline: 0,
                    },
                    '.MuiOutlinedInput-root.MuiInputBase-sizeSmall input.MuiOutlinedInput-input': {
                        padding: '8.5px 14px',
                    },
                    '.MuiOutlinedInput-root.MuiInputBase-adornedStart input.MuiOutlinedInput-input': {
                        paddingLeft: 0,
                    },
                    '.MuiOutlinedInput-root.MuiInputBase-adornedEnd input.MuiOutlinedInput-input': {
                        paddingRight: 0,
                    },
                    // Keep spacing when MUI clears margins on the last accordion in a wrapper.
                    ':root .MuiPaper-root.MuiAccordion-root, :root .MuiPaper-root.MuiAccordion-root.Mui-expanded': {
                        marginBlockEnd: theme.spacing(2),
                    },
                    '.MuiAccordionSummary-root': {
                        fontFamily: theme.typography.fontFamily,
                        fontSize: theme.typography.pxToRem(16),
                        fontWeight: theme.typography.fontWeightMedium,
                        backgroundColor: SLP_ACTIVE_PALETTE.blush,
                        transition: 'background-color 0.3s ease',
                    },
                    '.MuiAccordionSummary-root.Mui-expanded': {
                        backgroundColor: `${SLP_ACTIVE_PALETTE.blush} !important`,
                    },
                    '.MuiAccordionSummary-root:not(.Mui-expanded)': {
                        backgroundColor: `${SLP_ACTIVE_PALETTE.blush} !important`,
                    },
                    '.MuiAccordionSummary-root:hover': {
                        backgroundColor: SLP_ACTIVE_PALETTE.blush,
                    },
                    '.MuiToolbar-root': {
                        minHeight: 'inherit',
                    },
                    '.MuiDataGrid-columnHeader:focus, .MuiDataGrid-columnHeader:focus-within, .MuiDataGrid-cell:focus, .MuiDataGrid-cell:focus-within': {
                        outline: 'none !important',
                        boxShadow: 'none !important',
                    },
                    // Custom DataGrid poppers can omit the Paper surface used by MUI's default popper.
                    '.MuiMenu-root .MuiPaper-root, .MuiDataGrid-menu .MuiPaper-root, .MuiDataGrid-menu:not(:has(.MuiPaper-root))': {
                        backgroundColor: '#ffffff',
                        border: '1px solid #cccccc',
                        boxShadow: '0 4px 8px rgba(0, 0, 0, 0.15)',
                    },
                    // Ensure MUI Select dropdown arrow is properly styled without double icons
                    '.MuiSelect-icon': {
                        right: '8px',
                        zIndex: 1,
                    },
                    '.MuiSelect-iconOpen': {
                        transform: 'rotate(180deg)',
                    },
                }) })] }));
};
export default SLPGlobalStyles;
//# sourceMappingURL=SLPGlobalStyles.js.map