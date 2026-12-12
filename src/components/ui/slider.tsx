"use client";

import * as React from "react";
import { Slider as SliderPrimitive } from "radix-ui";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useI18n } from "@/lib/i18n";
import { cn } from "@/lib/utils";

/**
 * Slider — Geist 滑块（docs/geist-markdown-refs/components/slider.md）。
 * 基于 Radix Slider 原语：Track / Range / Thumb 结构，支持单值与双值 range
 * （value 数组长度决定 Thumb 数量）。
 *
 * 官方 API（补全）：
 * - label：可访问名称，渲染在轨道上方（同时作为 thumb 的 aria-label）
 * - showStartInput / showEndInput：显示起始 / 结束数值输入框（输入同步 value）
 * - onValueCommit：拖动释放后提交（映射到 Radix onValueCommit）
 *
 * 样式（官方实测对齐）：
 * - root：216px min-width、8px 轨道区，外层 group 包裹 control
 * - track：gray-200、8px 高、全圆角
 * - indicator：blue-700，禁用态 gray-500
 * - thumb：6×14px、1px 圆角、白色表面与 hairline ring
 * 官方 bestPractices：
 * - 滑块适合「形状与邻近度比精度更重要」的范围数值输入（带宽、透明度、音量、色道）；
 *   精确值（端口号、内存上限）应配数值 Input，键盘用户默认直接输入。
 * - 吸附合理 step（1/5/10%），min/max 钳制到真实产品边界。
 * - 通过 <label htmlFor> 或 aria-label 提供可访问名称，让原生方向键 /
 *   Page Up/Down / Home/End 行为接管键盘操作，不要拦截这些按键。
 */

/** 单个刻度：value 为刻度值；label 显式给出时优先于 markLabelFormat。 */
export type SliderMark = { value: number; label?: string };

export interface SliderProps extends React.ComponentPropsWithoutRef<typeof SliderPrimitive.Root> {
  /** 官方 API：滑块可访问名称（渲染在轨道上方） */
  label?: string;
  /** 官方 API：显示起始值数值输入框 */
  showStartInput?: boolean;
  /** 官方 API：显示结束值数值输入框 */
  showEndInput?: boolean;
  /**
   * 刻度。`true` = 按 step 在 min..max 上自动生成（超过 50 个时拒绝渲染并告警）；
   * 数组 = 自定义刻度，可选 label。
   */
  marks?: boolean | SliderMark[];
  /**
   * 刻度标签格式化。对所有未显式提供 label 的刻度生效
   * （自动生成的与自定义数组中无 label 的）。
   */
  markLabelFormat?: (value: number) => string;
}

interface ValueInputProps {
  value: number;
  disabled?: boolean;
  ariaLabel: string;
  type?: "text" | "number";
  onChange: (next: number) => void;
}

function decimalPlaces(value: number) {
  const [coefficient, exponent = "0"] = String(value).split("e");
  return Math.max(0, (coefficient.split(".")[1]?.length ?? 0) - Number(exponent));
}

function ValueInput({
  value,
  disabled,
  ariaLabel,
  type = "number",
  onChange,
}: ValueInputProps) {
  const [text, setText] = React.useState(String(value));

  React.useEffect(() => {
    setText(String(value));
  }, [value]);

  const commit = () => {
    const parsed = Number(text);
    setText(String(value));
    if (text.trim() && Number.isFinite(parsed) && parsed !== value) onChange(parsed);
  };

  return (
    <Input
      type={type}
      size="small"
      inputMode="numeric"
      aria-label={ariaLabel}
      className="w-12 shrink-0 text-center border-[var(--input-value-border)] text-[var(--input-value-foreground)] [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
      value={text}
      disabled={disabled}
      onChange={(event) => setText(event.target.value)}
      onBlur={commit}
      onKeyDown={(event) => {
        if (event.key === "Enter") {
          event.preventDefault();
          commit();
        }
      }}
    />
  );
}

