import Prism from "prismjs";

// Materialize the CommonJS core before grammar modules read its global name.
const globalPrism = globalThis as typeof globalThis & { Prism?: typeof Prism };
if (globalPrism.Prism !== Prism) globalPrism.Prism = Prism;
