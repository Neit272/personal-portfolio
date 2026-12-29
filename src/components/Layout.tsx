import type { ReactNode } from "react";
import { Header } from "./Header";
import { Footer } from "./Footer";

interface LayoutProps {
  children: ReactNode;
}

export function Layout({ children }: LayoutProps) {
  return (
    <div className="flex min-h-[100dvh] flex-col bg-background font-sans text-foreground">
      <a
        href="#main-content"
        className="visually-hidden fixed top-3 left-3 z-[60] bg-foreground px-4 py-2 text-sm font-medium text-background"
      >
        Skip to main content
      </a>
      <Header />
      <main
        id="main-content"
        tabIndex={-1}
        className="mx-auto flex w-full max-w-7xl flex-1 flex-col px-4 sm:px-6 lg:px-8 outline-none"
      >
        {children}
      </main>
      <Footer />
    </div>
  );
}
