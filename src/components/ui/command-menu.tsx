"use client";

import { withLayerBridge } from "@/lib/layer-bridge";
import * as React from "react";
import { Command, useCommandState } from "cmdk";
import { Dialog as DialogPrimitive } from "radix-ui";

import { cn } from "@/lib/utils";
import { useI18n } from "@/lib/i18n";

const LayerDialogPrimitiveContent = withLayerBridge(DialogPrimitive.Content);
const LayerDialogPrimitiveOverlay = withLayerBridge(DialogPrimitive.Overlay);

const CommandMenuContext = React.createContext<{
  close: () => void;
  open: boolean;
} | null>(null);

function useCommandMenu() {
  const context = React.useContext(CommandMenuContext);
  if (!context) throw new Error("CommandMenu components must be used inside CommandMenu");
  return context;
}

type CommandMenuProps = {
  children?: React.ReactNode;
  open: boolean;
  setOpen: (open: boolean) => void;
};

type CommandMenuInputProps = React.ComponentPropsWithoutRef<typeof Command.Input>;
type CommandMenuListProps = React.ComponentPropsWithoutRef<typeof Command.List>;
type CommandMenuGroupProps = React.ComponentPropsWithoutRef<typeof Command.Group>;
type CommandMenuDividerProps = React.ComponentPropsWithoutRef<typeof Command.Separator>;

function CommandMenu({ children, open, setOpen }: CommandMenuProps) {
  const { t } = useI18n();
  const titleId = React.useId();
  const descriptionId = React.useId();
  const lastFocusedRef = React.useRef<HTMLElement | null>(null);
  const close = React.useCallback(() => setOpen(false), [setOpen]);

  return (
    <DialogPrimitive.Root open={open} onOpenChange={setOpen}>
      <DialogPrimitive.Portal>
        {/* 官方 cmdk 写法（design-gate 冻结）：两族遮罩 token 之外的单列例外，
            理由见 index.css「遮罩两族」注释（HIG-AUD-010） */}
        <LayerDialogPrimitiveOverlay
          data-material="mask-backdrop"
          data-slot="command-menu-overlay"
          className="command-menu-overlay fixed inset-0 z-[var(--uni-z-modal)] bg-background-100 opacity-80"
        />
        <LayerDialogPrimitiveContent
          data-material="floating"
          data-slot="command-menu-content"
          aria-labelledby={titleId}
          aria-describedby={descriptionId}
          onOpenAutoFocus={() => {
            lastFocusedRef.current =
              document.activeElement instanceof HTMLElement ? document.activeElement : null;
          }}
          onCloseAutoFocus={(event) => {
            const previous = lastFocusedRef.current;
            if (previous && previous.isConnected && previous !== document.body) {
              event.preventDefault();
              requestAnimationFrame(() => previous.focus());
            }
          }}
          className="command-menu-scale command-menu-mobile fixed top-[15%] left-1/2 z-[var(--uni-z-modal)] w-[640px] -translate-x-1/2 overflow-hidden rounded-overlay bg-background-100 outline-none max-grid-sm:top-auto max-grid-sm:bottom-0 max-grid-sm:left-0 max-grid-sm:h-[80vh] max-grid-sm:max-h-[80vh] max-grid-sm:supports-[height:100dvh]:h-[80dvh] max-grid-sm:supports-[height:100dvh]:max-h-[80dvh] max-grid-sm:w-full max-grid-sm:max-w-full max-grid-sm:translate-x-0 max-grid-sm:overflow-auto max-grid-sm:rounded-t-overlay max-grid-sm:rounded-b-none"
        >
          <h2 id={titleId} className="sr-only">
            {t("Command Menu")}
          </h2>
          <p id={descriptionId} className="sr-only">
            {t("Use the command menu to navigate through available actions.")}
          </p>
          <CommandMenuContext.Provider value={{ close, open }}>
            <Command
              data-testid="cmdk/root"
              label={t("Command Menu")}
              loop
              className="w-full bg-background-100 text-foreground"
            >
              {children}
            </Command>
          </CommandMenuContext.Provider>
        </LayerDialogPrimitiveContent>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  );
}

const CommandMenuInput = React.forwardRef<
  React.ElementRef<typeof Command.Input>,
  CommandMenuInputProps
