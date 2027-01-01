import { CHART_COMPONENT_NAMES, getComponentDocsPath } from "../data/docs-routes";
import { AreaChart } from "@hustradio/unitary-ui";

import { COMPONENTS } from "../data/components";
import { type DocsLanguage } from "../i18n/language";
import {
  DocsPageLead,
  DocsPageTitle,
  DocsBlock,
} from "../components/docs-typography";

/**
 * 「图表」分组首页（/charts）：画廊式索引页。
 * 对齐 tremor.so/charts 的展示方式：顶部 hero demo（面积图）+ 逐组件卡片网格。
 * 卡片与 /components 索引共用 docs-card 视觉语言；详情页由 component-detail 渲染器承接。
 */

const SAMPLE = [
  { visitors: 2890, pageviews: 4210 },
  { visitors: 3012, pageviews: 4480 },
  { visitors: 3245, pageviews: 4932 },
  { visitors: 3120, pageviews: 4750 },
  { visitors: 3560, pageviews: 5418 },
  { visitors: 3822, pageviews: 5890 },
];

const COPY = {
  "zh-CN": {
    lead: "图表基于 Tremor Raw，覆盖趋势、数值比较、占比和迷你图，支持明暗主题。",
    heroTitle: "网站访问统计",
    heroSubtitle: "2025 年 1 月至 6 月的示例数据",
    visitors: "访客数",
    pageviews: "浏览量",
  },
  "en-US": {
    lead: "Charts based on Tremor Raw for trends, comparisons, proportions, and small visualizations, with light and dark themes.",
    heroTitle: "Visitor analytics",
    heroSubtitle: "Sample data from January to June 2025",
    visitors: "Visitors",
    pageviews: "Pageviews",
  },
} as const;

export function ChartsGalleryPage({ language }: { language: DocsLanguage }) {
  const copy = COPY[language];
  const month = new Intl.DateTimeFormat(language, { month: "short", timeZone: "UTC" });
  const data = SAMPLE.map(({ visitors, pageviews }, index) => ({
    month: month.format(Date.UTC(2025, index, 1)),
    [copy.visitors]: visitors,
    [copy.pageviews]: pageviews,
  }));
  const charts = COMPONENTS.filter((component) => CHART_COMPONENT_NAMES.has(component.name));

  return (
    <div>
      <DocsPageTitle>{language === "zh-CN" ? "图表" : "Charts"}</DocsPageTitle>
      <DocsPageLead className="max-w-xl">{copy.lead}</DocsPageLead>

      <DocsBlock data-demo-component="area-chart" data-demo-mode="live">
        <div className="rounded-[8px] border border-gray-alpha-400 bg-background-100">
          <div className="flex flex-col gap-1 border-b border-gray-alpha-400 p-6 pb-4">
            <h2 className="text-label-16 font-medium text-foreground">{copy.heroTitle}</h2>
            <p className="text-copy-13 text-muted-foreground">{copy.heroSubtitle}</p>
          </div>
          <div className="w-full p-6">
            <AreaChart
              data={data}
              index="month"
              categories={[copy.visitors, copy.pageviews]}
              colors={["blue", "violet"]}
              valueFormatter={new Intl.NumberFormat(language).format}
            />
          </div>
        </div>
      </DocsBlock>

      <div className="mt-10 grid grid-cols-1 border-t border-l border-border sm:grid-cols-2 xl:grid-cols-3">
        {charts.map((component) => (
          <a
            key={component.name}
            href={`#${getComponentDocsPath(component.name)}`}
            data-slot="docs-card"
            className="group block border-b border-r border-border p-6 transition-colors hover:bg-gray-alpha-100"
          >
            <p
              data-slot="component-id"
              className="font-mono text-label-12 text-muted-foreground"
            >
              {component.name}
            </p>
            <h2 className="mt-1 text-label-16 font-medium text-foreground">
              {language === "zh-CN" ? (component.labelZh ?? component.label) : component.label}
            </h2>
            <p className="mt-1 text-copy-13 text-muted-foreground">
              {language === "zh-CN"
                ? (component.descriptionZh ?? component.description)
                : component.description}
            </p>
          </a>
        ))}
      </div>
    </div>
  );
}
