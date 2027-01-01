import { cn, getColorClassName, useI18n, LineChart, type LineChartTooltipProps as TooltipProps } from "@hustradio/unitary-ui";

const sample = [
  [4.5, 68],
  [5.2, 61],
  [9.1, 72],
  [13.4, 88],
  [17.8, 95],
  [21.9, 82],
];

function CustomTooltip({ active, payload, label }: TooltipProps) {
  const { locale } = useI18n();
  if (!active || !payload || payload.length === 0) return null;
  return (
    <div className="rounded-overlay border border-border bg-background px-3 py-2 text-copy-14 shadow-(--material-shadow-base)">
      <p className="font-medium text-foreground">{label}</p>
      {payload.map((item) => (
        <p key={item.category} className="mt-1 flex items-center gap-2 text-muted-foreground">
          <span className={cn("size-2 rounded-xs", getColorClassName(item.color, "bg"))} aria-hidden="true" />
          {item.category}:{" "}
          <span className="font-medium text-foreground tabular-nums">{item.value?.toLocaleString(locale, { minimumFractionDigits: 1 })} mm</span>
        </p>
      ))}
    </div>
  );
}

export function LineChartCustomTooltip4D7B2E8AExample() {
  const { locale } = useI18n();
  const zh = locale === "zh-CN";
  const categories = zh ? ["甲市", "乙市"] : ["City A", "City B"];
  const month = new Intl.DateTimeFormat(locale, { month: "short", timeZone: "UTC" });
  const chartData = sample.map((row, i) => ({
    month: month.format(Date.UTC(2025, i, 1)),
    [categories[0]]: row[0], [categories[1]]: row[1],
  }));
  return (
    <LineChart
      data={chartData}
      index="month"
      categories={categories}
      valueFormatter={value => `${value.toLocaleString(locale)} mm`}
      customTooltip={CustomTooltip}
    />
  );
}
