import allWordsRaw from "./all_words.txt?raw";

export const ALL_WORDS = [
  ...new Set(
    allWordsRaw
      .split("\n")
      .map(w => w.trim().toLowerCase())
      .filter(Boolean)
  )
];
