"use client";

import * as React from "react";
import { File, Folder, FolderOpen } from "lucide-react";

import { useI18n } from "@/lib/i18n";
import { cn } from "@/lib/utils";

/**
 * FileTree — Geist 官方 File Tree 规范（docs/geist-markdown-refs/components/file-tree.md 实测语义）。
 * 官方实测：ul/li 层级树；行高 28px（h-7）、13px mono、pad 4px 8px、radius 4px、图标 16px；
 * 文件夹行是 <button>（点击展开/收起，子节点随状态卸载），文件行是 <a>（可带 href）；
 * 每层缩进 ≈23px；文件夹图标随开合切换 open/closed 两套 path。
 * 本实现额外补齐 tree 语义：role="tree" / treeitem / group + aria-expanded。
 */

const FILE_ICONS = {
  file: File,
  folder: Folder,
  "folder-open": FolderOpen,
} as const;

type FileTreeProps = React.ComponentProps<"ul">;
type FileTreeIconType = keyof typeof FILE_ICONS;
type FileTreeLabelProps = React.HTMLAttributes<HTMLSpanElement>;
type FileTreeIconProps = React.SVGProps<SVGSVGElement> & {
  type?: FileTreeIconType;
};

const TREE = '[data-slot="file-tree"]';
const ITEM = '[data-slot="file-tree-item"]';

function visibleItems(tree: Element, parent = tree) {
  const visibility = new Map<Element, boolean>();
  function visible(node: Element): boolean {
    const cached = visibility.get(node);
    if (cached !== undefined) return cached;
    const style = getComputedStyle(node);
    const shown = !node.matches('[hidden], [inert], [aria-hidden="true"]') &&
      style.display !== "none" && style.visibility !== "hidden" &&
      (!node.parentElement || visible(node.parentElement));
    visibility.set(node, shown);
    return shown;
  }
  return Array.from(parent.querySelectorAll<HTMLLIElement>(ITEM)).filter(
    (item) => item.closest(TREE) === tree && visible(item),
  );
}

function setTabStop(tree: Element, item: HTMLElement | undefined) {
  const previous = tree.querySelector<HTMLElement>(`${ITEM}[tabindex="0"]`);
  if (previous && previous !== item) previous.tabIndex = -1;
  if (item) item.tabIndex = 0;
}

// 外部收起父目录时，焦点随可见层级退回。 / Keep focus in the tree on controlled collapse.
function restoreFolderOnCollapse(group: HTMLUListElement | null) {
  if (!group) return;
  return () => {
    const folder = group.parentElement;
    if (!folder || !group.querySelector(`${ITEM}[tabindex="0"]`)) return;
    folder.tabIndex = 0;
    if (group.contains(group.ownerDocument.activeElement)) folder.focus();
  };
}

function FileTree({ className, ref, onFocus, onClick, ...props }: FileTreeProps) {
  const { t } = useI18n();
  const treeRef = React.useRef<HTMLUListElement>(null);
  React.useImperativeHandle(ref, () => treeRef.current!, []);
  React.useLayoutEffect(() => {
    const tree = treeRef.current!;
    const reconcile = () => {
      const items = visibleItems(tree);
      if (items.some((item) => item.tabIndex === 0)) return;
      setTabStop(tree, items.find((item) => item.getAttribute("aria-selected") === "true") ?? items[0]);
    };
    reconcile();
    const observer = new MutationObserver(reconcile);
    const attributeFilter = ["hidden", "inert", "aria-hidden", "class", "style"];
    observer.observe(tree, { childList: true, subtree: true, attributeFilter });
    // 面板展开后重新确定入口。 / A panel may reveal the tree without rerendering it.
    for (let panel = tree.parentElement; panel; panel = panel.parentElement) {
      observer.observe(panel, { attributeFilter });
    }
    return () => observer.disconnect();
  }, []);

  return (
    <ul
      ref={treeRef}
      data-slot="file-tree"
      role="tree"
      aria-label={props["aria-labelledby"] ? undefined : t("Files")}
      onFocus={(event) => {
        const item = event.target.closest<HTMLLIElement>(ITEM);
        if (item?.closest(TREE) === event.currentTarget) setTabStop(event.currentTarget, item);
        onFocus?.(event);
      }}
      onClick={(event) => {
        const item = (event.target as Element).closest<HTMLLIElement>(ITEM);
        if (item?.closest(TREE) === event.currentTarget) item.focus({ preventScroll: true });
        onClick?.(event);
      }}
      className={cn("flex flex-col gap-0.5 text-copy-13", className)}
      {...props}
    />
  );
}

interface FileTreeItemProps extends React.HTMLAttributes<HTMLLIElement> {
  /** 初始展开态（非受控）；缺省时按行首文件夹图标推断（folder-open → 展开） */
  defaultOpen?: boolean;
  /** 受控展开态（与 onOpenChange 搭配） */
  open?: boolean;
  /** 展开态变化回调 */
  onOpenChange?: (open: boolean) => void;
  /** 文件链接：提供后该行渲染为 <a> */
  href?: string;
}

