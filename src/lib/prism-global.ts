import Prism from "prismjs";

// React renders the token tree. Prism's page scanner would replace those nodes.
Prism.manual = true;

// Materialize the CommonJS core before grammar modules read its global name.
const globalPrism = globalThis as typeof globalThis & { Prism?: typeof Prism };
if (globalPrism.Prism !== Prism) globalPrism.Prism = Prism;
