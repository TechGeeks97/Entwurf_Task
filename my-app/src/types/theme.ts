export interface Theme {
  palette: {
    // Semantic colors
    background: string;
    surface: string;
    text: string;
    textSecondary: string;
    textTertiary: string;
    primary: string;
    accent: string;
    border: string;
    // Design-specific colors
    accentDark: string; // #1a1a1a
    white: string;
    transparent: string; // transparent
    footerGradient: {
      start: string;
      end: string;
    };
    // Color palette from design system
    // Uncategorized colors
    black: string; // #191919
    pink: string; // #F8AFFF
    lime: string; // #B8FF48
    blue: string; // #47FCF3
    purple: string; // #6D3EFF
    orange: string; // #FC6917
    green: string; // #71FF66
    // Black shades gradient
    shades: {
      shade1: string; // #2C2C2C
      shade2: string; // #3C3C3C
      shade3: string; // #8C8C8C
      shade4: string; // #BBBBBC
      shade5: string; // #D8D8D8
      shade6: string; // #EFEFEF
    };
  };
  spacing: {
    xs: string;
    sm: string;
    md: string;
    lg: string;
    xl: string;
    xxl: string;
  };
  fonts: {
    primary: string; // Dazzed - Heading font
    secondary: string; // FH Lecturis - Body font
    raleway: string; // Raleway - Google Font
  };
  fontSizes: {
    sm: string;
    md: string;
    lg: string;
    xl: string;
    "2xl": string;
    "3xl": string;
  };
  fontWeights: {
    normal: number;
    medium: number;
    semibold: number;
    bold: number;
  };
  typography: {
    // Primary font (FH Lecturis Rounded Test Bold) sizes from design system
    primary: {
      xs: {
        fontSize: string; // 40px
        lineHeight: string; // 44px
      };
      s: {
        fontSize: string; // 40px
        lineHeight: string; // 44px
      };
      m: {
        fontSize: string; // 44px
        lineHeight: string; // 48px
      };
      l: {
        fontSize: string; // 54px
        lineHeight: string; // 56px
      };
      xl: {
        fontSize: string; // 64px
        lineHeight: string; // 64px
      };
    };
    // Secondary font (FH Lecturis Rounded Test Bold) sizes from design system
    secondary: {
      xs: {
        fontSize: string; // 28px
        lineHeight: string; // 32px
      };
      s: {
        fontSize: string; // 30px
        lineHeight: string; // 32px
      };
      m: {
        fontSize: string; // 32px
        lineHeight: string; // 36px
      };
      l: {
        fontSize: string; // 40px
        lineHeight: string; // 48px
      };
      xl: {
        fontSize: string; // 48px
        lineHeight: string; // 56px
      };
    };
    // Tertiary font (Dazzed SemiBold) sizes from design system
    tertiary: {
      xs: {
        fontSize: string; // 18px
        lineHeight: string; // 24px
      };
      s: {
        fontSize: string; // 20px
        lineHeight: string; // 28px
      };
      m: {
        fontSize: string; // 20px
        lineHeight: string; // 28px
      };
      l: {
        fontSize: string; // 22px
        lineHeight: string; // 32px
      };
      xl: {
        fontSize: string; // 24px
        lineHeight: string; // 36px
      };
    };
     // Quinary font (Dazzed Regular) sizes from design system
     quinary: {
      xs: {
        fontSize: string; // 14px
        lineHeight: string; // 18px
      };
      s: {
        fontSize: string; // 15px
        lineHeight: string; // 20px
      };
      m: {
        fontSize: string; // 16px
        lineHeight: string; // 20px
      };
      l: {
        fontSize: string; // 16px
        lineHeight: string; // 21px
      };
      xl: {
        fontSize: string; // 18px
        lineHeight: string; // 24px
      };
    };
    // Quaternary font (Dazzed Regular/Bold) sizes from design system
    quaternary: {
      regular: {
        xs: {
          fontSize: string; // 14px
          lineHeight: string; // 18px
        };
        s: {
          fontSize: string; // 16px
          lineHeight: string; // 20px
        };
        m: {
          fontSize: string; // 16px
          lineHeight: string; // 20px
        };
        l: {
          fontSize: string; // 18px
          lineHeight: string; // 24px
        };
        xl: {
          fontSize: string; // 21px
          lineHeight: string; // 28px
        };
      };
      bold: {
        xs: {
          fontSize: string; // 14px
          lineHeight: string; // 18px
        };
        "m-s": {
          fontSize: string; // 16px
          lineHeight: string; // 20px
        };
        l: {
          fontSize: string; // 18px
          lineHeight: string; // 24px
        };
        xl: {
          fontSize: string; // 21px
          lineHeight: string; // 28px
        };
      };
    };
    // Bodycopy font (Dazzed Regular) sizes from design system
    bodycopy: {
      regular: {
        xs: {
          fontSize: string; // 14px
          lineHeight: string; // 20px
        };
        s: {
          fontSize: string; // 14px
          lineHeight: string; // 18px
        };
        m: {
          fontSize: string; // 15px
          lineHeight: string; // 18px
        };
        l: {
          fontSize: string; // 16px
          lineHeight: string; // 20px
        };
        xl: {
          fontSize: string; // 18px
          lineHeight: string; // 28px
        };
      };
      large: {
        xs: {
          fontSize: string; // 15px
          lineHeight: string; // 22px
        };
        s: {
          fontSize: string; // 15px
          lineHeight: string; // 22px
        };
        m: {
          fontSize: string; // 16px
          lineHeight: string; // 24px
        };
        l: {
          fontSize: string; // 19px
          lineHeight: string; // 28px
        };
        xl: {
          fontSize: string; // 21px
          lineHeight: string; // 32px
        };
      };
    };
    // Button font (Dazzed Regular) sizes from design system
    button: {
      "s-xs": {
        fontSize: string; // 14px
        lineHeight: string; // 16px
      };
      xl: {
        fontSize: string; // 16px
        lineHeight: string; // 24px
      };
    };
    // Component-specific typography
    components: {
      // Playlist component typography
      playlist: {
        title: {
          xs: {
            fontSize: string; // 16px
            lineHeight: string; // 20px
          };
          s: {
            fontSize: string; // 16px
            lineHeight: string; // 20px
          };
          m: {
            fontSize: string; // 18px
            lineHeight: string; // 21px
          };
          l: {
            fontSize: string; // 19px
            lineHeight: string; // 24px
          };
          xl: {
            fontSize: string; // 21px
            lineHeight: string; // 28px
          };
        };
        description: {
          s: {
            fontSize: string; // 14px
            lineHeight: string; // 20px
          };
          l: {
            fontSize: string; // 14px
            lineHeight: string; // 20px
          };
          xl: {
            fontSize: string; // 16px
            lineHeight: string; // 24px
          };
        };
      };
      // Album component typography
      album: {
        title: {
          l: {
            fontSize: string; // 17px
            lineHeight: string; // 24px
          };
          xl: {
            fontSize: string; // 21px
            lineHeight: string; // 24px
          };
        };
        description: {
          l: {
            fontSize: string; // 15px
            lineHeight: string; // 22px
          };
          xl: {
            fontSize: string; // 16px
            lineHeight: string; // 24px
          };
        };
        code: {
          l: {
            fontSize: string; // 12px
            lineHeight: string; // 18px
          };
          xl: {
            fontSize: string; // 14px
            lineHeight: string; // 24px
          };
        };
      };
      // Collection component typography
      collection: {
        title: {
          s: {
            fontSize: string; // 16px
            lineHeight: string; // 19px
          };
          m: {
            fontSize: string; // 18px
            lineHeight: string; // 21px
          };
          l: {
            fontSize: string; // 22px
            lineHeight: string; // 26px
          };
          xl: {
            fontSize: string; // 24px
            lineHeight: string; // 28px
          };
        };
      };
      // Playlist-collections component typography
      "playlist-collections": {
        "sub-info": {
          s: {
            fontSize: string; // 12px
            lineHeight: string; // 12px
          };
          l: {
            fontSize: string; // 13px
            lineHeight: string; // 14px
          };
          xl: {
            fontSize: string; // 14px
            lineHeight: string; // 16px
          };
        };
      };
      // Features component typography
      features: {
        description: {
          "m-s": {
            fontSize: string; // 13px
            lineHeight: string; // 16px
          };
          l: {
            fontSize: string; // 14px
            lineHeight: string; // 18px
          };
          xl: {
            fontSize: string; // 16px
            lineHeight: string; // 20px
          };
        };
      };
      // Footer component typography (Dazzed Regular)
      footer: {
        newsletter: {
          heading: {
            fontSize: string; // 18px
            lineHeight: string; // 24px
          };
          input: {
            fontSize: string; // 16px
            lineHeight: string; // 20px
          };
          button: {
            fontSize: string; // 16px
            lineHeight: string; // 24px
          };
        };
        navLink: {
          fontSize: string; // 16px
          lineHeight: string; // 24px
        };
        legalLink: {
          fontSize: string; // 14px
          lineHeight: string; // 20px
        };
        copyright: {
          fontSize: string; // 14px
          lineHeight: string; // 20px
        };
      };
    };
   
    // Legacy fontSizes (for backward compatibility)
    fontSizes: {
      xs: string;
      sm: string;
      base: string;
      lg: string;
      xl: string;
      "2xl": string;
      "3xl": string;
      "4xl": string;
    };
    // Note: fontWeights removed from typography (use top-level theme.fontWeights instead)
    lineHeights: {
      tight: number;
      normal: number;
      relaxed: number;
    };
  };
  borderRadius: {
    sm: string;
    md: string;
    lg: string;
    xl: string;
    full: string;
  };
  zIndex: {
    base: number;
    dropdown: number;
    sticky: number;
    overlay: number;
    modal: number;
  };
  breakpoints: {
    mobile: string;
    tablet: string;
    desktop: string;
  };
  container: {
    maxWidth: string;
    padding: {
      mobile: string;
      tablet: string;
      desktop: string;
    };
  };
  transitions: {
    fast: string;
    base: string;
    slow: string;
  };
}

