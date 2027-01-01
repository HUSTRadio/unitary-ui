import { useI18n, ProgressCircle } from "@hustradio/unitary-ui";

export function ProgressCircleDefault37A8EEC1Example() {
  const { locale } = useI18n();
  const zh = locale === "zh-CN";
  return (
    <div className="flex items-center gap-3">
      <ProgressCircle value={75} max={100} radius={40} strokeWidth={6}>
        <p className="text-copy-14 font-medium text-foreground">75%</p>
      </ProgressCircle>
      <div className="flex flex-col">
        <p className="text-copy-14 font-medium text-foreground">{zh ? "已用流量" : "Bandwidth used"}</p>
        <p className="text-copy-13 text-muted-foreground">{zh ? "已用 375 GB，共 500 GB" : "375 GB of 500 GB"}</p>
      </div>
    </div>
  );
}
