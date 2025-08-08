import React, { useState } from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import { ThemeProvider } from "styled-components";
import { lightTheme, darkTheme } from "./theme";
import { GlobalStyle } from "./globalStyle";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

const root = ReactDOM.createRoot(document.getElementById("root") as HTMLElement);

const queryClient = new QueryClient();

const Root = () => {
  const [isDark, setIsDark] = useState(false);

  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider theme={isDark ? darkTheme : lightTheme}>
        <GlobalStyle />
        <App toggleTheme={() => setIsDark((prev) => !prev)} />
      </ThemeProvider>
    </QueryClientProvider>
  );
};

root.render(
  <React.StrictMode>
    <Root />
  </React.StrictMode>
);
