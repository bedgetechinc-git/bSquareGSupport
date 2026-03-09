// import { createTheme } from "@mui/material/styles";

// export const theme = createTheme({
//     palette: {
//         primary: {
//             main: "#0B5ED7"
//         },
//         secondary: {
//             main: "#198754"
//         },
//         background: {
//             default: "#F4F6F8"
//         }
//     },
//     typography: {
//         fontFamily: "Inter, Roboto, Arial, sans-serif",
//         button: {
//             textTransform: "none",
//             fontWeight: 600
//         }
//     },
//     shape: {
//         borderRadius: 8
//     }
// });


import { createTheme } from "@mui/material/styles";

export const theme = createTheme({
    palette: {
        primary: {
            main: "#0B5ED7",
        },
        secondary: {
            main: "#198754",
        },
        background: {
            default: "#F4F6F8",
        },
    },

    typography: {
        fontFamily: "Inter, Roboto, Arial, sans-serif",

        // ✅ CRM base font size
        fontSize: 13,

        h6: {
            fontSize: "16px",
            fontWeight: 600,
        },

        body1: {
            fontSize: "13px",
        },

        body2: {
            fontSize: "12.5px",
        },

        button: {
            textTransform: "none",
            fontWeight: 600,
            fontSize: "13px",
        },
    },

    shape: {
        borderRadius: 8,
    },

    components: {
        // ✅ Compact inputs
        MuiTextField: {
            defaultProps: {
                size: "small",
            },
        },

        MuiSelect: {
            defaultProps: {
                size: "small",
            },
        },

        MuiButton: {
            defaultProps: {
                size: "small",
            },
        },

        // ✅ DataGrid tuning (CRM-style)
        MuiDataGrid: {
            styleOverrides: {
                root: {
                    fontSize: "13px",
                },
                columnHeaders: {
                    minHeight: 42,
                    maxHeight: 42,
                },
                row: {
                    minHeight: 42,
                    maxHeight: 42,
                },
            },
            defaultProps: {
                density: "compact",
            },
        },
    },
});
