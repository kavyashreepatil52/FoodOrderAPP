import React from "react"; import { createRoot } from "react-dom/client"; import { Provider } from "react-redux";
import { BrowserRouter } from "react-router-dom"; import { ThemeProvider, CssBaseline, createTheme } from "@mui/material";
import store from "./store"; import App from "./App";
const serif = { fontFamily: "'Playfair Display', serif", fontWeight: 700 };
const theme = createTheme({ palette: { primary: { main: "#D97706", contrastText: "#fff" }, secondary: { main: "#7C2D12" }, background: { default: "#FFF9F0" } },
  shape: { borderRadius: 14 }, typography: { fontFamily: "Inter, sans-serif", h3: serif, h4: serif, h5: serif, h6: serif, button: { textTransform: "none", fontWeight: 600 } },
  components: { MuiButton: { defaultProps: { disableElevation: true } }, MuiCard: { defaultProps: { elevation: 0 } } } });
createRoot(document.getElementById("root")).render(
  <Provider store={store}><ThemeProvider theme={theme}><CssBaseline /><BrowserRouter><App /></BrowserRouter></ThemeProvider></Provider>);
