import { useState, useEffect } from "react";
import { NavLink } from "react-router-dom";
import { Menu, X, Moon, Sun } from "lucide-react";
import { motion, useReducedMotion, useScroll, useSpring } from "motion/react";
import { cn } from "../utils/cn";
import {
  applyColorScheme,
  getEffectiveScheme,
  getStoredScheme,
  toggleColorScheme,
  type ColorScheme,
} from "../utils/theme";

const navLinks = [
  { name: "Home", path: "/" },
  { name: "Projects", path: "/projects" },
  { name: "Resume", path: "/resume" },
  { name: "Skills", path: "/skills" },
  { name: "Contact", path: "/contact" },
];

export function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [scheme, setScheme] = useState<ColorScheme>(() => getEffectiveScheme());
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const progressScale = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  });

  useEffect(() => {
    applyColorScheme(getStoredScheme());

    const media = window.matchMedia("(prefers-color-scheme: dark)");
    const handleMediaChange = () => {
      if (getStoredScheme() === null) {
        setScheme(applyColorScheme(null));
      }
    };
    const handleStorage = (event: StorageEvent) => {
      if (event.key === "color-scheme") {
        setScheme(applyColorScheme(getStoredScheme()));
      }
    };

    media.addEventListener("change", handleMediaChange);
    window.addEventListener("storage", handleStorage);
    return () => {
      media.removeEventListener("change", handleMediaChange);
      window.removeEventListener("storage", handleStorage);
    };
  }, []);

  const handleToggleTheme = () => {
    setScheme(toggleColorScheme());
  };

  const nextThemeLabel =
    scheme === "dark" ? "Switch to light mode" : "Switch to dark mode";

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-background/92 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <NavLink
          to="/"
          className="inline-flex min-h-10 items-center gap-3 whitespace-nowrap text-foreground transition-opacity hover:opacity-80"
        >
          <span
            aria-hidden="true"
            className="inline-flex h-8 w-8 items-center justify-center bg-foreground font-mono text-xs font-bold tracking-tight text-background"
          >
            THT
          </span>
          <span className="text-sm font-semibold tracking-tight sm:text-base">
            Tran Huynh Tien
          </span>
        </NavLink>

        <div className="hidden items-center gap-6 md:flex">
          <nav aria-label="Primary" className="flex items-center gap-1">
            {navLinks.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                className={({ isActive }) =>
                  cn(
                    "relative inline-flex h-16 items-center px-3.5 text-sm font-medium whitespace-nowrap transition-colors",
                    isActive
                      ? "text-foreground"
                      : "text-muted-foreground hover:text-foreground"
                  )
                }
              >
                {({ isActive }) => (
                  <>
                    {link.name}
                    {isActive && (
                      <motion.span
                        layoutId="desktop-nav-bar"
                        className="absolute inset-x-0 bottom-0 h-[2px] bg-foreground"
                        transition={
                          reduceMotion
                            ? { duration: 0 }
                            : { type: "spring", stiffness: 360, damping: 34 }
                        }
                      />
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          <button
            type="button"
            onClick={handleToggleTheme}
            className="inline-flex h-10 w-10 items-center justify-center border border-border bg-background text-foreground transition-colors hover:border-border-strong hover:bg-muted active:translate-y-px"
            aria-label={nextThemeLabel}
            title={nextThemeLabel}
          >
            {scheme === "dark" ? (
              <Sun size={17} strokeWidth={1.6} aria-hidden="true" />
            ) : (
              <Moon size={17} strokeWidth={1.6} aria-hidden="true" />
            )}
          </button>
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <button
            type="button"
            onClick={handleToggleTheme}
            className="inline-flex h-10 w-10 items-center justify-center border border-border bg-background text-foreground transition-colors hover:border-border-strong"
            aria-label={nextThemeLabel}
          >
            {scheme === "dark" ? (
              <Sun size={17} strokeWidth={1.6} aria-hidden="true" />
            ) : (
              <Moon size={17} strokeWidth={1.6} aria-hidden="true" />
            )}
          </button>
          <button
            type="button"
            onClick={() => setIsOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center border border-border bg-background text-foreground transition-colors hover:border-border-strong"
            aria-label={isOpen ? "Close menu" : "Open menu"}
            aria-expanded={isOpen}
            aria-controls="mobile-nav"
          >
            {isOpen ? (
              <X size={18} strokeWidth={1.6} aria-hidden="true" />
            ) : (
              <Menu size={18} strokeWidth={1.6} aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {!reduceMotion && (
        <motion.div
          aria-hidden="true"
          style={{ scaleX: progressScale }}
          className="h-[1px] w-full origin-left bg-foreground/70"
        />
      )}

      {isOpen && (
        <nav
          id="mobile-nav"
          aria-label="Mobile"
          className="border-t border-border bg-background md:hidden"
        >
          <ul className="divide-y divide-border px-4 sm:px-6">
            {navLinks.map((link) => (
              <li key={link.path}>
                <NavLink
                  to={link.path}
                  onClick={() => setIsOpen(false)}
                  className={({ isActive }) =>
                    cn(
                      "flex items-center justify-between py-4 text-base font-medium transition-colors",
                      isActive
                        ? "text-foreground"
                        : "text-muted-foreground hover:text-foreground"
                    )
                  }
                >
                  {({ isActive }) => (
                    <>
                      <span>{link.name}</span>
                      {isActive && (
                        <span className="font-mono text-xs text-foreground">
                          Active
                        </span>
                      )}
                    </>
                  )}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
