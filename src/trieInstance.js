import { Trie } from "./trie";
import { ALL_WORDS } from "./dictionary";

const trie = new Trie();

ALL_WORDS.forEach(word => {
  trie.insert(word);
});

export default trie;
