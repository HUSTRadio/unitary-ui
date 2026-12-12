"use client";

import * as React from "react";

import { cn } from "@/lib/utils";
import { layoutRootStyle, layoutSurfaceStyle, type ControlLayout } from "@/lib/control-layout";
import { FieldError, FIELD_ERROR_RING, joinDescribedBy } from "./field-error";

/**
 * Input — Geist 官方 Input 规范（vercel.com/geist/input 实时页面 + B3 复刻采集）。
 * - 尺寸：small 32px（h-8）/ default 36px（h-9，默认）/ large 40px（h-10）
 * - 圆角：统一 8px（rounded-lg，Apple HIG 标准控件口径，2026-08-24 起不再按尺寸区分）
 * - wrapper 透明、由 input 自身承载 background-100（官方结构）；边框 hairline 用
 *   shadow-[0_0_0_1px_gray-alpha-400]，hover 加深 gray-alpha-500，focus-within
 *   gray-alpha-600 + 4px rgba(0,0,0,0.16) 柔光（--input-focus-* token）
 * - disabled：input bg gray-100 + text gray-700（官方 disabled:bg-gray-100 /
 *   disabled:text-gray-700），styled prefix/suffix 保留 background-200 的固定修饰语义；
 *   plain prefix/suffix 才跟随 input 合并为 gray-100；wrapper cursor-not-allowed
 * - prefix/suffix：wrapper 内三段无缝拼接；装饰段外侧留白 px-3，紧邻分隔线的一侧
 *   缩半档（12 → 10px = pr-2.5/pl-2.5，input 侧的 pl/pr 同步缩半档），
 *   让「前缀｜分隔线｜值｜分隔线｜后缀」分隔线两侧的文字留空一致且更紧凑；
 *   styled 时使用 bg-background-200 + 单侧 1px 分隔线；各段之间无正 margin。
 *   prefixStyling=false 时用 -mr-3 与 input 的左 padding 重叠（外侧留白维持 12px），
 *   suffixStyling=false 保持 bg-background-100 且无分隔线。
 * - rounded：wrapper rounded-full + mt-3（官方原样）；内层 input 不设圆角，由 wrapper 裁切；
 *   styled/plain 装饰段只圆外侧角（prefix rounded-l-full / suffix rounded-r-full，
 *   其余角保持直角），使紧邻分隔线的内侧边沿保持垂直，符合「胶囊」外观；
 *   若两端同时 rounded-full，装饰段会各自收成一个椭圆 chip，内侧出现弧线
 * - 非 rounded 档的 prefix/suffix 装饰段保持直角
 * - label：<label> 包裹 text div（data-slot=input-label，13px/19.5px gray-900，
 *   capitalize + mb-2）与输入控件（官方 label[data-version=v1] 结构）
 * - error：共享 FieldError 基础层（4px 间距、图标、排版、ARIA 统一），
 *   input aria-invalid + aria-describedby
 * - layout：ControlLayout——宽度三件套+flex 作用于字段根容器，高度三件套作用于 wrapper 表面
 */

export type InputSize = "small" | "default" | "large";

export interface InputProps extends Omit<React.ComponentProps<"input">, "size" | "prefix"> {
  /** 官方尺寸：small 32px / default 36px / large 40px（默认 default）；数字透传原生 size 属性 */
  size?: InputSize | number;
  /** 错误文案：传入后渲染红边框 + 红柔光 + aria-invalid + 下方 alert 错误信息 */
  error?: React.ReactNode;
  /** 关联标签：渲染 <label htmlFor={id}>（官方 label[data-version=v1] 结构），未传 id 时自动生成 */
  label?: React.ReactNode;
  /** 前缀内容（icon 或字符串），渲染在输入内容之前 */
  prefix?: React.ReactNode;
  /** 前缀是否带样式（bg-background-200 + 右分隔线；false 时 bg-background-100 无分隔线），默认 true */
  prefixStyling?: boolean;
  /** 后缀内容（icon 或字符串），渲染在输入内容之后 */
  suffix?: React.ReactNode;
  /** 后缀是否带样式（bg-background-200 + 左分隔线；false 时 bg-background-100 无分隔线），默认 true */
  suffixStyling?: boolean;
  /** prefix/suffix 渲染为圆角 chip（wrapper rounded-full + mt-3，官方原样） */
  rounded?: boolean;
  /** 统一尺寸 API：宽度/flex → 字段根容器；高度 → 控件表面 */
  layout?: ControlLayout;
}

const INPUT_BASE = cn(
  "inline-flex w-full min-w-0 appearance-none border-none bg-background-100 text-black dark:text-white outline-none",
  "placeholder:text-gray-700",
  "disabled:cursor-not-allowed disabled:bg-gray-100 disabled:text-gray-700 disabled:placeholder:text-(--input-disabled-placeholder)",
);

const WRAPPER_BASE = cn(
  "flex max-w-full items-center overflow-hidden bg-background-100",
  "shadow-[0_0_0_1px_var(--color-gray-alpha-400)] transition-[box-shadow] duration-(--uni-duration-fast)",
  "hover:shadow-[0_0_0_1px_var(--color-gray-alpha-500)]",
  "focus-within:!shadow-[0_0_0_1px_var(--input-focus-border),0_0_0_4px_var(--input-focus-glow)] focus-within:outline-none",
  "has-[input:disabled]:cursor-not-allowed",
  "has-[input:disabled]:hover:shadow-[0_0_0_1px_var(--color-gray-alpha-400)]",
  // disabled 仅让 plain affix 跟随 input 的 gray-100；styled affix 保留
  // background-200 + 分隔线，避免禁用状态抹掉固定修饰与可编辑值的角色差异。
  "has-[input:disabled]:[&_[data-slot=input-prefix][data-styling=plain]]:bg-gray-100",
  "has-[input:disabled]:[&_[data-slot=input-suffix][data-styling=plain]]:bg-gray-100",
);

