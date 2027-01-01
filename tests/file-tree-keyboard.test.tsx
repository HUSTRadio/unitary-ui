// @vitest-environment jsdom
import { act, useState, type ReactElement } from "react";
import { createRoot, hydrateRoot, type Root } from "react-dom/client";
import { renderToString } from "react-dom/server";
import { afterEach, expect, test, vi } from "vitest";

import { FileTree, FileTreeIcon, FileTreeItem, FileTreeLabel } from "@/components/ui/file-tree";

globalThis.IS_REACT_ACT_ENVIRONMENT = true;

let root: Root;
let container: HTMLDivElement;

function mount(tree: ReactElement) {
  container = document.createElement("div");
  document.body.append(container);
  root = createRoot(container);
  act(() => root.render(tree));
}

afterEach(() => {
  act(() => root.unmount());
  container.remove();
});

function items() {
  return Array.from(container.querySelectorAll<HTMLElement>('[role="treeitem"]'));
}

function press(key: string) {
  const event = new KeyboardEvent("keydown", { key, bubbles: true, cancelable: true });
  act(() => { document.activeElement!.dispatchEvent(event); });
  return event.defaultPrevented;
}

function expectActive(row: HTMLElement) {
  expect(document.activeElement).toBe(row);
  expect(items().filter((item) => item.tabIndex === 0)).toEqual([row]);
}

test("maintains a tab stop when independent children add, hide or remove rows", async () => {
  let setFiles: (files: string[]) => void;
  function Rows() {
    const [names, update] = useState<string[]>([]);
    setFiles = update;
    return names.map((name) => <FileTreeItem key={name}>{name}</FileTreeItem>);
  }
  mount(<FileTree><Rows /></FileTree>);
  await act(async () => setFiles(["a", "b", "c"]));
  const [first, second, last] = items();
  expect(first.tabIndex).toBe(0);
  act(() => first.focus());
  press("ArrowDown");
  expectActive(second);
  await act(async () => setFiles(["a", "c"]));
  expect(items().map((row) => row.tabIndex)).toEqual([0, -1]);
  await act(async () => { first.style.display = "none"; });
  expect(items().map((row) => row.tabIndex)).toEqual([-1, 0]);
  act(() => last.focus());
  press("Home");
  expectActive(last);
});

test("reconciles a tree hydrated in a hidden panel and skips CSS-hidden branches", async () => {
  const tree = (
    <FileTree>
      <FileTreeItem defaultOpen style={{ display: "none" }}>
        hidden folder
        <FileTreeItem>hidden file</FileTreeItem>
      </FileTreeItem>
      <FileTreeItem>one</FileTreeItem>
      <FileTreeItem style={{ visibility: "hidden" }}>two</FileTreeItem>
      <FileTreeItem>three</FileTreeItem>
    </FileTree>
  );
  container = document.createElement("div");
  container.style.visibility = "hidden";
  container.innerHTML = renderToString(tree);
  document.body.append(container);
  await act(async () => { root = hydrateRoot(container, tree); });
  await act(async () => { container.style.visibility = "visible"; });
  const [, , first, , last] = items();
  expect(items().map((row) => row.tabIndex)).toEqual([-1, -1, 0, -1, -1]);
  act(() => first.focus());
  press("ArrowDown");
  expectActive(last);
  press("Home");
  expectActive(first);
});

