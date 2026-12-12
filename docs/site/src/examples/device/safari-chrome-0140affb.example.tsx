import { Device, DeviceScreen } from "@hustradio/unitary-ui";

export function DeviceSafariChrome0140AFFBExample() {
  return (
    <Device model="iphone-17" safari={{ layout: "compact", url: "example.com" }}>
      <DeviceScreen>
        <img src="/gallery-forest.svg" alt="Forest illustration in Safari" className="h-full w-full object-cover" />
      </DeviceScreen>
    </Device>
  );
}
