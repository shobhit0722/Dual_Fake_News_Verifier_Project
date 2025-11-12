"use client";
import { store } from "@/store";
import { Provider } from "react-redux";
import { ThemeProvider } from "next-themes";

export function RootPageLayout({ children }: { children: React.ReactNode }) {
  return (
    <Provider store={store}>
      <ThemeProvider>{children}</ThemeProvider>
    </Provider>
  );
}
