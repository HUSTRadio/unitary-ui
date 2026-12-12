# Device

> Route: `/components/device`

Present screenshots or recordings in a phone or tablet frame of a specified model.

[Back to Components](#/components)

# Device

device

Present screenshots or recordings in a phone or tablet frame of a specified model.

## When to use

- Frame phone or tablet screenshots, recordings, and demo images on landing pages, in docs, or in introductions.
- Use the same component to display registered iPhone, Pixel, Galaxy, or iPad models.

## When not to use

- Reserve the frame for captured images or recordings. Keep interactive product controls outside it.
- Use Browser instead when the goal is to demonstrate responsive web pages.

## Examples

### Composition

Select iPhone 17 with the required model prop. Place the coastal illustration inside DeviceScreen and describe it with alt text.

### Device models

Compare the registered iPhone 17, Pixel 10, Galaxy S25, and iPad Pro models. The example turns off the iOS status bar on non-iOS devices.

### Dynamic Island

Enable dynamicIsland only on models with a notch. Unsupported models ignore the option and warn in development.

## Accessibility

- The frame, status bar, and Safari controls are decorative. Give the screenshot or recording inside DeviceScreen an accessible name.
- Use alt text to describe what the screenshot shows and why it matters.

## Controlled behavior

Not applicable: Props set the model, color, browser and device controls, and screen content. Device has no interaction state of its own.

## Responsive behavior

- By default, autoFit uses ResizeObserver to shrink the frame for narrow containers. It never enlarges the frame beyond its original size.
- An explicit zoom overrides autoFit. Use landscape to swap the frame width and height.

## Theme behavior

- Body colors come from the selected model registry and do not switch automatically with the page theme.
- Supported status-bar and Safari chrome can select light or dark appearance explicitly through their options.

## Live Demo

08:00

![Coastline on an iPhone screen](/gallery-coast.svg)

```tsx
import { Device, DeviceScreen } from "@hustradio/unitary-ui";

export function DeviceComposition47FCA483Example() {
  return (
    <div className="w-full max-w-xs">
      <Device model="iphone-17">
        <DeviceScreen>
          {/* 用 alt 描述屏幕中的插图 */}
          <img
            src="/gallery-coast.svg"
            alt="Coastline on an iPhone screen"
            className="h-full w-full object-cover"
          />
        </DeviceScreen>
      </Device>
    </div>
  );
}
```

## Models

08:00

```tsx
import { Device, DeviceScreen } from "@hustradio/unitary-ui";

export function DeviceModelsD17D2D78Example() {
  const models = ["iphone-17", "pixel-10", "galaxy-s25", "ipad-pro"] as const;

  return (
    <div className="flex flex-wrap gap-6">
      {models.map((model) => (
        <Device key={model} model={model} statusBar={model === "iphone-17"} className="w-[140px]">
          <DeviceScreen>
            <div className="h-full w-full bg-gray-alpha-100" />
          </DeviceScreen>
        </Device>
      ))}
    </div>
  );
}
```

## Dynamic Island

08:00

```tsx
import { Device, DeviceScreen } from "@hustradio/unitary-ui";

export function DeviceDynamicIsland8E97BE46Example() {
  return (
    <Device model="iphone-17" dynamicIsland className="w-[260px]">
      <DeviceScreen>
        <div className="flex h-full items-center justify-center bg-gray-alpha-100" />
      </DeviceScreen>
    </Device>
  );
}
```

## Status Bar

9:41

08:00

```tsx
import { Device, DeviceScreen } from "@hustradio/unitary-ui";

export function DeviceStatusBar3EF6E901Example() {
  return (
    <>
      <Device model="iphone-17" statusBar={{ time: "9:41", battery: 72 }}>
        <DeviceScreen>{/* screenshot */}</DeviceScreen>
      </Device>
      <Device model="iphone-17" statusBar={{ appearance: "dark" }}>
        <DeviceScreen>{/* screenshot */}</DeviceScreen>
      </Device>
    </>
  );
}
```

## Safari Chrome

08:00

example.com↻

![Forest illustration in Safari](/gallery-forest.svg)

```tsx
import { Device, DeviceScreen } from "@hustradio/unitary-ui";

export function DeviceSafariChrome0140AFFBExample() {
  return (
    <Device model="iphone-17" safari={{ layout: "compact", url: "example.com" }}>
      <DeviceScreen>
        <img
          src="/gallery-forest.svg"
          alt="Forest illustration in Safari"
          className="h-full w-full object-cover"
        />
      </DeviceScreen>
    </Device>
  );
}
```

## Landscape

08:00

```tsx
import { Device, DeviceScreen } from "@hustradio/unitary-ui";

export function DeviceLandscapeE658D3AEExample() {
  return (
    <Device model="iphone-17" landscape dynamicIsland>
      <DeviceScreen>{/* landscape screenshot */}</DeviceScreen>
    </Device>
  );
}
```

## Appearance

9:41

9:41

```tsx
import { Device, DeviceScreen } from "@hustradio/unitary-ui";

/** 屏幕占位层：亮/暗两套内容（示意壁纸，非官方素材） */
function Wallpaper({ dark }: { dark?: boolean }) {
  return (
    <div
      aria-hidden
      className={
        dark
          ? "h-full w-full bg-gradient-to-b from-[#1c1c1e] to-[#000000]"
          : "h-full w-full bg-gradient-to-b from-[#e8edf4] to-[#c9d6e6]"
      }
    />
  );
}

export function DeviceAppearance1C9D4B2EExample() {
  return (
    <div className="flex flex-wrap items-start justify-center gap-10">
      <Device model="iphone-17" statusBar={{ time: "9:41", battery: 72 }}>
        <DeviceScreen>
          <Wallpaper />
        </DeviceScreen>
      </Device>
      <Device model="iphone-17" statusBar={{ time: "9:41", battery: 72, appearance: "dark" }}>
        <DeviceScreen>
          <Wallpaper dark />
        </DeviceScreen>
      </Device>
    </div>
  );
}
```

## API Reference

Component imports and API are listed below. \* marks a required prop.

Import

```tsx
import { Device, DeviceScreen } from "@hustradio/unitary-ui";
```

### Props & callbacks

<table class="w-full min-w-[640px] text-left"><thead class="border-b border-border"><tr class="text-label-13 text-foreground"><th class="px-3 py-2 font-medium">Name</th><th class="px-3 py-2 font-medium">Type</th><th class="px-3 py-2 font-medium">Description</th><th class="px-3 py-2 font-medium">Default</th></tr></thead><tbody><tr class="border-b border-border last:border-0"><td class="px-3 py-2 align-top text-label-13 text-foreground"><code translate="no">model</code><span class="ml-1 text-destructive">*</span></td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">DeviceModelId</td><td class="px-3 py-2 align-top text-copy-13 text-muted-foreground">Registered device model.</td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">—</td></tr><tr class="border-b border-border last:border-0"><td class="px-3 py-2 align-top text-label-13 text-foreground"><code translate="no">color</code></td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">DeviceColor&lt;M&gt;</td><td class="px-3 py-2 align-top text-copy-13 text-muted-foreground">Body color supported by the selected model.</td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">—</td></tr><tr class="border-b border-border last:border-0"><td class="px-3 py-2 align-top text-label-13 text-foreground"><code translate="no">landscape</code></td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">boolean</td><td class="px-3 py-2 align-top text-copy-13 text-muted-foreground">Rotates devices that support landscape.</td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">false</td></tr><tr class="border-b border-border last:border-0"><td class="px-3 py-2 align-top text-label-13 text-foreground"><code translate="no">dynamicIsland</code></td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">ChromeGate&lt;M, "notch", boolean&gt;</td><td class="px-3 py-2 align-top text-copy-13 text-muted-foreground">Shows the notch treatment on supported models.</td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">false</td></tr><tr class="border-b border-border last:border-0"><td class="px-3 py-2 align-top text-label-13 text-foreground"><code translate="no">statusBar</code></td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">ChromeGate&lt;M, "status-bar", boolean | PhoneStatusBarOptions&gt;</td><td class="px-3 py-2 align-top text-copy-13 text-muted-foreground">Shows or configures the decorative status bar on supported models.</td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">true</td></tr><tr class="border-b border-border last:border-0"><td class="px-3 py-2 align-top text-label-13 text-foreground"><code translate="no">safari</code></td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">ChromeGate&lt;M, "safari", boolean | PhoneSafariOptions&gt;</td><td class="px-3 py-2 align-top text-copy-13 text-muted-foreground">Shows or configures decorative Safari chrome on supported models.</td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">false</td></tr><tr class="border-b border-border last:border-0"><td class="px-3 py-2 align-top text-label-13 text-foreground"><code translate="no">autoFit</code></td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">boolean</td><td class="px-3 py-2 align-top text-copy-13 text-muted-foreground">Shrinks the frame to fit narrow containers without enlarging it.</td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">true</td></tr><tr class="border-b border-border last:border-0"><td class="px-3 py-2 align-top text-label-13 text-foreground"><code translate="no">zoom</code></td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">number</td><td class="px-3 py-2 align-top text-copy-13 text-muted-foreground">Explicit scale that takes precedence over autoFit.</td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">—</td></tr><tr class="border-b border-border last:border-0"><td class="px-3 py-2 align-top text-label-13 text-foreground"><code translate="no">animated</code></td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">boolean</td><td class="px-3 py-2 align-top text-copy-13 text-muted-foreground">Enables the short frame transform transition unless reduced motion is requested.</td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">false</td></tr><tr class="border-b border-border last:border-0"><td class="px-3 py-2 align-top text-label-13 text-foreground"><code translate="no">frameClassName</code></td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">string</td><td class="px-3 py-2 align-top text-copy-13 text-muted-foreground">Class name forwarded to the MockFrame root.</td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">—</td></tr><tr class="border-b border-border last:border-0"><td class="px-3 py-2 align-top text-label-13 text-foreground"><code translate="no">children</code></td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">ReactNode</td><td class="px-3 py-2 align-top text-copy-13 text-muted-foreground">Screen content, normally wrapped in DeviceScreen.</td><td class="px-3 py-2 align-top font-mono text-label-12 text-muted-foreground" translate="no">—</td></tr></tbody></table>

## Best Practices

- Use Device to frame phone or tablet screenshots, recordings, and demo images on landing pages and in docs.
- Pass the registered model id that matches the device in the screenshot.
- Keep live product controls outside the frame. It signals that users are looking at a capture.
- The frame is decorative. Give the screenshot or recording inside it an accessible name.
- Use statusBar, safari, and dynamicIsland only with models that support them.
