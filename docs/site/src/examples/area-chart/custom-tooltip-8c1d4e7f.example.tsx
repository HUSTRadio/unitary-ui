import { useI18n, AreaChart, type AreaChartTooltipProps as TooltipProps } from "@hustradio/unitary-ui";

const sample = [
  [2890, 2453],
  [2756, 2381],
  [3322, 3052],
  [3410, 3270],
  [3870, 3621],
  [4012, 3925],
];

function CustomTooltip({ active, payload, label }: TooltipProps) {
  const { locale } = useI18n();
  if (!active || !payload || payload.length === 0) return null;
  const total = payload.reduce((sum, item) => sum + (item.value ?? 0), 0);
  return (
    <div className="rounded-overlay border border-border bg-background px-3 py-2 text-copy-14 shadow-(--material-shadow-base)">
      <p className="font-medium text-foreground">{label}</p>
      <p className="mt-1 text-muted-foreground tabular-nums">
        {locale === "zh-CN" ? "合计" : "Total"} <span className="font-medium text-foreground">{total.toLocaleString(locale)}</span>
      </p>
    </div>
  );
}

export function AreaChartCustomTooltip8C1D4E7FExample() {
  const { locale } = useI18n();
  const zh = locale === "zh-CN";
  const categories = zh ? ["线上订单", "门店订单"] : ["Online orders", "In-store orders"];
  const month = new Intl.DateTimeFormat(locale, { month: "short", timeZone: "UTC" });
  const chartData = sample.map((row, i) => ({
    month: month.format(Date.UTC(2025, i, 1)),
    [categories[0]]: row[0], [categories[1]]: row[1],
  }));
  return (
    <AreaChart
      data={chartData}
      index="month"
      categories={categories}
      valueFormatter={new Intl.NumberFormat(locale).format}
      customTooltip={CustomTooltip}
    />
  );
}
