'use client'

import { ChakraProvider, extendTheme } from '@chakra-ui/react'

const theme = extendTheme({
    colors: {
        brand: {
            500: "#A435F0",
            hover: "#8710d8",
        },
        dark: {
            900: "#1C1D1F",
            800: "#2d2f31",
        }
    },
    fonts: {
        heading: 'var(--font-sora), sans-serif',
        body: 'var(--font-sora), sans-serif',
    },
    fontWeights: {
        normal: 400,
        medium: 500,
        semibold: 600,
        bold: 700,
        extrabold: 800,
    },
    fontSizes: {
        xs: "0.75rem",     // 12px
        sm: "0.875rem",    // 14px
        md: "1rem",        // 16px
        lg: "1.125rem",    // 18px
        xl: "1.25rem",     // 20px
        "2xl": "1.5rem",   // 24px
        "3xl": "1.875rem", // 30px
        "4xl": "2.25rem",  // 36px
    },
    components: {
        Button: {
            baseStyle: {
                fontWeight: "bold",
                borderRadius: "md",
            },
        },
        Heading: {
            baseStyle: {
                fontWeight: "extrabold",
            },
        },
    },
})

export function Providers({ children }) {
    return (
        <ChakraProvider theme={theme}>
            {children}
        </ChakraProvider>
    )
}
