import React from 'react';
export interface IconFieldOption {
    label: string;
    url: string;
}
export interface IconFieldControlProps {
    disabled?: boolean;
    error?: string;
    helpText?: React.ReactNode;
    icons?: readonly IconFieldOption[];
    id?: string;
    inputProps?: React.InputHTMLAttributes<HTMLInputElement>;
    label: string;
    name: string;
    onChange: (url: string) => void;
    placeholder?: string;
    selectMedia?: (onSelect: (url: string) => void) => void;
    text?: {
        chooseMarker?: string;
        close?: string;
        mediaLibrary?: string;
        useMedia?: string;
    };
    value: string;
}
/** Edit an image URL or choose an image using the supplied catalog or media picker. */
export declare function IconFieldControl({ disabled, error, helpText, icons, id, inputProps, label, name, onChange, placeholder, selectMedia, text, value, }: IconFieldControlProps): JSX.Element;
//# sourceMappingURL=IconFieldControl.d.ts.map