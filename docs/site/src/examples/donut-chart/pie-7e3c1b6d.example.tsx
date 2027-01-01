import { cn, DonutChart, getColorClassName, useI18n } from "@hustradio/unitary-ui";

const cities = [
  { name: "New York", nameZh: "纽约", value: 95574 },
  { name: "London", nameZh: "伦敦", value: 53925 },
  { name: "Toronto", nameZh: "多伦多", value: 40751 },
  { name: "Paris", nameZh: "巴黎", value: 32457 },
];

export function DonutChartPie7E3C1B6DExample() {
  const { locale } = useI18n();
  const zh = locale === "zh-CN";
  const cityData = cities.map(({ name, nameZh, value }) => ({
    name: zh ? nameZh : name,
    value,
  }));
  const colors = ["blue", "cyan", "violet", "amber"] as const;
  const number = new Intl.NumberFormat(locale);
  return (
    <div className="flex flex-wrap items-center justify-center gap-4">
      <DonutChart
        variant="pie"
        data={cityData}
        category="name"
        value="value"
        colors={[...colors]}
        valueFormatter={number.format}
      />
      <ul className="space-y-1 text-copy-13" aria-label={zh ? "各城市访客数" : "Visitors by city"}>
        {cityData.map(({ name, value }, i) => (
          <li key={name} className="flex items-center gap-2">
            <span aria-hidden className={cn("size-2 rounded-full", getColorClassName(colors[i], "bg"))} />
            {name}
            <span className="ml-auto tabular-nums">{number.format(value)}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
