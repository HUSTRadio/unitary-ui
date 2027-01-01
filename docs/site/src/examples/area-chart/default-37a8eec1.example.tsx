import { useI18n, AreaChart } from "@hustradio/unitary-ui";

const sample = [
  [2890, 2453],
  [2756, 2381],
  [3322, 3052],
  [3410, 3270],
  [3870, 3621],
  [4012, 3925],
];

export function AreaChartDefault37A8EEC1Example() {
  const { locale } = useI18n();
  const zh = locale === "zh-CN";
  const categories = zh ? ["销售额", "付款额"] : ["Sales", "Payments"];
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
      valueFormatter={new Intl.NumberFormat(locale, { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format}
    />
  );
}
