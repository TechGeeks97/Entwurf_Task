import { Theme } from "@/types/Theme";

const sharedTheme = {
  spacing: {
    xs: "0.25rem",
    sm: "0.5rem",
    md: "1rem",
    lg: "1.5rem",
    xl: "2rem",
    xxl: "3rem",
  },
  fonts: {
    primary: "'Dazzed', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
    secondary: "'FH Lecturis', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
    raleway: "var(--font-raleway), 'Raleway', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
  },

  fontWeights: {
    normal: 400,
    medium: 500,
    semibold: 600,
    bold: 700,
  },
  typography: {
    primary: {
      xs: {
        fontSize: "2.5rem",
        lineHeight: "2.75rem",
      },
      s: {
        fontSize: "2.5rem",
        lineHeight: "2.75rem",
      },
      m: {
        fontSize: "2.75rem",
        lineHeight: "3rem",
      },
      l: {
        fontSize: "3.375rem",
        lineHeight: "3.5rem",
      },
      xl: {
        fontSize: "4rem",
        lineHeight: "4rem",
      },
    },
    secondary: {
      xs: {
        fontSize: "1.75rem",
        lineHeight: "2rem",
      },
      s: {
        fontSize: "1.875rem",
        lineHeight: "2rem",
      },
      m: {
        fontSize: "2rem",
        lineHeight: "2.25rem",
      },
      l: {
        fontSize: "2.5rem",
        lineHeight: "3rem",
      },
      xl: {
        fontSize: "3rem",
        lineHeight: "3.5rem",
      },
    },
    tertiary: {
      xs: {
        fontSize: "1.125rem",
        lineHeight: "1.5rem",
      },
      s: {
        fontSize: "1.25rem",
        lineHeight: "1.75rem",
      },
      m: {
        fontSize: "1.25rem",
        lineHeight: "1.75rem",
      },
      l: {
        fontSize: "1.375rem",
        lineHeight: "2rem",
      },
      xl: {
        fontSize: "1.5rem",
        lineHeight: "2.25rem",
      },
    },
    quaternary: {
      regular: {
        xs: {
          fontSize: "0.875rem",
          lineHeight: "1.125rem",
        },
        s: {
          fontSize: "1rem",
          lineHeight: "1.25rem",
        },
        m: {
          fontSize: "1rem",
          lineHeight: "1.25rem",
        },
        l: {
          fontSize: "1.125rem",
          lineHeight: "1.5rem",
        },
        xl: {
          fontSize: "1.3125rem",
          lineHeight: "1.75rem",
        },
      },
      bold: {
        xs: {
          fontSize: "0.875rem",
          lineHeight: "1.125rem",
        },
        "m-s": {
          fontSize: "1rem",
          lineHeight: "1.25rem",
        },
        l: {
          fontSize: "1.125rem",
          lineHeight: "1.5rem",
        },
        xl: {
          fontSize: "1.3125rem",
          lineHeight: "1.75rem",
        },
      },
    },
    bodycopy: {
      regular: {
        xs: {
          fontSize: "0.875rem",
          lineHeight: "1.25rem",
        },
        s: {
          fontSize: "0.875rem",
          lineHeight: "1.125rem",
        },
        m: {
          fontSize: "0.9375rem",
          lineHeight: "1.125rem",
        },
        l: {
          fontSize: "1rem",
          lineHeight: "1.25rem",
        },
        xl: {
          fontSize: "1.125rem",
          lineHeight: "1.75rem",
        },
      },
      large: {
        xs: {
          fontSize: "0.9375rem",
          lineHeight: "1.375rem",
        },
        s: {
          fontSize: "0.9375rem",
          lineHeight: "1.375rem",
        },
        m: {
          fontSize: "1rem",
          lineHeight: "1.5rem",
        },
        l: {
          fontSize: "1.1875rem",
          lineHeight: "1.75rem",
        },
        xl: {
          fontSize: "1.3125rem",
          lineHeight: "2rem",
        },
      },
    },
    button: {
      "s-xs": {
        fontSize: "0.875rem",
        lineHeight: "1rem",
      },
      xl: {
        fontSize: "1rem",
        lineHeight: "1.5rem",
      },
    },
    components: {
      playlist: {
        title: {
          xs: {
            fontSize: "1rem",
            lineHeight: "1.25rem",
          },
          s: {
            fontSize: "1rem",
            lineHeight: "1.25rem",
          },
          m: {
            fontSize: "1.125rem",
            lineHeight: "1.3125rem",
          },
          l: {
            fontSize: "1.1875rem",
            lineHeight: "1.5rem",
          },
          xl: {
            fontSize: "1.3125rem",
            lineHeight: "1.75rem",
          },
        },
        description: {
          s: {
            fontSize: "0.875rem",
            lineHeight: "1.25rem",
          },
          l: {
            fontSize: "0.875rem",
            lineHeight: "1.25rem",
          },
          xl: {
            fontSize: "1rem",
            lineHeight: "1.5rem",
          },
        },
      },
      album: {
        title: {
          l: {
            fontSize: "1.0625rem",
            lineHeight: "1.5rem",
          },
          xl: {
            fontSize: "1.3125rem",
            lineHeight: "1.5rem",
          },
        },
        description: {
          l: {
            fontSize: "0.9375rem",
            lineHeight: "1.375rem",
          },
          xl: {
            fontSize: "1rem",
            lineHeight: "1.5rem",
          },
        },
        code: {
          l: {
            fontSize: "0.75rem",
            lineHeight: "1.125rem",
          },
          xl: {
            fontSize: "0.875rem",
            lineHeight: "1.5rem",
          },
        },
      },
      collection: {
        title: {
          s: {
            fontSize: "1rem",
            lineHeight: "1.1875rem",
          },
          m: {
            fontSize: "1.125rem",
            lineHeight: "1.3125rem",
          },
          l: {
            fontSize: "1.375rem",
            lineHeight: "1.625rem",
          },
          xl: {
            fontSize: "1.5rem",
            lineHeight: "1.75rem",
          },
        },
      },
      "playlist-collections": {
        "sub-info": {
          s: {
            fontSize: "0.75rem",
            lineHeight: "0.75rem",
          },
          l: {
            fontSize: "0.8125rem",
            lineHeight: "0.875rem",
          },
          xl: {
            fontSize: "0.875rem",
            lineHeight: "1rem",
          },
        },
      },
      features: {
        description: {
          "m-s": {
            fontSize: "0.8125rem",
            lineHeight: "1rem",
          },
          l: {
            fontSize: "0.875rem",
            lineHeight: "1.125rem",
          },
          xl: {
            fontSize: "1rem",
            lineHeight: "1.25rem",
          },
        },
      },
      footer: {
        newsletter: {
          heading: {
            fontSize: "1.125rem",
            lineHeight: "1.5rem",
          },
          input: {
            fontSize: "1rem",
            lineHeight: "1.25rem",
          },
          button: {
            fontSize: "1rem",
            lineHeight: "1.5rem",
          },
        },
        navLink: {
          fontSize: "1rem",
          lineHeight: "1.5rem",
        },
        legalLink: {
          fontSize: "0.875rem",
          lineHeight: "1.25rem",
        },
        copyright: {
          fontSize: "0.875rem",
          lineHeight: "1.25rem",
        },
      },
    },
    quinary: {
      xs: {
        fontSize: "0.875rem",
        lineHeight: "1.125rem",
      },
      s: {
        fontSize: "0.9375rem",
        lineHeight: "1.25rem",
      },
      m: {
        fontSize: "1rem",
        lineHeight: "1.25rem",
      },
      l: {
        fontSize: "1rem",
        lineHeight: "1.3125rem",
      },
      xl: {
        fontSize: "1.125rem",
        lineHeight: "1.5rem",
      },
    },
    regular: {
      xs: {
        fontSize: "0.875rem",
        lineHeight: "1.125rem",
      },
      s: {
        fontSize: "1rem",
        lineHeight: "1.25rem",
      },
      m: {
        fontSize: "1rem",
        lineHeight: "1.25rem",
      },
      l: {
        fontSize: "1.125rem",
        lineHeight: "1.5rem",
      },
      xl: {
        fontSize: "1.3125rem",
        lineHeight: "1.75rem",
      },
    },
    bold: {
      xs: {
        fontSize: "0.875rem",
        lineHeight: "1.125rem",
      },
      "m-s": {
        fontSize: "1rem",
        lineHeight: "1.25rem",
      },
      l: {
        fontSize: "1.125rem",
        lineHeight: "1.5rem",
      },
      xl: {
        fontSize: "1.3125rem",
        lineHeight: "1.75rem",
      },
    },
    lineHeights: {
      tight: 1.2,
      normal: 1.5,
      relaxed: 1.75,
    },
  },
  borderRadius: {
    sm: "4px",
    md: "6px",
    lg: "16px",
    xl: "24px",
    full: "50%",
  },
  zIndex: {
    base: 1,
    dropdown: 100,
    sticky: 200,
    overlay: 300,
    modal: 400,
  },
  breakpoints: {
    mobile: "768px",
    tablet: "1024px",
    desktop: "1440px",
  },
  container: {
    maxWidth: "1440px",
    padding: {
      mobile: "1rem",
      tablet: "2rem",
      desktop: "2rem",
    },
  },
  transitions: {
    fast: "0.15s ease",
    base: "0.2s ease",
    slow: "0.3s ease",
  },
};