>(({ className, value, ...props }, ref) => {
  const { close, open } = useCommandMenu();
  const { t } = useI18n();
  return (
    <div className="relative flex w-full items-center gap-2 border-b border-gray-alpha-400 px-4 py-3">
      <Command.Input
        ref={ref}
        // 退场期间面板仍在 DOM 中。清空内部搜索词，保留调用方传入的值。
        // The dialog stays mounted during exit. Clear only an uncontrolled query.
        value={value ?? (open ? undefined : "")}
        className={cn(
          "h-7 flex-1 border-none bg-transparent text-base text-[var(--uni-gray-1000)] outline-hidden placeholder:text-[var(--material-texture-muted,var(--uni-gray-700))] sm:text-lg",
          className,
        )}
        {...props}
      />
      <button
        type="button"
        aria-label={t("Close command menu")}
        onClick={close}
        className="ml-auto hidden h-5 cursor-pointer items-center rounded-overlay-item border-none bg-background-100 px-1 py-0 text-xs text-gray-1000 shadow-[var(--material-shadow-base)] outline-none transition-[background] duration-(--uni-duration-base) [@media(hover:hover)_and_(pointer:fine)]:flex focus-visible:shadow-[var(--focus-ring-outline)] hover:bg-gray-100"
      >
        Esc
      </button>
    </div>
  );
});
CommandMenuInput.displayName = "CommandMenuInput";

const CommandMenuList = React.forwardRef<
  React.ElementRef<typeof Command.List>,
  CommandMenuListProps
>(({ className, children, ...props }, ref) => {
  const query = useCommandState((state) => state.search);
  const { t } = useI18n();
  return (
    <Command.List
      ref={ref}
      label={t("Suggestions")}
      className={cn(
        "flex max-h-none overflow-y-auto p-2 transition-[height] duration-(--uni-duration-fast) sm:block sm:max-h-[436px]",
        className,
      )}
      {...props}
    >
      <Command.Empty className="px-0 py-[30px] text-center text-copy-16 wrap-anywhere text-foreground">
        <span role="status" aria-live="polite" aria-atomic="true">
          {t('No results found for "{query}".', { query })}
        </span>
      </Command.Empty>
      {children}
    </Command.List>
  );
});
CommandMenuList.displayName = "CommandMenuList";

type CommandMenuItemProps = React.ComponentPropsWithoutRef<typeof Command.Item> & {
  suffix?: React.ReactNode;
  callback?: () => void;
};

const CommandMenuItem = React.forwardRef<
  React.ElementRef<typeof Command.Item>,
  CommandMenuItemProps
>(({ className, suffix, callback, onSelect, children, ...props }, ref) => {
  const { close } = useCommandMenu();
  return (
    <Command.Item
      ref={ref}
      onSelect={(value) => {
        callback?.();
        onSelect?.(value);
        close();
      }}
      className={cn(
        "flex min-h-10 w-full cursor-pointer items-center gap-3 rounded-overlay-item px-2 py-0 text-copy-14 text-foreground outline-none sm:min-h-9",
        "data-[selected=true]:bg-gray-alpha-100 [@media(hover:hover)_and_(pointer:fine)]:data-[selected=true]:bg-gray-alpha-100",
        "data-[disabled=true]:pointer-events-none data-[disabled=true]:opacity-50",
        className,
      )}
      {...props}
    >
      {children}
      {suffix ? <div className="ml-auto flex items-stretch gap-1">{suffix}</div> : null}
    </Command.Item>
  );
});
CommandMenuItem.displayName = "CommandMenuItem";

const CommandMenuGroup = React.forwardRef<
  React.ElementRef<typeof Command.Group>,
  CommandMenuGroupProps
>(({ className, ...props }, ref) => (
  <Command.Group
    ref={ref}
    className={cn(
      "[&_[cmdk-group-heading]]:flex [&_[cmdk-group-heading]]:h-9 [&_[cmdk-group-heading]]:items-center [&_[cmdk-group-heading]]:px-2 [&_[cmdk-group-heading]]:text-[13px] [&_[cmdk-group-heading]]:leading-[1.5] [&_[cmdk-group-heading]]:text-[var(--uni-gray-900)]",
      className,
    )}
    {...props}
  />
));
CommandMenuGroup.displayName = "CommandMenuGroup";

const CommandMenuDivider = React.forwardRef<
  React.ElementRef<typeof Command.Separator>,
  CommandMenuDividerProps
>(({ className, ...props }, ref) => (
  <Command.Separator
    ref={ref}
    className={cn("my-2 -ml-2 h-px w-[calc(100%+16px)] bg-[var(--uni-gray-alpha-400)]", className)}
    {...props}
  />
));
CommandMenuDivider.displayName = "CommandMenuDivider";

export {
  CommandMenu,
  CommandMenuDivider,
  CommandMenuGroup,
  CommandMenuInput,
  CommandMenuItem,
  CommandMenuList,
};
export type {
  CommandMenuProps,
  CommandMenuInputProps,
  CommandMenuListProps,
  CommandMenuItemProps,
  CommandMenuGroupProps,
  CommandMenuDividerProps,
};
