


import { MD3LightTheme, MD3DarkTheme } from "react-native-paper";




export const lightTheme = {
    ...MD3LightTheme,
    colors: {
        ...MD3LightTheme.colors,
        primary: '#4CAF50', // Greenish accent color
        background: '#FDFBFF',
        card: '#FDFBFF',
        text: '#191C1D',
        border: '#C4C7C8',
        notification: '#FFB4AB',
        primaryContainer: '#BEE9FF',
        onPrimaryContainer: '#001F2C',
        secondaryContainer: '#D2E6F2',
        onSecondaryContainer: '#0E1E26',
        tertiaryContainer: '#DDE1FF',
        onTertiaryContainer: '#1A1A36',
        surface: '#FDFBFF',
        onSurface: '#191C1D',
        surfaceVariant: '#DDE3E8',
        onSurfaceVariant: '#41484D',
        outline: '#71787D',
        inverseOnSurface: '#F0F1F3',
        inverseSurface: '#2E3132',
        primaryFixed: '#BEE9FF',
        onPrimaryFixed: '#001F2C',
        secondaryFixed: '#D2E6F2',
        onSecondaryFixed: '#0E1E26',
        tertiaryFixed: '#DDE1FF',
        onTertiaryFixed: '#1A1A36',
        surfaceDim: '#D9DADD',
        surfaceBright: '#F8FAFB',
        surfaceContainerLowest: '#FFFFFF',
        surfaceContainerLow: '#F2F4F5',
        surfaceContainer: '#ECEEF0',
        surfaceContainerHigh: '#E6E8E9',
        surfaceContainerHighest: '#E1E3E4',
    },
};

export const darkTheme = {
    ...MD3DarkTheme,
    colors: {
        ...MD3DarkTheme.colors,
        primary: '#8BC34A', // Greenish accent color for dark theme
        background: '#191C1D',
        card: '#212526',
        text: '#E1E3E4',
        border: '#3F484B',
        notification: '#93000A',
        primaryContainer: '#004C68',
        onPrimaryContainer: '#BEE9FF',
        secondaryContainer: '#344A53',
        onSecondaryContainer: '#D2E6F2',
        tertiaryContainer: '#3F4162',
        onTertiaryContainer: '#DDE1FF',
        surface: '#191C1D',
        onSurface: '#E1E3E4',
        surfaceVariant: '#41484D',
        onSurfaceVariant: '#C1C7CD',
        outline: '#8B9297',
        inverseOnSurface: '#191C1D',
        inverseSurface: '#E1E3E4',
        primaryFixed: '#BEE9FF',
        onPrimaryFixed: '#001F2C',
        secondaryFixed: '#D2E6F2',
        onSecondaryFixed: '#0E1E26',
        tertiaryFixed: '#DDE1FF',
        onTertiaryFixed: '#1A1A36',
        surfaceDim: '#111415',
        surfaceBright: '#373A3B',
        surfaceContainerLowest: '#0E1112',
        surfaceContainerLow: '#191C1D',
        surfaceContainer: '#1D2021',
        surfaceContainerHigh: '#282A2C',
        surfaceContainerHighest: '#333537',
    },
};
