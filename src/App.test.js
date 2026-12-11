import { render, screen, within } from "@testing-library/react";
import App from "./App";

beforeEach(() => {
  window.history.pushState({}, "", "/");
});

test("renders the portfolio home page and navigation", () => {
  render(<App />);

  const primaryNav = screen.getByRole("navigation", { name: /primary/i });

  expect(within(primaryNav).getByRole("link", { name: /overview/i })).toBeInTheDocument();
  expect(within(primaryNav).getByRole("link", { name: /^projects$/i })).toBeInTheDocument();
  expect(within(primaryNav).getByRole("link", { name: /credentials/i })).toBeInTheDocument();
  expect(within(primaryNav).getByRole("link", { name: /documents/i })).toBeInTheDocument();
  expect(screen.getByRole("heading", { name: /building practical software projects/i })).toBeInTheDocument();
});

test("renders the projects page when loaded directly on its route", () => {
  window.history.pushState({}, "", "/projects");

  render(<App />);

  expect(screen.getByRole("heading", { name: /case study gallery/i })).toBeInTheDocument();
  expect(screen.getByText(/smartshop/i)).toBeInTheDocument();
});
