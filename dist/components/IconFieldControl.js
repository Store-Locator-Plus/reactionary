import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useId, useState } from 'react';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import ButtonBase from '@mui/material/ButtonBase';
import Dialog from '@mui/material/Dialog';
import DialogContent from '@mui/material/DialogContent';
import DialogTitle from '@mui/material/DialogTitle';
import IconButton from '@mui/material/IconButton';
import Stack from '@mui/material/Stack';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import CloseIcon from '@mui/icons-material/Close';
import GridViewIcon from '@mui/icons-material/GridView';
import PermMediaIcon from '@mui/icons-material/PermMedia';
/** Edit an image URL or choose an image using the supplied catalog or media picker. */
export function IconFieldControl({ disabled, error, helpText, icons = [], id, inputProps, label, name, onChange, placeholder, selectMedia, text, value, }) {
    var _a, _b, _c, _d;
    const [selectorOpen, setSelectorOpen] = useState(false);
    const titleId = useId();
    const chooseMarker = (_a = text === null || text === void 0 ? void 0 : text.chooseMarker) !== null && _a !== void 0 ? _a : 'Choose marker';
    const close = (_b = text === null || text === void 0 ? void 0 : text.close) !== null && _b !== void 0 ? _b : 'Close';
    const mediaLibrary = (_c = text === null || text === void 0 ? void 0 : text.mediaLibrary) !== null && _c !== void 0 ? _c : 'Media Library';
    const useMedia = (_d = text === null || text === void 0 ? void 0 : text.useMedia) !== null && _d !== void 0 ? _d : 'Use this image';
    return (_jsxs(Stack, { spacing: 1.25, children: [_jsx(TextField, { id: id, disabled: disabled, error: Boolean(error), fullWidth: true, helperText: error || helpText, name: name, onChange: (event) => onChange(event.target.value), label: label, placeholder: placeholder, slotProps: { htmlInput: inputProps }, value: value }), _jsxs(Stack, { direction: "row", sx: {
                    alignItems: "center",
                    flexWrap: "wrap",
                    gap: 1
                }, children: [_jsx(Button, { disabled: disabled || !selectMedia, onClick: () => selectMedia === null || selectMedia === void 0 ? void 0 : selectMedia(onChange), startIcon: _jsx(PermMediaIcon, {}), type: "button", variant: "outlined", children: mediaLibrary }), _jsx(Button, { disabled: disabled || icons.length === 0, onClick: () => setSelectorOpen(true), startIcon: _jsx(GridViewIcon, {}), type: "button", variant: "outlined", children: chooseMarker }), value !== '' && (_jsx(Box, { component: "img", alt: `${label} preview`, src: value, sx: {
                            height: 40,
                            ml: 0.5,
                            objectFit: 'contain',
                            width: 40,
                        } }))] }), _jsxs(Dialog, { "aria-labelledby": titleId, fullWidth: true, maxWidth: "md", onClose: () => setSelectorOpen(false), open: selectorOpen, children: [_jsxs(DialogTitle, { component: "div", id: titleId + '-header', sx: {
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                        }, children: [_jsx(Typography, { component: "h2", id: titleId, variant: "h6", children: chooseMarker }), _jsx(IconButton, { "aria-label": close, onClick: () => setSelectorOpen(false), title: close, children: _jsx(CloseIcon, {}) })] }), _jsx(DialogContent, { dividers: true, children: _jsx(Box, { sx: {
                                display: 'grid',
                                gap: 1,
                                gridTemplateColumns: 'repeat(auto-fill, minmax(64px, 1fr))',
                            }, children: icons.map((icon) => (_jsx(ButtonBase, { "aria-label": `${useMedia}: ${icon.label}`, "aria-pressed": value === icon.url, disabled: disabled, onClick: () => {
                                    onChange(icon.url);
                                    setSelectorOpen(false);
                                }, sx: {
                                    border: 1,
                                    borderColor: value === icon.url
                                        ? 'primary.main'
                                        : 'divider',
                                    borderRadius: 1,
                                    minHeight: 64,
                                    p: 1,
                                }, title: icon.label, children: _jsx(Box, { component: "img", alt: "", src: icon.url, sx: {
                                        height: 40,
                                        objectFit: 'contain',
                                        width: 40,
                                    } }) }, icon.url))) }) })] })] }));
}
//# sourceMappingURL=IconFieldControl.js.map