function FileTreeItem({
  className,
  children,
  defaultOpen,
  open,
  onOpenChange,
  href,
  onKeyDown,
  ...props
}: FileTreeItemProps) {
  // 行内容（icon/label）与嵌套条目分离：嵌套 FileTreeItem 渲染在折叠容器中
  const row: React.ReactNode[] = [];
  const nested: React.ReactNode[] = [];
  React.Children.forEach(children, (child) => {
    if (React.isValidElement(child) && child.type === FileTreeItem) {
      nested.push(child);
    } else {
      row.push(child);
    }
  });

  const expandable = nested.length > 0;
  const iconType = findFolderIconType(row);
  const [internalOpen, setInternalOpen] = React.useState<boolean>(
    defaultOpen ?? iconType === "folder-open",
  );
  const isControlled = open !== undefined;
  const isOpen = isControlled ? open : internalOpen;
  const rowId = React.useId();

  const handleToggle = () => {
    const next = !isOpen;
    if (!isControlled) setInternalOpen(next);
    onOpenChange?.(next);
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLLIElement>) => {
    onKeyDown?.(event);
    const item = event.currentTarget;
    if (event.defaultPrevented || event.target !== item) return;
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    const tree = item.closest(TREE);
    if (!tree) return;
    switch (event.key) {
      case "ArrowRight":
        if (expandable && !isOpen) handleToggle();
        else if (expandable) visibleItems(tree, item)[0]?.focus();
        break;
      case "ArrowLeft":
        if (expandable && isOpen) handleToggle();
        else item.parentElement?.closest<HTMLLIElement>(ITEM)?.focus();
        break;
      case "ArrowUp":
      case "ArrowDown":
      case "Home":
      case "End": {
        const items = visibleItems(tree);
        if (event.key === "Home") items[0]?.focus();
        else if (event.key === "End") items.at(-1)?.focus();
        else items[items.indexOf(item) + (event.key === "ArrowDown" ? 1 : -1)]?.focus();
        break;
      }
      case "Enter":
      case " ":
        (item.firstElementChild as HTMLElement).click();
        break;
      default:
        return;
    }
    event.preventDefault();
  };

  // 可展开的文件夹行：图标随开合状态切换（folder ↔ folder-open）
  const rowChildren = expandable ? syncFolderIcon(row, isOpen) : row;

  const rowClassName =
    "flex h-7 w-full cursor-pointer items-center gap-2 rounded-sm px-2 text-left hover:bg-gray-alpha-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";

  let rowElement: React.ReactNode;
  if (expandable) {
    rowElement = (
      <button
        id={rowId}
        tabIndex={-1}
        type="button"
        data-slot="file-tree-toggle"
        aria-expanded={isOpen}
        onClick={handleToggle}
        className={cn("bg-transparent", rowClassName)}
      >
        {rowChildren}
      </button>
    );
  } else if (href) {
    rowElement = (
      <a
        id={rowId}
        tabIndex={-1}
        href={href}
        data-slot="file-tree-link"
        className={cn("no-underline", rowClassName)}
      >
        {rowChildren}
      </a>
    );
  } else {
    rowElement = (
      <div id={rowId} data-slot="file-tree-row" className={rowClassName}>
        {rowChildren}
      </div>
    );
  }

  return (
    <li
      data-slot="file-tree-item"
      role="treeitem"
      tabIndex={-1}
      aria-labelledby={props["aria-label"] ? undefined : rowId}
      aria-expanded={expandable ? isOpen : undefined}
      onKeyDown={handleKeyDown}
      className={cn(
        "flex flex-col outline-none [&:focus-visible>:first-child]:shadow-[var(--focus-ring-outline)]",
        className,
      )}
      {...props}
    >
      {rowElement}
      {expandable && isOpen && (
        <ul
          ref={restoreFolderOnCollapse}
          data-slot="file-tree-nested"
          role="group"
          className="flex flex-col gap-0.5 pl-[23px]"
        >
          {nested}
        </ul>
      )}
    </li>
  );
}

function FileTreeLabel({ className, ...props }: FileTreeLabelProps) {
  return (
    <span
      data-slot="file-tree-label"
      className={cn(
        "truncate font-mono text-copy-13 text-foreground leading-7 text-center",
        className,
      )}
      {...props}
    />
  );
}

function FileTreeIcon({ className, type = "file", ...props }: FileTreeIconProps) {
  const Icon = FILE_ICONS[type];
  return (
    <Icon
      data-slot="file-tree-icon"
      className={cn("size-4 shrink-0 text-muted-foreground", className)}
      aria-hidden
      {...props}
    />
  );
}

/** 取行首文件夹图标类型（folder / folder-open），用于推断默认展开态 */
function findFolderIconType(children: React.ReactNode): FileTreeIconType | undefined {
  let type: FileTreeIconType | undefined;
  React.Children.forEach(children, (child) => {
    if (type) return;
    if (React.isValidElement(child) && child.type === FileTreeIcon) {
      const t = (child.props as { type?: FileTreeIconType }).type;
      if (t === "folder" || t === "folder-open") type = t;
    }
  });
  return type;
}

/** 将行内文件夹图标与开合状态同步 */
function syncFolderIcon(children: React.ReactNode, open: boolean): React.ReactNode {
  return React.Children.map(children, (child) => {
    if (React.isValidElement(child) && child.type === FileTreeIcon) {
      const t = (child.props as { type?: FileTreeIconType }).type;
      if (t === "folder" || t === "folder-open") {
        return React.cloneElement(child as React.ReactElement<{ type?: FileTreeIconType }>, {
          type: open ? "folder-open" : "folder",
        });
      }
    }
    return child;
  });
}

export { FileTree, FileTreeItem, FileTreeLabel, FileTreeIcon };
export type {
  FileTreeProps,
  FileTreeItemProps,
  FileTreeLabelProps,
  FileTreeIconProps,
  FileTreeIconType,
};
