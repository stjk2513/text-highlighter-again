import "@testing-library/jest-dom";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, it, expect } from "vitest";
import WordHighlighter from "./WordHighlighter";

describe("WordHighlighter", () => {
  it("should highlight all words in blue on mount", () => {
    render(<WordHighlighter text="Hello world" />);

    const highlightedWords = screen.getAllByTestId("highlighted-word");

    expect(highlightedWords).toHaveLength(2);
    expect(highlightedWords[0]).toHaveTextContent("Hello");
    expect(highlightedWords[1]).toHaveTextContent("world");
  });

  it("should remove highlight when word is clicked", async () => {
    const user = userEvent.setup();
    render(<WordHighlighter text="Hello world" />);

    const firstWord = screen.getAllByTestId("highlighted-word")[0];

    await user.click(firstWord);

    expect(firstWord).not.toHaveStyle({ backgroundColor: "rgb(0, 0, 255)" });
  });
});