// Shared theme values (same for both light and dark modes)
const sharedTheme = {
  spacing: {
    xs: "0.25rem", // 4px
    sm: "0.5rem", // 8px
    md: "1rem", // 16px
    lg: "1.5rem", // 24px
    xl: "2rem", // 32px
    xxl: "3rem", // 48px
  },
  fonts: {
    primary: "'Dazzed', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
    secondary: "'FH Lecturis', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
    raleway: "var(--font-raleway), 'Raleway', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
  },
  fontSizes: {
    sm: "0.875rem", // 14px
    md: "1rem", // 16px
    lg: "1.125rem", // 18px
    xl: "1.25rem", // 20px
    "2xl": "1.5rem", // 24px
    "3xl": "2rem", // 32px
  },
  fontWeights: {
    normal: 400,
    medium: 500,
    semibold: 600,
    bold: 700,
  },
  typography: {
    // Primary font (FH Lecturis Rounded Test Bold) sizes from design system
    primary: {
      xs: {
        fontSize: "2.5rem", // 40px
        lineHeight: "2.75rem", // 44px
      },
      s: {
        fontSize: "2.5rem", // 40px
        lineHeight: "2.75rem", // 44px
      },
      m: {
        fontSize: "2.75rem", // 44px
        lineHeight: "3rem", // 48px
      },
      l: {
        fontSize: "3.375rem", // 54px
        lineHeight: "3.5rem", // 56px
      },
      xl: {
        fontSize: "4rem", // 64px
        lineHeight: "4rem", // 64px
      },
    },
    // Secondary font (FH Lecturis Rounded Test Bold) sizes from design system
    secondary: {
      xs: {
        fontSize: "1.75rem", // 28px
        lineHeight: "2rem", // 32px
      },
      s: {
        fontSize: "1.875rem", // 30px
        lineHeight: "2rem", // 32px
      },
      m: {
        fontSize: "2rem", // 32px
        lineHeight: "2.25rem", // 36px
      },
      l: {
        fontSize: "2.5rem", // 40px
        lineHeight: "3rem", // 48px
      },
      xl: {
        fontSize: "3rem", // 48px
        lineHeight: "3.5rem", // 56px
      },
    },
    // Tertiary font (Dazzed SemiBold) sizes from design system
    tertiary: {
      xs: {
        fontSize: "1.125rem", // 18px
        lineHeight: "1.5rem", // 24px
      },
      s: {
        fontSize: "1.25rem", // 20px
        lineHeight: "1.75rem", // 28px
      },
      m: {
        fontSize: "1.25rem", // 20px
        lineHeight: "1.75rem", // 28px
      },
      l: {
        fontSize: "1.375rem", // 22px
        lineHeight: "2rem", // 32px
      },
      xl: {
        fontSize: "1.5rem", // 24px
        lineHeight: "2.25rem", // 36px
      },
    },
    // Quaternary font (Dazzed Regular/Bold) sizes from design system
    quaternary: {
      regular: {
        xs: {
          fontSize: "0.875rem", // 14px
          lineHeight: "1.125rem", // 18px
        },
        s: {
          fontSize: "1rem", // 16px
          lineHeight: "1.25rem", // 20px
        },
        m: {
          fontSize: "1rem", // 16px
          lineHeight: "1.25rem", // 20px
        },
        l: {
          fontSize: "1.125rem", // 18px
          lineHeight: "1.5rem", // 24px
        },
        xl: {
          fontSize: "1.3125rem", // 21px
          lineHeight: "1.75rem", // 28px
        },
      },
      bold: {
        xs: {
          fontSize: "0.875rem", // 14px
          lineHeight: "1.125rem", // 18px
        },
        "m-s": {
          fontSize: "1rem", // 16px
          lineHeight: "1.25rem", // 20px
        },
        l: {
          fontSize: "1.125rem", // 18px
          lineHeight: "1.5rem", // 24px
        },
        xl: {
          fontSize: "1.3125rem", // 21px
          lineHeight: "1.75rem", // 28px
        },
      },
    },
    // Bodycopy font (Dazzed Regular) sizes from design system
    bodycopy: {
      regular: {
        xs: {
          fontSize: "0.875rem", // 14px
          lineHeight: "1.25rem", // 20px
        },
        s: {
          fontSize: "0.875rem", // 14px
          lineHeight: "1.125rem", // 18px
        },
        m: {
          fontSize: "0.9375rem", // 15px
          lineHeight: "1.125rem", // 18px
        },
        l: {
          fontSize: "1rem", // 16px
          lineHeight: "1.25rem", // 20px
        },
        xl: {
          fontSize: "1.125rem", // 18px
          lineHeight: "1.75rem", // 28px
        },
      },
      large: {
        xs: {
          fontSize: "0.9375rem", // 15px
          lineHeight: "1.375rem", // 22px
        },
        s: {
          fontSize: "0.9375rem", // 15px
          lineHeight: "1.375rem", // 22px
        },
        m: {
          fontSize: "1rem", // 16px
          lineHeight: "1.5rem", // 24px
        },
        l: {
          fontSize: "1.1875rem", // 19px
          lineHeight: "1.75rem", // 28px
        },
        xl: {
          fontSize: "1.3125rem", // 21px
          lineHeight: "2rem", // 32px
        },
      },
    },
    // Button font (Dazzed Regular) sizes from design system
    button: {
      "s-xs": {
        fontSize: "0.875rem", // 14px
        lineHeight: "1rem", // 16px
      },
      xl: {
        fontSize: "1rem", // 16px
        lineHeight: "1.5rem", // 24px
      },
    },
    // Component-specific typography
    components: {
      // Playlist component typography (Dazzed SemiBold for title, Dazzed Regular for description)
      playlist: {
        title: {
          xs: {
            fontSize: "1rem", // 16px
            lineHeight: "1.25rem", // 20px
          },
          s: {
            fontSize: "1rem", // 16px
            lineHeight: "1.25rem", // 20px
          },
          m: {
            fontSize: "1.125rem", // 18px
            lineHeight: "1.3125rem", // 21px
          },
          l: {
            fontSize: "1.1875rem", // 19px
            lineHeight: "1.5rem", // 24px
          },
          xl: {
            fontSize: "1.3125rem", // 21px
            lineHeight: "1.75rem", // 28px
          },
        },
        description: {
          s: {
            fontSize: "0.875rem", // 14px
            lineHeight: "1.25rem", // 20px
          },
          l: {
            fontSize: "0.875rem", // 14px
            lineHeight: "1.25rem", // 20px
          },
          xl: {
            fontSize: "1rem", // 16px
            lineHeight: "1.5rem", // 24px
          },
        },
      },
      // Album component typography (Dazzed SemiBold for title, Dazzed Regular for description and code)
      album: {
        title: {
          l: {
            fontSize: "1.0625rem", // 17px
            lineHeight: "1.5rem", // 24px
          },
          xl: {
            fontSize: "1.3125rem", // 21px
            lineHeight: "1.5rem", // 24px
          },
        },
        description: {
          l: {
            fontSize: "0.9375rem", // 15px
            lineHeight: "1.375rem", // 22px
          },
          xl: {
            fontSize: "1rem", // 16px
            lineHeight: "1.5rem", // 24px
          },
        },
        code: {
          l: {
            fontSize: "0.75rem", // 12px
            lineHeight: "1.125rem", // 18px
          },
          xl: {
            fontSize: "0.875rem", // 14px
            lineHeight: "1.5rem", // 24px
          },
        },
      },
      // Collection component typography (Raleway Regular for xl/m, Dazzed Regular for l/s)
      collection: {
        title: {
          s: {
            fontSize: "1rem", // 16px
            lineHeight: "1.1875rem", // 19px
          },
          m: {
            fontSize: "1.125rem", // 18px
            lineHeight: "1.3125rem", // 21px
          },
          l: {
            fontSize: "1.375rem", // 22px
            lineHeight: "1.625rem", // 26px
          },
          xl: {
            fontSize: "1.5rem", // 24px
            lineHeight: "1.75rem", // 28px
          },
        },
      },
      // Playlist-collections component typography (Dazzed Regular)
      "playlist-collections": {
        "sub-info": {
          s: {
            fontSize: "0.75rem", // 12px
            lineHeight: "0.75rem", // 12px
          },
          l: {
            fontSize: "0.8125rem", // 13px
            lineHeight: "0.875rem", // 14px
          },
          xl: {
            fontSize: "0.875rem", // 14px
            lineHeight: "1rem", // 16px
          },
        },
      },
      // Features component typography (Dazzed Regular)
      features: {
        description: {
          "m-s": {
            fontSize: "0.8125rem", // 13px
            lineHeight: "1rem", // 16px
          },
          l: {
            fontSize: "0.875rem", // 14px
            lineHeight: "1.125rem", // 18px
          },
          xl: {
            fontSize: "1rem", // 16px
            lineHeight: "1.25rem", // 20px
          },
        },
      },
      // Footer component typography (Dazzed Regular)
      footer: {
        newsletter: {
          heading: {
            fontSize: "1.125rem", // 18px
            lineHeight: "1.5rem", // 24px
          },
          input: {
            fontSize: "1rem", // 16px
            lineHeight: "1.25rem", // 20px
          },
          button: {
            fontSize: "1rem", // 16px
            lineHeight: "1.5rem", // 24px
          },
        },
        navLink: {
          fontSize: "1rem", // 16px
          lineHeight: "1.5rem", // 24px
        },
        legalLink: {
          fontSize: "0.875rem", // 14px
          lineHeight: "1.25rem", // 20px
        },
        copyright: {
          fontSize: "0.875rem", // 14px
          lineHeight: "1.25rem", // 20px
        },
      },
    },
    // Quinary font (Dazzed Regular) sizes from design system
    quinary: {
      xs: {
        fontSize: "0.875rem", // 14px
        lineHeight: "1.125rem", // 18px
      },
      s: {
        fontSize: "0.9375rem", // 15px
        lineHeight: "1.25rem", // 20px
      },
      m: {
        fontSize: "1rem", // 16px
        lineHeight: "1.25rem", // 20px
      },
      l: {
        fontSize: "1rem", // 16px
        lineHeight: "1.3125rem", // 21px
      },
      xl: {
        fontSize: "1.125rem", // 18px
        lineHeight: "1.5rem", // 24px
      },
    },
    // Legacy fontSizes (for backward compatibility)
    fontSizes: {
      xs: "0.75rem", // 12px
      sm: "0.8125rem", // 13px
      base: "0.875rem", // 14px
      lg: "1rem", // 16px
      xl: "1.125rem", // 18px
      "2xl": "1.5rem", // 24px
      "3xl": "2.25rem", // 36px
      "4xl": "3rem", // 48px
    },
    // Note: fontWeights removed - use top-level theme.fontWeights instead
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

// Color palette (same for both themes)
const sharedColors = {
  // Color palette from design system
  // Uncategorized colors
  black: "#191919",
  pink: "#F8AFFF",
  lime: "#B8FF48",
  blue: "#47FCF3",
  purple: "#6D3EFF",
  orange: "#FC6917",
  green: "#71FF66",
  transparent:"transparent",
  // Black shades gradient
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
    // Semantic colors (light mode specific)
    background: "#ffffff",
    surface: "#f5f5f5",
    text: "#191919",
    textSecondary: "#737373",
    textTertiary: "#a3a3a3",
    primary: "#10b981",
    accent: "#3b82f6",
    border: "#e5e5e5",
    // Design-specific colors (light mode specific)
    accentDark: "#1a1a1a",
    white: "#ffffff",
    footerGradient: {
      start: "#0a0a0a",
      end: "#000000",
    },
    // Shared color palette
    ...sharedColors,
  },
  ...sharedTheme,
};

export const darkTheme: Theme = {
  palette: {
    // Semantic colors (dark mode specific)
    background: "#1a1a1a",
    surface: "#262626",
    text: "#ffffff",
    textSecondary: "#a3a3a3",
    textTertiary: "#737373",
    primary: "#10b981",
    accent: "#3b82f6",
    border: "#404040",
    // Design-specific colors (dark mode specific)
    accentDark: "#1a1a1a",
    white: "#ffffff",
    footerGradient: {
      start: "#0a0a0a",
      end: "#000000",
    },
    // Shared color palette
    ...sharedColors,
  },
  ...sharedTheme,
};
