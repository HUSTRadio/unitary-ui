import { useI18n, BarChart } from "@hustradio/unitary-ui";

const verticalData = [
  { browser: "Chrome", visits: 4245 },
  { browser: "Safari", visits: 2100 },
  { browser: "Firefox", visits: 1301 },
  { browser: "Edge", visits: 876 },
];

export function BarChartVertical9F0A3C5EExample() {
  const { locale } = useI18n();
  const zh = locale === "zh-CN";
  return (
    <BarChart
      className="h-64"
      data={verticalData.map(({ browser, visits }) => ({ browser, [zh ? "访问量" : "Visits"]: visits }))}
      index="browser"
      categories={[zh ? "访问量" : "Visits"]}
      layout="vertical"
      valueFormatter={new Intl.NumberFormat(locale).format}
    />
  );
}
