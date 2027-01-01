import { useI18n, AreaChart } from "@hustradio/unitary-ui";

const sample = [
  [1243, 954, 312],
  [1101, 1001, 367],
  [1452, 1213, 420],
  [1390, 1345, 452],
  [1612, 1490, 511],
  [1705, 1621, 598],
];

export function AreaChartStacked5E4F2A9BExample() {
  const { locale } = useI18n();
  const zh = locale === "zh-CN";
  const categories = zh ? ["桌面端", "移动端", "嵌入式"] : ["Desktop", "Mobile", "Embedded"];
  const month = new Intl.DateTimeFormat(locale, { month: "short", timeZone: "UTC" });
  const chartData = sample.map((row, i) => ({
    month: month.format(Date.UTC(2025, i, 1)),
    [categories[0]]: row[0], [categories[1]]: row[1], [categories[2]]: row[2],
  }));
  return (
    <AreaChart
      className="h-72"
      data={chartData}
      index="month"
      categories={categories}
      type="stacked"
      valueFormatter={new Intl.NumberFormat(locale).format}
    />
  );
}
