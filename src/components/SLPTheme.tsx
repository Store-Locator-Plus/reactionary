/**
 * Shared Store Locator Plus Material UI theme.
 * Version: 2610.20.02
 */
import React from 'react';
import { SLP_ACTIVE_PALETTE } from '../SLPBrandPalette';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import type { ThemeOptions } from '@mui/material/styles';
import { green } from '@mui/material/colors';

/**
 * SLP Color Palette Configuration
 * Blue primary actions, gold secondary actions, and supporting brand colors.
 */
const slpThemeOptions: ThemeOptions = {
    palette: {
        primary: {
            main: SLP_ACTIVE_PALETTE.blue,
        },
        secondary: {
            main: SLP_ACTIVE_PALETTE.gold,
            contrastText: '#000',
        },
        error: {
            main: SLP_ACTIVE_PALETTE.red,
            light: SLP_ACTIVE_PALETTE.blush,
        },
        warning: {
            main: SLP_ACTIVE_PALETTE.gold,
        },
        success: {
            main: green[800],
            light: SLP_ACTIVE_PALETTE.mint,
        },
    },
};

export const slpTheme = createTheme(slpThemeOptions);

export type SLPThemeProviderProps = {
    children: React.ReactNode;
};

/**
 * SLP Theme Provider
 * Wraps the application with MUI ThemeProvider configured with SLP color palette.
 * This ensures components using color="secondary" use the SLP brand color.
 */
export const SLPThemeProvider: React.FC<SLPThemeProviderProps> = ({ children }) => (
    <ThemeProvider theme={slpTheme}>{children}</ThemeProvider>
);

export default SLPThemeProvider;
