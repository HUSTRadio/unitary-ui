import { useI18n, ComboChart } from "@hustradio/unitary-ui";

const sample = [
  [4400, 0.18],
  [4305, 0.16],
  [5230, 0.21],
  [5490, 0.24],
  [6102, 0.26],
  [6204, 0.25],
];

export function ComboChartBiaxial2A9F5C3EExample() {
  const { locale } = useI18n();
  const zh = locale === "zh-CN";
  const categories = zh ? ["营收", "利润率"] : ["Revenue", "Margin"];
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
      enableBiaxial
      barSeries={{
        categories: [categories[0]],
        colors: ["blue"],
        valueFormatter: currency.format,
      }}
      lineSeries={{
        categories: [categories[1]],
        colors: ["emerald"],
        valueFormatter: new Intl.NumberFormat(locale, { style: "percent" }).format,
      }}
    />
  );
}
