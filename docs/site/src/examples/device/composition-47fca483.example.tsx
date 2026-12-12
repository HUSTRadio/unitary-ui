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
