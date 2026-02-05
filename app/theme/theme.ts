import { createTheme } from "@mui/material/styles";

export const theme = createTheme({
  palette: {
    mode: "light",
    primary: {
      lighter: "#e3f2fd",
      100: "#bbdefb",
      200: "#90caf9",
      light: "#64b5f6",
      400: "#42a5f5",
      main: "#1890ff",
      dark: "#1565c0",
      700: "#1976d2",
      darker: "#0d47a1",
      900: "#0a3d91",
      contrastText: "#fff"
    },
    secondary: {
      lighter: "#fafafa",
      100: "#f5f5f5",
      200: "#f0f0f0",
      light: "#d9d9d9",
      400: "#bfbfbf",
      main: "#8c8c8c",
      600: "#595959",
      dark: "#262626",
      800: "#262626",
      darker: "#141414",
      A100: "#ffffff",
      A200: "#434343",
      A300: "#1f1f1f",
      contrastText: "#ffffff"
    },
    error: {
      lighter: "#ffebee",
      light: "#ef9a9a",
      main: "#ff4d4f",
      dark: "#c62828",
      darker: "#b71c1c",
      contrastText: "#fff"
    },
    warning: {
      lighter: "#fff8e1",
      light: "#ffe082",
      main: "#faad14",
      dark: "#f57c00",
      darker: "#e65100",
      contrastText: "#f5f5f5"
    },
    info: {
      lighter: "#e0f7fa",
      light: "#4dd0e1",
      main: "#00bcd4",
      dark: "#0097a7",
      darker: "#006064",
      contrastText: "#fff"
    },
    success: {
      lighter: "#e8f5e9",
      light: "#81c784",
      main: "#52c41a",
      dark: "#388e3c",
      darker: "#1b5e20",
      contrastText: "#fff"
    },
    grey: {
      0: "#ffffff",
      50: "#fafafa",
      100: "#f5f5f5",
      200: "#f0f0f0",
      300: "#d9d9d9",
      400: "#bfbfbf",
      500: "#8c8c8c",
      600: "#595959",
      700: "#262626",
      800: "#262626",
      900: "#141414",
      A50: "#fafafb",
      A100: "#bfbfbf",
      A200: "#434343",
      A400: "#434343",
      A700: "#1f1f1f",
      A800: "#e6ebf1"
    },
    text: {
      primary: "#262626",
      secondary: "#8c8c8c",
      disabled: "#bfbfbf"
    },
    action: {
      disabled: "#d9d9d9"
    },
    divider: "#f0f0f0",
    background: {
      paper: "#ffffff",
      default: "#fafafb"
    }
  },
  typography: {
    htmlFontSize: 16,
    fontFamily: "'Public Sans', sans-serif",
    fontWeightLight: 300,
    fontWeightRegular: 400,
    fontWeightMedium: 500,
    fontWeightBold: 600,
    h1: {
      fontWeight: 600,
      fontSize: "2.375rem",
      lineHeight: 1.21
    },
    h2: {
      fontWeight: 600,
      fontSize: "1.875rem",
      lineHeight: 1.27
    },
    h3: {
      fontWeight: 600,
      fontSize: "1.5rem",
      lineHeight: 1.33
    },
    h4: {
      fontWeight: 600,
      fontSize: "1.25rem",
      lineHeight: 1.4
    },
    h5: {
      fontWeight: 600,
      fontSize: "1rem",
      lineHeight: 1.5
    },
    h6: {
      fontWeight: 400,
      fontSize: "0.875rem",
      lineHeight: 1.57
    },
    caption: {
      fontWeight: 400,
      fontSize: "0.75rem",
      lineHeight: 1.66
    },
    body1: {
      fontSize: "0.875rem",
      lineHeight: 1.57
    },
    body2: {
      fontSize: "0.75rem",
      lineHeight: 1.66
    },
    subtitle1: {
      fontSize: "0.875rem",
      fontWeight: 600,
      lineHeight: 1.57
    },
    subtitle2: {
      fontSize: "0.75rem",
      fontWeight: 500,
      lineHeight: 1.66
    },
    overline: {
      lineHeight: 1.66
    },
    button: {
      textTransform: "capitalize"
    }
  },
  shape: {
    borderRadius: 4
  },
  mixins: {
    toolbar: {
      minHeight: 60,
      paddingTop: 8,
      paddingBottom: 8
    }
  },
  components: {
    MuiCard: {
      styleOverrides: {
        root: {
          boxShadow: "0px 2px 1px -1px rgba(0,0,0,0.2),0px 1px 1px 0px rgba(0,0,0,0.14),0px 1px 3px 0px rgba(0,0,0,0.12)",
          borderRadius: 4,
          border: "1px solid #f0f0f0"
        }
      }
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          backgroundImage: "none"
        }
      }
    },
    MuiButton: {
      defaultProps: {
        disableElevation: true
      },
      styleOverrides: {
        root: {
          fontWeight: 400,
          borderRadius: 4
        }
      }
    },
    MuiChip: {
      styleOverrides: {
        root: {
          borderRadius: 4
        },
        sizeLarge: {
          fontSize: "1rem",
          height: 40
        }
      }
    },
    MuiDrawer: {
      styleOverrides: {
        paper: {
          backgroundImage: "none",
          backgroundColor: "#001529",
          borderRight: "none"
        }
      }
    },
    MuiAppBar: {
      styleOverrides: {
        root: {
          backgroundColor: "#ffffff",
          color: "#262626",
          boxShadow: "0px 2px 4px -1px rgba(0,0,0,0.2),0px 4px 5px 0px rgba(0,0,0,0.14),0px 1px 10px 0px rgba(0,0,0,0.12)",
          borderRadius: 0
        }
      }
    },
    MuiListItemButton: {
      styleOverrides: {
        root: {
          borderRadius: 0,
          margin: 0,
          padding: "12px 24px",
          color: "rgba(255, 255, 255, 0.65)",
          "&:hover": {
            backgroundColor: "#112545",
            color: "#ffffff"
          },
          "&.Mui-selected": {
            backgroundColor: "#1890ff",
            color: "#ffffff",
            "&:hover": {
              backgroundColor: "#40a9ff"
            },
            "& .MuiListItemIcon-root": {
              color: "#ffffff"
            }
          }
        }
      }
    },
    MuiListItemIcon: {
      styleOverrides: {
        root: {
          minWidth: 32,
          color: "rgba(255, 255, 255, 0.65)"
        }
      }
    },
    MuiListItemText: {
      styleOverrides: {
        primary: {
          color: "inherit",
          fontSize: "0.875rem"
        },
        secondary: {
          color: "rgba(255, 255, 255, 0.45)"
        }
      }
    },
    MuiTypography: {
      styleOverrides: {
        root: {
          "&.drawer-text": {
            color: "rgba(255, 255, 255, 0.45)",
            fontSize: "0.75rem",
            textTransform: "uppercase",
            letterSpacing: "0.5px"
          }
        }
      }
    },
    MuiCardContent: {
      styleOverrides: {
        root: {
          padding: 20,
          "&:last-child": {
            paddingBottom: 20
          }
        }
      }
    },
    MuiTabs: {
      styleOverrides: {
        root: {
          minHeight: 46
        },
        indicator: {
          height: 2
        }
      }
    },
    MuiTab: {
      styleOverrides: {
        root: {
          minHeight: 46,
          textTransform: "capitalize"
        }
      }
    }
  }
});