test("moves a single tab stop through visible items and opens or closes only the focused folder", () => {
  mount(
    <FileTree>
      <FileTreeItem>
        <FileTreeIcon type="folder-open" />
        <FileTreeLabel>app</FileTreeLabel>
        <FileTreeItem>
          src
          <FileTreeItem>main.tsx</FileTreeItem>
        </FileTreeItem>
      </FileTreeItem>
      <FileTreeItem>public</FileTreeItem>
    </FileTree>,
  );
  const [app, src, last] = items();
  expect(container.querySelector('[role="tree"]')?.getAttribute("aria-label")).toBe("Files");
  expect(items().map((item) => item.tabIndex)).toEqual([0, -1, -1]);
  expect(document.getElementById(app.getAttribute("aria-labelledby")!)?.textContent).toBe("app");
  expect(container.querySelector<HTMLButtonElement>("button")!.tabIndex).toBe(-1);
  act(() => app.focus());
  press("ArrowDown");
  expectActive(src);
  press("ArrowRight");
  expectActive(src);
  expect(src.getAttribute("aria-expanded")).toBe("true");
  press("ArrowRight");
  expectActive(items()[2]);
  press("ArrowLeft");
  expectActive(src);
  press("ArrowLeft");
  expectActive(src);
  expect(items()).toHaveLength(3);
  press("End");
  expectActive(last);
  press("ArrowDown");
  expectActive(last);
  press("ArrowUp");
  expectActive(src);
  press("Home");
  expectActive(app);
  press("Enter");
  expect(items()).toEqual([app, last]);
  press(" ");
  expect(items()).toHaveLength(3);
  expectActive(app);
  expect(press("Tab")).toBe(false);
});

test("respects controlled expansion, pointer focus, and collapse while a child has focus", () => {
  const change = vi.fn();
  const tree = (open: boolean) => (
    <FileTree aria-label="Project">
      <FileTreeItem>README</FileTreeItem>
      <FileTreeItem open={open} onOpenChange={change}>
        docs
        <FileTreeItem>guide</FileTreeItem>
      </FileTreeItem>
    </FileTree>
  );
  mount(tree(false));
  const folder = items()[1];
  act(() => folder.querySelector("button")!.click());
  expectActive(folder);
  expect(change.mock.calls).toEqual([[true]]);
  expect(folder.getAttribute("aria-expanded")).toBe("false");
  act(() => root.render(tree(true)));
  press("ArrowLeft");
  expect(change.mock.calls).toEqual([[true], [false]]);
  expect(folder.getAttribute("aria-expanded")).toBe("true");
  press("ArrowRight");
  expectActive(items()[2]);
  act(() => root.render(tree(false)));
  expectActive(folder);
});

test("starts at a selected item, preserves selection while moving, and activates links explicitly", () => {
  const navigate = vi.fn();
  mount(
    <FileTree>
      <FileTreeItem href="#guide" onClick={(event) => { event.preventDefault(); navigate(); }}>
        guide
      </FileTreeItem>
      <FileTreeItem aria-selected onKeyDown={(event) => {
        if (event.key === "Home") event.preventDefault();
      }}>
        app
      </FileTreeItem>
    </FileTree>,
  );
  const [link, app] = items();
  expect(link.querySelector("a")!.tabIndex).toBe(-1);
  expect(app.tabIndex).toBe(0);
  act(() => app.focus());
  press("Home");
  expectActive(app);
  press("ArrowUp");
  expectActive(link);
  expect(app.getAttribute("aria-selected")).toBe("true");
  expect(navigate).not.toHaveBeenCalled();
  press("Enter");
  expect(navigate).toHaveBeenCalledTimes(1);
});

test("skips hidden rows and lets the caller select a leaf with Space", () => {
  function Files() {
    const [selected, setSelected] = useState("a");
    return (
      <FileTree>
        <FileTreeItem defaultOpen>
          src
          <FileTreeItem hidden>hidden.ts</FileTreeItem>
          <FileTreeItem aria-selected={selected === "a"} onClick={() => setSelected("a")}>a.ts</FileTreeItem>
          <FileTreeItem aria-hidden>b.ts</FileTreeItem>
          <FileTreeItem aria-selected={selected === "c"} onClick={() => setSelected("c")}>c.ts</FileTreeItem>
        </FileTreeItem>
      </FileTree>
    );
  }
  mount(<Files />);
  const [folder, , first, , last] = items();
  act(() => folder.focus());
  press("ArrowRight");
  expectActive(first);
  press("ArrowDown");
  expectActive(last);
  expect(first.getAttribute("aria-selected")).toBe("true");
  press(" ");
  expect(first.getAttribute("aria-selected")).toBe("false");
  expect(last.getAttribute("aria-selected")).toBe("true");
  expectActive(last);
});
