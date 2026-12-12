// @vitest-environment jsdom
import { act, createRef } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, expect, test, vi } from "vitest";

import { SearchInput } from "@/components/ui/search-input";

let host: HTMLDivElement;
let root: Root;
beforeEach(() => {
  globalThis.IS_REACT_ACT_ENVIRONMENT = true;
  host = document.createElement("div");
  root = createRoot(host);
});
afterEach(() => act(() => root.unmount()));

test.each(["disabled", "readOnly"])("%s blocks clearing a populated search field", (flag) => {
  const onChange = vi.fn();
  act(() => root.render(<SearchInput defaultValue="locked" {...{ [flag]: true }} onChange={onChange} />));
  const button = host.querySelector("button")!;
  expect(button.disabled).toBe(true);
  act(() => button.click());
  expect(host.querySelector("input")!.value).toBe("locked");
  expect(onChange).not.toHaveBeenCalled();
});

test("clearing a search field dispatches one change from the actual input", () => {
  const ref = createRef<HTMLInputElement>();
  const onChange = vi.fn();
  act(() => root.render(
    <SearchInput ref={ref} defaultValue="project" name="query" onChange={(event) => {
      event.preventDefault();
      onChange(event.currentTarget, event.target.name, event.target.value);
    }} />,
  ));
  const input = host.querySelector("input")!;
  expect(ref.current).toBe(input);
  act(() => host.querySelector("button")!.click());
  expect(onChange.mock.calls).toEqual([[input, "query", ""]]);
  expect(input.value).toBe("");
});
