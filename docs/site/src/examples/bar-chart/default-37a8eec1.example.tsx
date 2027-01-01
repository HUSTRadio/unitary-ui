import { useI18n, BarChart } from "@hustradio/unitary-ui";

const sample = [
  [4400, 2605],
  [4305, 2410],
  [5230, 3215],
  [5490, 3460],
  [6102, 3922],
  [6204, 4015],
];

export function BarChartDefault37A8EEC1Example() {
  const { locale } = useI18n();
  const zh = locale === "zh-CN";
  const categories = zh ? ["销售额", "利润"] : ["Sales", "Profit"];
  const month = new Intl.DateTimeFormat(locale, { month: "short", timeZone: "UTC" });
  const chartData = sample.map((row, i) => ({
    month: month.format(Date.UTC(2025, i, 1)),
    [categories[0]]: row[0], [categories[1]]: row[1],
  }));
  return (
    <BarChart
      data={chartData}
      index="month"
      categories={categories}
      valueFormatter={new Intl.NumberFormat(locale, { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format}
    />
  );
}
