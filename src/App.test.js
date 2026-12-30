import { render, screen } from "@testing-library/react";
import App from "./App";

test("renders SWOOSH home page without crashing", () => {
  render(<App />);
  expect(screen.getAllByText(/SWOOSH\./i).length).toBeGreaterThan(0);
});
