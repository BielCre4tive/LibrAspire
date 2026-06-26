import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import Home from "../src/app/page";

describe("Home Page", () => {
  it("renders the Next.js logo image", () => {
    render(<Home />);
    const logo = screen.getByAltText("Next.js logo");
    expect(logo).toBeInTheDocument();
    expect(logo).toHaveAttribute("src", "/next.svg");
    expect(logo).toHaveAttribute("width", "100");
    expect(logo).toHaveAttribute("height", "20");
  });

  it("renders the heading with edit instructions", () => {
    render(<Home />);
    const heading = screen.getByRole("heading", { level: 1 });
    expect(heading).toBeInTheDocument();
    expect(heading).toHaveTextContent("To get started, edit the page.js file.");
  });

  it("renders the description paragraph with links", () => {
    render(<Home />);
    const description = screen.getByText(/Looking for a starting point/);
    expect(description).toBeInTheDocument();
  });

  it("renders a link to Templates", () => {
    render(<Home />);
    const templatesLink = screen.getByRole("link", { name: "Templates" });
    expect(templatesLink).toBeInTheDocument();
    expect(templatesLink).toHaveAttribute(
      "href",
      expect.stringContaining("vercel.com/templates")
    );
  });

  it("renders a link to Learning center", () => {
    render(<Home />);
    const learningLink = screen.getByRole("link", { name: "Learning" });
    expect(learningLink).toBeInTheDocument();
    expect(learningLink).toHaveAttribute(
      "href",
      expect.stringContaining("nextjs.org/learn")
    );
  });

  it("renders a Deploy Now button linking to Vercel", () => {
    render(<Home />);
    const deployLink = screen.getByRole("link", { name: /Deploy Now/ });
    expect(deployLink).toBeInTheDocument();
    expect(deployLink).toHaveAttribute(
      "href",
      expect.stringContaining("vercel.com/new")
    );
    expect(deployLink).toHaveAttribute("target", "_blank");
    expect(deployLink).toHaveAttribute("rel", "noopener noreferrer");
  });

  it("renders the Vercel logomark inside Deploy Now", () => {
    render(<Home />);
    const vercelLogo = screen.getByAltText("Vercel logomark");
    expect(vercelLogo).toBeInTheDocument();
    expect(vercelLogo).toHaveAttribute("src", "/vercel.svg");
  });

  it("renders a Documentation link", () => {
    render(<Home />);
    const docsLink = screen.getByRole("link", { name: "Documentation" });
    expect(docsLink).toBeInTheDocument();
    expect(docsLink).toHaveAttribute(
      "href",
      expect.stringContaining("nextjs.org/docs")
    );
    expect(docsLink).toHaveAttribute("target", "_blank");
    expect(docsLink).toHaveAttribute("rel", "noopener noreferrer");
  });

  it("renders with correct dark mode classes on container", () => {
    const { container } = render(<Home />);
    const outerDiv = container.firstChild;
    expect(outerDiv).toHaveClass("dark:bg-black");
  });

  it("renders all expected links (4 total)", () => {
    render(<Home />);
    const links = screen.getAllByRole("link");
    expect(links).toHaveLength(4);
  });

  it("renders the main element with layout classes", () => {
    render(<Home />);
    const main = screen.getByRole("main");
    expect(main).toBeInTheDocument();
    expect(main).toHaveClass("flex");
    expect(main).toHaveClass("flex-1");
  });
});
