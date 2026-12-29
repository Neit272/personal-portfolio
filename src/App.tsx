import { useEffect } from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence } from "motion/react";
import { Layout } from "./components/Layout";
import { ScrollToTop } from "./components/ScrollToTop";
import { Home } from "./pages/Home";
import { Resume } from "./pages/Resume";
import { Skills } from "./pages/Skills";
import { Projects } from "./pages/Projects";
import { Contact } from "./pages/Contact";
import { NotFound } from "./pages/NotFound";

const routeTitles: Record<string, string> = {
  "/": "Tran Huynh Tien — Fullstack, AI & Security",
  "/projects": "Projects — Tran Huynh Tien",
  "/resume": "Resume — Tran Huynh Tien",
  "/skills": "Skills — Tran Huynh Tien",
  "/contact": "Contact — Tran Huynh Tien",
};

function AnimatedRoutes() {
  const location = useLocation();

  useEffect(() => {
    document.title =
      routeTitles[location.pathname] ?? "Not Found — Tran Huynh Tien";
  }, [location.pathname]);

  return (
    <AnimatePresence initial={false} mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<Home />} />
        <Route path="/resume" element={<Resume />} />
        <Route path="/skills" element={<Skills />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </AnimatePresence>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Layout>
        <AnimatedRoutes />
      </Layout>
    </BrowserRouter>
  );
}
