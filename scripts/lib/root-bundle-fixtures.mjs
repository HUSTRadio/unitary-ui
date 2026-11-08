export const rootBundleFixtures = [
  { id: "theme", imports: [], body: 'h("span", null, "Theme")' },
  { id: "button", imports: ["Button"], body: 'h(Button, null, "Button")' },
  { id: "select", imports: ["Select", "SelectItem"], body: 'h(Select, { defaultValue: "banana", "aria-label": "Fruit" }, h(SelectItem, { value: "apple" }, "Apple"), h(SelectItem, { value: "banana" }, "Banana"))' },
  { id: "chart", imports: ["LineChart"], body: 'h(LineChart, { data: [{ month: "Jan", value: 4 }, { month: "Feb", value: 7 }], index: "month", categories: ["value"] })' },
  { id: "illustration", imports: ["Illustration", "IllustrationBox", "IllustrationFile"], body: 'h(Illustration, { width: 512, height: 512, shapes: [{ source: IllustrationBox }, { source: IllustrationFile }] })' },
  { id: "illustration-character", imports: ["IllustrationCharacter"], body: 'h(React.Fragment, null, h(IllustrationCharacter, { ref: character, width: 320, "aria-label": "Greeting" }), h("button", { onClick: () => character.current.play() }, "Play"))' },
];

export function rootBundleSource(fixture) {
  return `import React from 'react';
import { createRoot } from 'react-dom/client';
import { ThemeProvider${fixture.imports.map(name => ", " + name).join("")} } from '@hustradio/unitary-ui';
import '@hustradio/unitary-ui/styles.css';
const h = React.createElement;
const character = React.createRef();
function App() {
  React.useEffect(() => { window.consumerReady = true; }, []);
  return h(ThemeProvider, null, ${fixture.body});
}
createRoot(document.getElementById('root')).render(h(App));
`;
}