const Slider = React.forwardRef<React.ElementRef<typeof SliderPrimitive.Root>, SliderProps>(
  (
    {
      className,
      label,
      showStartInput,
      showEndInput,
      marks,
      markLabelFormat,
      onValueCommit,
      onValueChange,
      value: valueProp,
      defaultValue,
      min = 0,
      max = 100,
      step = 1,
      disabled,
      ...props
    },
    ref,
  ) => {
    const { t } = useI18n();
    const [internalValue, setInternalValue] = React.useState(() => defaultValue ?? [min]);
    const value = valueProp ?? internalValue;
    const changeValue = (next: number[]) => {
      if (valueProp === undefined) setInternalValue(next);
      onValueChange?.(next);
    };
    const rootId = React.useId();
    const thumbAriaLabel = props["aria-label"] ?? label;

    const resolvedMarks: SliderMark[] = React.useMemo(() => {
      if (marks === true) {
        const stepValue = Math.max(step, Number.EPSILON);
        const count = Math.floor((max - min) / stepValue) + 1;
        if (count > 50) {
          console.warn(
            `Slider: ${count} auto marks exceed the 50 limit; pass an explicit marks array instead.`,
          );
          return [];
        }
        return Array.from({ length: count }, (_, i) => ({ value: min + i * stepValue }));
      }
      return Array.isArray(marks) ? marks : [];
    }, [marks, step, min, max]);

    const hasLabeledMark = resolvedMarks.some(
      (mark) => mark.label != null || markLabelFormat != null,
    );

    const onValueCommitRef = React.useRef(onValueCommit);
    onValueCommitRef.current = onValueCommit;
    const pendingCommitRef = React.useRef<number[] | null>(null);
    const commitScheduledRef = React.useRef(false);

    const handleValueCommit = React.useCallback((nextValue: number[]) => {
      // Radix commits keyboard changes from inside its state updater. React may
      // replay that updater in StrictMode, so schedule outside render and
      // collapse same-turn replays into one consumer notification.
      pendingCommitRef.current = nextValue;
      if (commitScheduledRef.current) return;
      commitScheduledRef.current = true;
      queueMicrotask(() => {
        commitScheduledRef.current = false;
        const committedValue = pendingCommitRef.current;
        pendingCommitRef.current = null;
        if (!committedValue) return;
        onValueCommitRef.current?.(committedValue);
      });
    }, []);

    const updateValue = (index: number, raw: number) => {
      if (!Number.isFinite(step) || step <= 0) return;
      const scale = 10 ** Math.max(decimalPlaces(min), decimalPlaces(step));
      const origin = Math.round(min * scale);
      const stride = Math.round(step * scale);
      const snapped = (origin + Math.round((raw * scale - origin) / stride) * stride) / scale;
      if (!Number.isFinite(snapped)) return;
      const next = Math.min(max, Math.max(min, snapped));
      // 双值输入交叉时，让两个值跟随刚输入的一端。
      // Collapse a crossed pair at the endpoint the user edited.
      const nextValues = [...value];
      nextValues[index] = next;
      if (value.length === 2 && nextValues[0] > nextValues[1]) nextValues.fill(next);
      const gap = (props.minStepsBetweenThumbs ?? 0) * stride;
      if (nextValues.some((item, i) =>
        i > 0 && Math.round(item * scale) - Math.round(nextValues[i - 1] * scale) < gap
      )) return;
      changeValue(nextValues);
    };

    return (
      <div data-slot="slider-field" className={cn("flex w-full flex-col", className)}>
        {label && <Label value={label} id={rootId} />}
        <div className={cn("flex w-full items-center gap-3", hasLabeledMark && "pb-5")}>
          {showStartInput && (
            <ValueInput
              value={value[0]}
              disabled={disabled}
              ariaLabel={t("Starting range value")}
              type="text"
              onChange={(next) => updateValue(0, next)}
            />
          )}
          <div data-slot="slider" role="group" className="h-2 min-w-54">
            <SliderPrimitive.Root
              ref={ref}
              id={rootId}
              min={min}
              max={max}
              step={step}
              disabled={disabled}
              value={value}
              onValueChange={changeValue}
              onValueCommit={handleValueCommit}
              data-slot="slider-control"
              className="relative flex h-2 min-w-54 touch-none items-center select-none data-[disabled]:cursor-not-allowed"
              {...props}
            >
              <SliderPrimitive.Track
                data-slot="slider-track"
                className="relative h-2 grow rounded-full bg-gray-200 select-none [&>span:has([data-slot=slider-thumb])]:-top-[3px]"
              >
                <SliderPrimitive.Range
                  data-slot="slider-indicator"
                  className="absolute h-full rounded-full bg-blue-700 select-none data-[disabled]:bg-gray-500"
                />
                {resolvedMarks.length > 0 && (
                  <div
                    aria-hidden="true"
                    data-slot="slider-marks"
                    className="pointer-events-none absolute inset-0"
                  >
                    {resolvedMarks.map((mark) => {
                      const pct = max === min ? 0 : ((mark.value - min) / (max - min)) * 100;
                      const label = mark.label ?? (markLabelFormat ? markLabelFormat(mark.value) : null);
                      return (
                        <div
                          key={mark.value}
                          data-slot="slider-mark"
                          data-disabled={disabled ? "" : undefined}
                          style={{ left: `${pct}%` }}
                          className="absolute top-1/2 h-[4px] w-px -translate-x-1/2 -translate-y-1/2 bg-gray-500 data-[disabled]:bg-gray-300"
                        >
                          {label != null && (
                            <span className="absolute left-1/2 top-[calc(50%+6px)] -translate-x-1/2 whitespace-nowrap text-label-12 text-gray-700">
                              {label}
                            </span>
                          )}
                        </div>
                      );
                    })}
                  </div>
                )}
                {value.map((_, index) => (
                  <SliderPrimitive.Thumb
                    key={index}
                    data-slot="slider-thumb"
                    aria-label={thumbAriaLabel}
                    className="relative block h-3.5 w-1.5 shrink-0 rounded-[1px] bg-white ring-1 ring-gray-alpha-500 transition-[scale] duration-(--uni-duration-fast) after:absolute after:-inset-2 focus-visible:scale-120 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring active:scale-120 dark:ring-black"
                  />
                ))}
              </SliderPrimitive.Track>
            </SliderPrimitive.Root>
          </div>
          {showEndInput && (
            <ValueInput
              value={value[value.length - 1]}
              disabled={disabled}
              ariaLabel={t("Ending range value")}
              onChange={(next) => updateValue(value.length - 1, next)}
            />
          )}
        </div>
      </div>
    );
  },
);
Slider.displayName = SliderPrimitive.Root.displayName;

export { Slider };
