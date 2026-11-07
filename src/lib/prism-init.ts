// The core establishes the global singleton used by Prism 1.x grammar modules.
// Keep this explicit side effect ahead of their registration in consumer builds.
import "./prism-global";
import "prismjs/components/prism-markup.js";
import "prismjs/components/prism-javascript.js";
import "prismjs/components/prism-jsx.js";
import "prismjs/components/prism-typescript.js";
import "prismjs/components/prism-tsx.js";
import "prismjs/components/prism-json.js";
import "prismjs/components/prism-bash.js";