/** prefixStyling/suffixStyling=false：官方 bg-background-100，无分隔线。 */
const NO_STYLING_CLASSES = cn("bg-background-100");

/** 输入控件和调用方共用真实的 input 节点，保留 React 19 回调 ref 的清理函数。 */
export function useInputRef(ref?: React.Ref<HTMLInputElement>) {
  const input = React.useRef<HTMLInputElement>(null);
  const attach = React.useCallback((node: HTMLInputElement | null) => {
    input.current = node;
    if (typeof ref === "function") {
      const cleanup = ref(node);
      if (cleanup) return () => {
        input.current = null;
        cleanup();
      };
    } else if (ref) {
      ref.current = node;
    }
  }, [ref]);
  return [input, attach] as const;
}

/** 通过原生 setter 清空，让 React 从 input 事件生成完整的 ChangeEvent。 */
export function clearInputValue(input: HTMLInputElement) {
  const view = input.ownerDocument.defaultView ?? window;
  const setter = Object.getOwnPropertyDescriptor(view.HTMLInputElement.prototype, "value")!.set!;
  setter.call(input, "");
  input.dispatchEvent(new view.Event("input", { bubbles: true }));
}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  (
    {
      className,
      type,
      size = "default",
      error,
      label,
      prefix,
      prefixStyling = true,
      suffix,
      suffixStyling = true,
      rounded,
      layout,
      id: idProp,
      "aria-describedby": describedBy,
      ...props
    },
    ref,
  ) => {
    const errorId = React.useId();
    const generatedId = React.useId();
    const id = label ? (idProp ?? generatedId) : idProp;

    const height = size === "small" ? "h-8" : size === "large" ? "h-10" : "h-9";
    const radius = "rounded-lg";

    const control = (
      <div
        data-uni-input-wrapper=""
        data-version="v1"
        data-slot="input-container"
        style={layoutSurfaceStyle(layout)}
        className={cn(
          WRAPPER_BASE,
          height,
          radius,
          size === "large" ? "text-copy-16" : "text-copy-14",
          rounded && "mt-3 rounded-full",
          error && FIELD_ERROR_RING,
        )}
      >
        {prefix && (
          <span
            data-slot="input-prefix"
            data-styling={prefixStyling ? "styled" : "plain"}
            className={cn(
              // [&_svg]:size-4 对齐全仓库图标 16px 惯例（button/menu/tabs 等 22 处），
              // 防止 lucide 默认 24px 图标在 32-36px 高的输入框里被放大
              "flex h-full shrink-0 items-center text-gray-700 [&_svg]:size-4 [&_svg]:shrink-0",
              // 只圆外侧角：内侧（分隔线一侧）保持垂直边沿
              rounded && "rounded-l-full",
              // 外侧维持 12px；分隔线一侧缩半档到 10px（与 input 的 pl-2.5 合起来两侧一致）
              prefixStyling
                ? "border-r border-gray-alpha-400 bg-background-200 pl-3 pr-2.5"
                : cn(NO_STYLING_CLASSES, "-mr-3", "px-3"),
            )}
          >
            {prefix}
          </span>
        )}
        <input
          type={type}
          id={id}
          data-slot="input"
          aria-invalid={error ? true : false}
          aria-describedby={error ? joinDescribedBy(errorId, describedBy) : describedBy}
          className={cn(
            INPUT_BASE,
            "h-full flex-1 w-auto min-w-0",
            // 紧邻 styled affix 的一侧缩半档（12 → 10px）：与装饰段的 pr-2.5 / pl-2.5 对称
            prefix && prefixStyling ? "pl-2.5" : "pl-3",
            suffix && suffixStyling ? "pr-2.5" : "pr-3",
            size === "large" ? "text-copy-16" : "text-copy-14",
            "file:border-0 file:bg-transparent file:text-copy-13 file:font-medium file:text-foreground",
            className,
          )}
          ref={ref}
          {...(typeof size === "number" ? { size } : {})}
          {...props}
        />
        {suffix && (
          <span
            data-slot="input-suffix"
            data-styling={suffixStyling ? "styled" : "plain"}
            className={cn(
              "flex h-full shrink-0 items-center text-gray-700 [&_svg]:size-4 [&_svg]:shrink-0",
              // 只圆外侧角：内侧（分隔线一侧）保持垂直边沿
              rounded && "rounded-r-full",
              suffixStyling
                ? "border-l border-gray-alpha-400 bg-background-200 pl-2.5 pr-3"
                : cn(NO_STYLING_CLASSES, "px-3"),
            )}
          >
            {suffix}
          </span>
        )}
      </div>
    );

    if (!error && !label && !layout) return control;

    return (
      <div data-slot="input-field" className="block w-full min-w-0" style={layoutRootStyle(layout)}>
        {label && (
          <label htmlFor={id} className="block cursor-text">
            <div
              data-slot="input-label"
              className="mb-2 block max-w-full text-copy-13 capitalize leading-[19.5px] text-gray-900"
            >
              {label}
            </div>
          </label>
        )}
        {control}
        <FieldError id={errorId} large={size === "large"}>
          {error}
        </FieldError>
      </div>
    );
  },
);
Input.displayName = "Input";

export { Input };
