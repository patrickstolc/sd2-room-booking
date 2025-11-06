import App from "../App";
import { describe, it, expect } from "@jest/globals";
import { render, screen } from "@testing-library/react";

describe("App", () => {
  it("renders app title", () => {
    render(<App />);
    const heading = screen.getByTestId("app-title");
    expect(heading).not.toBeUndefined();
  });
});
