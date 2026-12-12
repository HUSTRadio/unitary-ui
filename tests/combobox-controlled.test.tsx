// @vitest-environment jsdom
import * as React from "react";
import { act } from "react";
import { createRoot, type Root } from "react-dom/client";
import { renderToStaticMarkup } from "react-dom/server";
import { afterEach, describe, expect, test, vi } from "vitest";

import {
  Combobox,
  ComboboxInput,
  ComboboxList,
  ComboboxOption,
} from "@/components/ui/combobox";

(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;

let container: HTMLDivElement;
let root: Root;

afterEach(() => {
  if (root) act(() => root.unmount());
  container?.remove();
});

function Example({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  return (
    <Combobox aria-label="Controlled" open={open} onOpenChange={onOpenChange}>
      <ComboboxInput />
      <ComboboxList>
        <ComboboxOption value="one">One</ComboboxOption>
      </ComboboxList>
    </Combobox>
  );
}

function expanded() {
  return container.querySelector('[role="combobox"]')?.getAttribute("aria-expanded");
}

/**
 * HIG-AUD-018：`open` 受控契约——组件只上报意图，状态完全由外部驱动。
 */
describe("Combobox controlled open", () => {
  test("reports the intent without opening itself, then follows the prop", () => {
    container = document.createElement("div");
    document.body.appendChild(container);
    root = createRoot(container);
    const onOpenChange = vi.fn();

    act(() => root.render(<Example open={false} onOpenChange={onOpenChange} />));
    const input = container.querySelector<HTMLInputElement>('[role="searchbox"]')!;

    act(() => input.click());
    expect(onOpenChange.mock.calls).toEqual([[true]]);
    // 外部尚未回写 prop → 内部不得自行打开
    expect(expanded()).toBe("false");

    act(() => root.render(<Example open onOpenChange={onOpenChange} />));
    expect(expanded()).toBe("true");

    act(() => root.render(<Example open={false} onOpenChange={onOpenChange} />));
    expect(expanded()).toBe("false");
  });

  test("forwards the searchbox ref and native props, respecting cancelled key and click events", () => {
    container = document.createElement("div");
    document.body.appendChild(container);
    root = createRoot(container);
    const ref = React.createRef<HTMLInputElement>();
    const onOpenChange = vi.fn();
    const onChange = vi.fn();
    act(() =>
      root.render(
        <Combobox open={false} onOpenChange={onOpenChange}>
          <ComboboxInput
            ref={ref}
            name="country"
            placeholder="Choose"
            className="custom-input"
            onChange={onChange}
            onKeyDown={event => event.preventDefault()}
            onClick={event => event.preventDefault()}
          />
          <ComboboxList />
        </Combobox>,
      ),
    );
    const input = container.querySelector("input")!;
    expect(ref.current).toBe(input);
    expect(input.name).toBe("country");
    expect(input.placeholder).toBe("Choose");
    expect(input.classList.contains("custom-input")).toBe(true);
    act(() => input.click());
    act(() => input.dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowDown", bubbles: true })));
    expect(onOpenChange).not.toHaveBeenCalled();
    act(() => {
      Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value")!.set!.call(input, "fr");
      input.dispatchEvent(new Event("input", { bubbles: true }));
    });
    expect(input.value).toBe("fr");
    expect(onChange).toHaveBeenCalledOnce();
    act(() => root.render(<Combobox><ComboboxList /></Combobox>));
    expect(ref.current).toBeNull();
    expect(input.name).toBe("");
  });

  test("disabled controls ignore clicks on the surrounding input surface", () => {
    container = document.createElement("div");
    document.body.appendChild(container);
    root = createRoot(container);
    const onOpenChange = vi.fn();
    act(() => root.render(
      <Combobox disabled onOpenChange={onOpenChange}>
        <ComboboxInput />
        <ComboboxList />
      </Combobox>,
    ));
    act(() => container.querySelector("input")!.parentElement!.click());
    expect(onOpenChange).not.toHaveBeenCalled();
    expect(expanded()).toBe("false");
  });

  test("includes native form attributes in server markup", () => {
    const html = renderToStaticMarkup(
      <Combobox>
        <ComboboxInput name="country" required />
        <ComboboxList />
      </Combobox>,
    );
    expect(html).toMatch(/<input[^>]*name="country"/);
    expect(html).toMatch(/<input[^>]*required/);
  });

  test("wrapped inputs register attributes and release callback refs when removed", () => {
    container = document.createElement("div");
    document.body.appendChild(container);
    root = createRoot(container);
    const cleanup = vi.fn();
    const attach = vi.fn(() => cleanup);
    function WrappedInput() {
      return <ComboboxInput ref={attach} name="wrapped" />;
    }
    act(() => root.render(<Combobox><WrappedInput /><ComboboxList /></Combobox>));
    const input = container.querySelector("input")!;
    expect(input.name).toBe("wrapped");
    expect(attach).toHaveBeenCalledWith(input);
    act(() => root.render(<Combobox><ComboboxList /></Combobox>));
    expect(container.querySelector("input")!.name).toBe("");
    expect(cleanup).toHaveBeenCalledOnce();
  });

  test("uncontrolled mode keeps working when the prop is omitted", () => {
    container = document.createElement("div");
    document.body.appendChild(container);
    root = createRoot(container);

    act(() =>
      root.render(
        <Combobox aria-label="Uncontrolled">
          <ComboboxInput />
          <ComboboxList>
            <ComboboxOption value="one">One</ComboboxOption>
          </ComboboxList>
        </Combobox>,
      ),
    );
    const input = container.querySelector<HTMLInputElement>('[role="searchbox"]')!;

    act(() => input.click());
    expect(expanded()).toBe("true");
  });
});
