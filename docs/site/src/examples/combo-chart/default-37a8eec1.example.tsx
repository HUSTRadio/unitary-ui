import { useI18n, ComboChart } from "@hustradio/unitary-ui";

const sample = [
  [4400, 2205],
  [4305, 2310],
  [5230, 2144],
  [5490, 2360],
  [6102, 2278],
  [6204, 2465],
];

export function ComboChartDefault37A8EEC1Example() {
  const { locale } = useI18n();
  const zh = locale === "zh-CN";
  const categories = zh ? ["营收", "运营成本"] : ["Revenue", "Operating costs"];
  const currency = new Intl.NumberFormat(locale, { style: "currency", currency: "USD", maximumFractionDigits: 0 });
  const month = new Intl.DateTimeFormat(locale, { month: "short", timeZone: "UTC" });
  const chartData = sample.map((row, i) => ({
    month: month.format(Date.UTC(2025, i, 1)),
    [categories[0]]: row[0], [categories[1]]: row[1],
  }));
  return (
    <ComboChart
      data={chartData}
      index="month"
      barSeries={{
        categories: [categories[0]],
        colors: ["blue"],
        valueFormatter: currency.format,
      }}
      lineSeries={{
        categories: [categories[1]],
        colors: ["amber"],
        valueFormatter: currency.format,
      }}
    />
  );
}
