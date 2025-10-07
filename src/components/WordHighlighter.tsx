import { useState } from "react";

interface WordHighlighterProps {
  text: string;
}

interface Word {
  id: number;
  text: string;
  isHighlighted: boolean;
}

export default function WordHighlighter({ text }: WordHighlighterProps) {
  const [words, setWords] = useState<Word[]>(
    text.split(" ").map((word, index) => ({
      id: index,
      text: word,
      isHighlighted: true,
    }))
  );

  const handleClick = (id: number) => {
    setWords((prev) =>
      prev.map((word) =>
        word.id === id ? { ...word, isHighlighted: false } : word
      )
    );
  };

  return (
    <div>
      {words.map((word) => (
        <span
          key={word.id}
          data-testid="highlighted-word"
          onClick={() => handleClick(word.id)}
          style={{
            backgroundColor: word.isHighlighted
              ? "rgb(0, 0, 255)"
              : "transparent",
            color: word.isHighlighted ? "white" : "black",
            padding: "2px 4px",
            margin: "0 2px",
            cursor: "pointer",
          }}
        >
          {word.text}
        </span>
      ))}
    </div>
  );
}
