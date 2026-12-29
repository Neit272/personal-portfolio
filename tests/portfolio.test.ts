import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { projects, personalInfo } from "../src/data";
import {
  buildMailtoHref,
  validateContactForm,
} from "../src/utils/contactValidation";

const repoRoot = path.resolve(__dirname, "..");

function collectSourceFiles(dir: string): string[] {
  const results: string[] = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...collectSourceFiles(full));
    } else if (/\.(ts|tsx)$/.test(entry.name)) {
      results.push(full);
    }
  }
  return results;
}

describe("portfolio projects data integrity", () => {
  it("contains unique IDs, valid categories, non-empty highlights, and existing thumbnails", () => {
    const ids = new Set<number>();
    const validCategories = new Set(["Fullstack", "AI & ML", "Security"]);

    expect(projects.length).toBeGreaterThanOrEqual(9);

    for (const project of projects) {
      expect(ids.has(project.id), `duplicate project id ${project.id}`).toBe(false);
      ids.add(project.id);

      expect(validCategories.has(project.category)).toBe(true);
      expect(project.highlights.length).toBeGreaterThanOrEqual(2);
      expect(project.technologies.length).toBeGreaterThanOrEqual(3);

      const thumbnailPath = path.join(repoRoot, "public", project.thumbnail.replace(/^\//, ""));
      expect(fs.existsSync(thumbnailPath), `missing thumbnail: ${project.thumbnail}`).toBe(true);

      if (project.github) {
        expect(project.github).toMatch(/^https:\/\/github\.com\//);
      }
      if (project.demo) {
        expect(project.demo).toMatch(/^https:\/\//);
      }
    }
  });

  it("exposes public GitHub links across Fullstack, AI & ML, and Security projects", () => {
    const publicProjects = projects.filter((p) => Boolean(p.github));
    expect(publicProjects.length).toBeGreaterThanOrEqual(7);
    const categories = new Set(publicProjects.map((p) => p.category));
    expect(categories.has("Fullstack")).toBe(true);
    expect(categories.has("AI & ML")).toBe(true);
    expect(categories.has("Security")).toBe(true);

    const byTitle = new Map(projects.map((p) => [p.title, p]));
    expect(byTitle.get("Chinese Learn")?.github).toBe("https://github.com/Neit272/chinese-learn");
    expect(byTitle.get("Arcanum Tarot")?.github).toBe("https://github.com/Neit272/tarot-platform");
    expect(byTitle.get("Agent Office")?.github).toBe("https://github.com/Neit272/agent-office");
    expect(byTitle.get("Agent Office")?.thumbnail).toBe("/projects/agent-office.png");

    expect(personalInfo.portfolioRepo).toBe("https://github.com/Neit272/personal-portfolio");
    const footerSrc = fs.readFileSync(path.join(repoRoot, "src/components/Footer.tsx"), "utf8");
    expect(footerSrc).not.toContain("personalInfo.portfolioRepo");
    expect(footerSrc).not.toContain(">Source<");
  });

  it("keeps Projects.tsx and Contact.tsx free of leftover Vietnamese placeholder text", () => {
    const projectsSrc = fs.readFileSync(path.join(repoRoot, "src/pages/Projects.tsx"), "utf8");
    const contactSrc = fs.readFileSync(path.join(repoRoot, "src/pages/Contact.tsx"), "utf8");
    expect(projectsSrc).not.toMatch(/Nguồn không công khai|Chưa triển khai/);
    expect(contactSrc).not.toMatch(/alert\(/);
    expect(contactSrc).not.toMatch(/Chế độ gửi thật/);
  });
});

describe("strict monochrome visual invariants", () => {
  it("configures native light/dark monochrome theming with zero violet tokens", () => {
    const css = fs.readFileSync(path.join(repoRoot, "src/index.css"), "utf8");
    expect(css).toContain("color-scheme: light dark");
    expect(css).toContain("light-dark(");
    expect(css).not.toMatch(/--color-violet-|#8b5cf6|#7c3aed|#a78bfa/i);
  });

  it("keeps custom SVG thumbnails strictly neutral grayscale", () => {
    const svgDir = path.join(repoRoot, "public/projects");
    const svgFiles = fs.readdirSync(svgDir).filter((f) => f.endsWith(".svg"));
    expect(svgFiles.length).toBeGreaterThanOrEqual(3);

    for (const file of svgFiles) {
      const content = fs.readFileSync(path.join(svgDir, file), "utf8");
      const hexMatches = content.match(/#[0-9a-fA-F]{6}\b/g) ?? [];
      expect(hexMatches.length, `expected hex fills in ${file}`).toBeGreaterThan(0);

      for (const hex of hexMatches) {
        const r = parseInt(hex.slice(1, 3), 16);
        const g = parseInt(hex.slice(3, 5), 16);
        const b = parseInt(hex.slice(5, 7), 16);
        const spread = Math.max(r, g, b) - Math.min(r, g, b);
        expect(spread, `non-monochrome color ${hex} in ${file}`).toBeLessThanOrEqual(8);
      }
    }
  });

  it("keeps src TypeScript and TSX files free of chromatic Tailwind color utilities", () => {
    const bannedPattern =
      /\b(?:bg|text|border|ring|from|via|to|fill|stroke)-(?:violet|purple|blue|sky|cyan|teal|emerald|green|lime|yellow|amber|orange|red|rose|pink|fuchsia|indigo)-\d+/;
    for (const filePath of collectSourceFiles(path.join(repoRoot, "src"))) {
      const content = fs.readFileSync(filePath, "utf8");
      expect(
        bannedPattern.test(content),
        `chromatic utility found in ${path.relative(repoRoot, filePath)}`
      ).toBe(false);
    }
  });
});

describe("contact form validation and mailto handoff", () => {
  it("rejects empty fields, invalid email, and short messages", () => {
    const emptyErrors = validateContactForm({ name: "", email: "", subject: "", message: "" });
    expect(emptyErrors.name).toBeTruthy();
    expect(emptyErrors.email).toBeTruthy();
    expect(emptyErrors.subject).toBeTruthy();
    expect(emptyErrors.message).toBeTruthy();

    const invalidErrors = validateContactForm({
      name: "Alice",
      email: "not-an-email",
      subject: "Hi",
      message: "Too short",
    });
    expect(invalidErrors.email).toBeTruthy();
    expect(invalidErrors.message).toBeTruthy();
  });

  it("accepts valid form data and builds an encoded mailto URL", () => {
    const data = {
      name: "Alice Recruiter",
      email: "alice@example.com",
      subject: "Junior Fullstack AI Role",
      message: "Hello, we reviewed your portfolio and would like to schedule a call.",
    };
    expect(validateContactForm(data)).toEqual({});
    const href = buildMailtoHref(personalInfo.email, data);
    expect(href).toContain(`mailto:${personalInfo.email}?`);
    expect(href).toContain("subject=Junior%20Fullstack%20AI%20Role");
    expect(href).toContain("alice%40example.com");
  });
});
