export interface Theme {
  palette: {
    background: string;
    surface: string;
    text: string;
    textSecondary: string;
    textTertiary: string;
    primary: string;
    accent: string;
    border: string;
    accentDark: string;
    white: string;
    transparent: string;
    footerGradient: {
      start: string;
      end: string;
    };
    black: string;
    pink: string;
    lime: string;
    blue: string;
    purple: string;
    orange: string;
    green: string;
    shades: {
      shade1: string;
      shade2: string;
      shade3: string;
      shade4: string;
      shade5: string;
      shade6: string;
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
    primary: string;
    secondary: string;
    raleway: string;
  };
  fontWeights: {
    normal: number;
    medium: number;
    semibold: number;
    bold: number;
  };
  typography: {
    primary: {
      xs: { fontSize: string; lineHeight: string };
      s: { fontSize: string; lineHeight: string };
      m: { fontSize: string; lineHeight: string };
      l: { fontSize: string; lineHeight: string };
      xl: { fontSize: string; lineHeight: string };
    };
    secondary: {
      xs: { fontSize: string; lineHeight: string };
      s: { fontSize: string; lineHeight: string };
      m: { fontSize: string; lineHeight: string };
      l: { fontSize: string; lineHeight: string };
      xl: { fontSize: string; lineHeight: string };
    };
    tertiary: {
      xs: { fontSize: string; lineHeight: string };
      s: { fontSize: string; lineHeight: string };
      m: { fontSize: string; lineHeight: string };
      l: { fontSize: string; lineHeight: string };
      xl: { fontSize: string; lineHeight: string };
    };
    quinary: {
      xs: { fontSize: string; lineHeight: string };
      s: { fontSize: string; lineHeight: string };
      m: { fontSize: string; lineHeight: string };
      l: { fontSize: string; lineHeight: string };
      xl: { fontSize: string; lineHeight: string };
    };
    regular: {
      xs: { fontSize: string; lineHeight: string };
      s: { fontSize: string; lineHeight: string };
      m: { fontSize: string; lineHeight: string };
      l: { fontSize: string; lineHeight: string };
      xl: { fontSize: string; lineHeight: string };
    };
    bold: {
      xs: { fontSize: string; lineHeight: string };
      "m-s": { fontSize: string; lineHeight: string };
      l: { fontSize: string; lineHeight: string };
      xl: { fontSize: string; lineHeight: string };
    };
    quaternary: {
      regular: {
        xs: { fontSize: string; lineHeight: string };
        s: { fontSize: string; lineHeight: string };
        m: { fontSize: string; lineHeight: string };
        l: { fontSize: string; lineHeight: string };
        xl: { fontSize: string; lineHeight: string };
      };
      bold: {
        xs: { fontSize: string; lineHeight: string };
        "m-s": { fontSize: string; lineHeight: string };
        l: { fontSize: string; lineHeight: string };
        xl: { fontSize: string; lineHeight: string };
      };
    };
    bodycopy: {
      regular: {
        xs: { fontSize: string; lineHeight: string };
        s: { fontSize: string; lineHeight: string };
        m: { fontSize: string; lineHeight: string };
        l: { fontSize: string; lineHeight: string };
        xl: { fontSize: string; lineHeight: string };
      };
      large: {
        xs: { fontSize: string; lineHeight: string };
        s: { fontSize: string; lineHeight: string };
        m: { fontSize: string; lineHeight: string };
        l: { fontSize: string; lineHeight: string };
        xl: { fontSize: string; lineHeight: string };
      };
    };
    button: {
      "s-xs": { fontSize: string; lineHeight: string };
      xl: { fontSize: string; lineHeight: string };
    };
    components: {
      playlist: {
        title: {
          xs: { fontSize: string; lineHeight: string };
          s: { fontSize: string; lineHeight: string };
          m: { fontSize: string; lineHeight: string };
          l: { fontSize: string; lineHeight: string };
          xl: { fontSize: string; lineHeight: string };
        };
        description: {
          s: { fontSize: string; lineHeight: string };
          l: { fontSize: string; lineHeight: string };
          xl: { fontSize: string; lineHeight: string };
        };
      };
      album: {
        title: {
          l: { fontSize: string; lineHeight: string };
          xl: { fontSize: string; lineHeight: string };
        };
        description: {
          l: { fontSize: string; lineHeight: string };
          xl: { fontSize: string; lineHeight: string };
        };
        code: {
          l: { fontSize: string; lineHeight: string };
          xl: { fontSize: string; lineHeight: string };
        };
      };
      collection: {
        title: {
          s: { fontSize: string; lineHeight: string };
          m: { fontSize: string; lineHeight: string };
          l: { fontSize: string; lineHeight: string };
          xl: { fontSize: string; lineHeight: string };
        };
      };
      "playlist-collections": {
        "sub-info": {
          s: { fontSize: string; lineHeight: string };
          l: { fontSize: string; lineHeight: string };
          xl: { fontSize: string; lineHeight: string };
        };
      };
      features: {
        description: {
          "m-s": { fontSize: string; lineHeight: string };
          l: { fontSize: string; lineHeight: string };
          xl: { fontSize: string; lineHeight: string };
        };
      };
      footer: {
        newsletter: {
          heading: { fontSize: string; lineHeight: string };
          input: { fontSize: string; lineHeight: string };
          button: { fontSize: string; lineHeight: string };
        };
        navLink: { fontSize: string; lineHeight: string };
        legalLink: { fontSize: string; lineHeight: string };
        copyright: { fontSize: string; lineHeight: string };
      };
    };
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
