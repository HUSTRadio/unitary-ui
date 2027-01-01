import { useI18n, CategoryBar } from "@hustradio/unitary-ui";

export function CategoryBarDefault37A8EEC1Example() {
  const { locale } = useI18n();
  const zh = locale === "zh-CN";
  return (
    <CategoryBar
      values={[62, 18, 20]}
      colors={["blue", "cyan", "gray"]}
      marker={{ value: 78, tooltip: zh ? "目标 78%" : "Target 78%" }}
    />
  );
}
