// Always import Prism from here (and before any prismjs/plugins/*), not from 'prismjs' directly.
// - The plugins attach to the global Prism, so it has to be loaded before them
// - manual stops Prism from highlighting the page before React has hydrated it
import Prism from 'prismjs';

Prism.manual = true;

export default Prism;