const sharedColors = {
  black: "#191919",
  pink: "#F8AFFF",
  lime: "#B8FF48",
  blue: "#47FCF3",
  purple: "#6D3EFF",
  orange: "#FC6917",
  green: "#71FF66",
  transparent: "transparent",
  shades: {
    shade1: "#2C2C2C",
    shade2: "#3C3C3C",
    shade3: "#8C8C8C",
    shade4: "#BBBBBC",
    shade5: "#D8D8D8",
    shade6: "#EFEFEF",
  },
};

export const lightTheme: Theme = {
  palette: {
    background: "#ffffff",
    surface: "#f5f5f5",
    text: "#191919",
    textSecondary: "#737373",
    textTertiary: "#a3a3a3",
    primary: "#10b981",
    accent: "#3b82f6",
    border: "#e5e5e5",
    accentDark: "#1a1a1a",
    white: "#ffffff",
    footerGradient: {
      start: "#0a0a0a",
      end: "#000000",
    },
    ...sharedColors,
  },
  ...sharedTheme,
};

export const darkTheme: Theme = {
  palette: {
    background: "#1a1a1a",
    surface: "#262626",
    text: "#ffffff",
    textSecondary: "#a3a3a3",
    textTertiary: "#737373",
    primary: "#10b981",
    accent: "#3b82f6",
    border: "#404040",
    accentDark: "#1a1a1a",
    white: "#ffffff",
    footerGradient: {
      start: "#0a0a0a",
      end: "#000000",
    },
    ...sharedColors,
  },
  ...sharedTheme,
};
