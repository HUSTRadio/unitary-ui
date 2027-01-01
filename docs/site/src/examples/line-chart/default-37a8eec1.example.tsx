import { useI18n, LineChart } from "@hustradio/unitary-ui";

const sample = [
  [4.5, 68],
  [5.2, 61],
  [9.1, 72],
  [13.4, 88],
  [17.8, 95],
  [21.9, 82],
];

export function LineChartDefault37A8EEC1Example() {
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
      valueFormatter={(value) => `${value.toLocaleString(locale, { minimumFractionDigits: 1 })} mm`}
      xAxisLabel={zh ? "月份" : "Month"}
      yAxisLabel={zh ? "降水量" : "Rainfall"}
    />
  );
}
