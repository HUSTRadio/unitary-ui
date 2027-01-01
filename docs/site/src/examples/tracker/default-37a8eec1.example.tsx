import { useI18n, Tracker } from "@hustradio/unitary-ui";

export function TrackerDefault37A8EEC1Example() {
  const zh = useI18n().locale === "zh-CN";
  const data = Array.from({ length: 29 }, (_, index) => {
    const day = index + 1;
    const down = day === 6 || day === 19;
    const slow = day === 7;
    const status = zh
      ? (down ? "中断" : slow ? "响应慢" : "正常")
      : (down ? "outage" : slow ? "slow response" : "operational");
    return {
      color: down ? "bg-danger" : slow ? "bg-warning" : "bg-success",
      tooltip: zh ? `第 ${day} 天，${status}` : `Day ${day}, ${status}`,
    };
  });
  const incidents = data.filter(day => day.color !== "bg-success");
  return (
    <figure className="w-full">
      <Tracker data={data} />
      <figcaption className="mt-2 text-copy-13 text-muted-foreground">
        {incidents.map(day => day.tooltip).join(" · ")}
        {zh ? "。其余日期正常。" : ". All other days were operational."}
      </figcaption>
    </figure>
  );
}
