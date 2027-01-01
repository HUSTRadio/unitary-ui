import type {
  ComponentGuide,
  ComponentGuideRegistry,
  GuideLocale,
} from "../component-guide-schema";

const LEGEND_KEYS_ZH = "传入 onValueChange 后，按 Tab 聚焦图例按钮，再按 Enter 或空格键选中系列。选中项带下划线，按钮的 aria-pressed 为 true。再次按键可取消选择。图例可滚动时，按左右方向键在系列之间移动焦点。";
const LEGEND_KEYS_EN = "With onValueChange set, Tab to a legend button and press Enter or Space to select a series. The selected label is underlined and its button has aria-pressed set to true. Press Enter or Space again to clear the selection. In a scrolling legend, use the left and right arrow keys to move between series.";
const CHART_SELECTION_ZH = "图表在内部管理高亮状态。onValueChange 返回用户选中的内容，取消选择时返回 null。";
const CHART_SELECTION_EN = "The chart manages highlighting internally. onValueChange reports the selected item or null when the user clears the selection.";

/**
 * 图表分组（Tremor Raw 内置）双语组件指南。
 * demoKey 对应 examples/registry.ts 中登记的 demo id。
 */
export const CHARTS_GUIDES: Partial<ComponentGuideRegistry> = {
  "area-chart": {
    "zh-CN": {
      slug: "area-chart",
      locale: "zh-CN",
      summary: "用面积填充显示时间趋势，支持堆叠、百分比和自定义提示。",
      whenToUse: [
        "展示一个或多个序列随时间的趋势，且希望填充增强量感。",
        "需要表达总量（stacked）或份额（percent）而非单序列数值。",
      ],
      whenNotToUse: [
        "只需要干净的走势对比——用 LineChart。",
        "跨类目比较——用 BarChart。",
      ],
      examples: [
        { id: "area-chart-default", kind: "minimal", title: "默认面积图", description: "双系列渐变填充，valueFormatter 统一货币格式。" },
        { id: "area-chart-stacked", kind: "variant", title: "堆叠面积", description: "type=\"stacked\" 表达渠道构成的总访问量。" },
        { id: "area-chart-custom-tooltip", kind: "advanced", title: "自定义提示", description: "用 customTooltip 显示线上和门店的订单总数。" },
        { id: "area-chart-chart-card", kind: "advanced", title: "图表卡模式", description: "卡片头部承载标题与区间筛选，图表用 customTooltip 输出合计卡片。", demoKey: "chart-card" },
      ],
      accessibility: { status: "covered", content: [LEGEND_KEYS_ZH, "用 valueFormatter 给坐标轴和提示框中的数值加上单位。"] },
      controlledBehavior: { status: "not-applicable", reason: CHART_SELECTION_ZH },
      responsiveBehavior: { status: "covered", content: ["宽度随 ResponsiveContainer 自适应父容器；示例容器需显式高度（默认 h-80）。"] },
      themeBehavior: { status: "covered", content: ["坐标轴、网格与提示卡片使用语义 token，明暗主题自动适配；系列色为固定 9 色调色板。", "提示卡位移使用 --uni-motion-feedback（默认 120ms）与 --ease-snap，减少动画时直接定位；图例按钮滚动使用 --uni-motion-state（默认 200ms）与 --ease-in-out，并允许用户输入中断。"] },
    },
    "en-US": {
      slug: "area-chart",
      locale: "en-US",
      summary: "Show trends over time with filled areas, stacking, percentage mode, and custom tooltips.",
      whenToUse: [
        "Showing one or more series over time where the fill reinforces magnitude.",
        "Communicating totals (stacked) or shares (percent) instead of single-series values.",
      ],
      whenNotToUse: [
        "Clean trend comparison only — use LineChart.",
        "Comparing across categories — use BarChart.",
      ],
      examples: [
        { id: "area-chart-default", kind: "minimal", title: "Default area", description: "Two gradient-filled series with a shared currency formatter." },
        { id: "area-chart-stacked", kind: "variant", title: "Stacked areas", description: "type=\"stacked\" shows channel composition of total visits." },
        { id: "area-chart-custom-tooltip", kind: "advanced", title: "Custom tooltip", description: "Use customTooltip to show the total number of online and in-store orders." },
        { id: "area-chart-chart-card", kind: "advanced", title: "Chart card pattern", description: "The card header carries the title and range filter while the chart renders a total card via customTooltip.", demoKey: "chart-card" },
      ],
      accessibility: { status: "covered", content: [LEGEND_KEYS_EN, "Use valueFormatter to include units in axis labels and tooltips."] },
      controlledBehavior: { status: "not-applicable", reason: CHART_SELECTION_EN },
      responsiveBehavior: { status: "covered", content: ["Width adapts to the parent via ResponsiveContainer; example containers need an explicit height (default h-80)."] },
      themeBehavior: { status: "covered", content: ["Axes, grid, and tooltip card use semantic tokens for automatic light/dark adaptation; series colors come from the fixed 9-color palette.", "Tooltip movement uses --uni-motion-feedback (120ms by default) and --ease-snap, positioning immediately under reduced motion. Legend-button scrolling uses --uni-motion-state (200ms by default) and --ease-in-out, and user input can interrupt it."] },
    },
  },
  "bar-chart": {
    "zh-CN": {
      slug: "bar-chart",
      locale: "zh-CN",
      summary: "用柱形比较不同类别的数值，支持堆叠、百分比和横向布局。",
      whenToUse: ["跨类目比较离散数值。", "表达份额（percent）或构成（stacked）。", "类目标签较长时使用垂直布局。"],
      whenNotToUse: ["连续时间趋势——用面积图或折线图。", "占比只有两三段且空间紧张——用 CategoryBar。"],
      examples: [
        { id: "bar-chart-default", kind: "minimal", title: "默认柱状图", description: "分组双系列，valueFormatter 输出货币。" },
        { id: "bar-chart-stacked", kind: "variant", title: "堆叠柱状", description: "type=\"stacked\" 表达平台构成。" },
        { id: "bar-chart-vertical", kind: "variant", title: "垂直布局", description: "layout=\"vertical\" 适配长类目标签。" },
      ],
      accessibility: { status: "covered", content: [LEGEND_KEYS_ZH, "图例用于选择整个系列。需要逐项读取柱形数值时，请在图旁提供数据表。"] },
      controlledBehavior: { status: "not-applicable", reason: CHART_SELECTION_ZH },
      responsiveBehavior: { status: "covered", content: ["宽度自适应；类目过多时建议减少类目或开启 startEndOnly。"] },
      themeBehavior: { status: "covered", content: ["网格、坐标轴与提示卡片走语义 token，明暗主题自动适配。", "提示卡位移使用 --uni-motion-feedback（默认 120ms）与 --ease-snap，减少动画时直接定位；图例按钮滚动使用 --uni-motion-state（默认 200ms）与 --ease-in-out，并允许用户输入中断。"] },
    },
    "en-US": {
      slug: "bar-chart",
      locale: "en-US",
      summary: "Compare values across categories with bars, stacking, percentage mode, and horizontal bars.",
      whenToUse: ["Comparing discrete values across categories.", "Showing share (percent) or composition (stacked).", "Using the vertical layout when category labels are long."],
      whenNotToUse: ["Continuous time trends — use area or line charts.", "Two or three share segments in tight space — use CategoryBar."],
      examples: [
        { id: "bar-chart-default", kind: "minimal", title: "Default bars", description: "Grouped two-series chart with a currency formatter." },
        { id: "bar-chart-stacked", kind: "variant", title: "Stacked bars", description: "type=\"stacked\" shows platform composition." },
        { id: "bar-chart-vertical", kind: "variant", title: "Vertical layout", description: "layout=\"vertical\" fits long category labels." },
      ],
      accessibility: { status: "covered", content: [LEGEND_KEYS_EN, "Legend buttons select whole series. Include a data table alongside the chart when readers need individual bar values."] },
      controlledBehavior: { status: "not-applicable", reason: CHART_SELECTION_EN },
      responsiveBehavior: { status: "covered", content: ["Width adapts to the container; reduce categories or enable startEndOnly when crowded."] },
      themeBehavior: { status: "covered", content: ["Grid, axes, and tooltip card use semantic tokens for both themes.", "Tooltip movement uses --uni-motion-feedback (120ms by default) and --ease-snap, positioning immediately under reduced motion. Legend-button scrolling uses --uni-motion-state (200ms by default) and --ease-in-out, and user input can interrupt it."] },
    },
  },
  "line-chart": {
    "zh-CN": {
      slug: "line-chart",
      locale: "zh-CN",
      summary: "用折线比较连续趋势，支持坐标轴标题和自定义提示。",
      whenToUse: ["连续趋势且不希望面积填充带来量感干扰。", "需要标注坐标轴语义（xAxisLabel / yAxisLabel）。"],
      whenNotToUse: ["强调构成或总量——用面积图。", "类目比较——用柱状图。"],
      examples: [
        { id: "line-chart-default", kind: "minimal", title: "默认折线", description: "比较两座城市的月降水量，单位为毫米。" },
        { id: "line-chart-custom-tooltip", kind: "advanced", title: "自定义提示", description: "customTooltip 输出自定义样式的数值卡。" },
      ],
      accessibility: { status: "covered", content: [LEGEND_KEYS_ZH, "用 valueFormatter 给坐标轴和提示框中的数值加上单位。"] },
      controlledBehavior: { status: "not-applicable", reason: CHART_SELECTION_ZH },
      responsiveBehavior: { status: "covered", content: ["宽度自适应父容器；容器需显式高度。"] },
      themeBehavior: { status: "covered", content: ["坐标轴、网格与提示卡片使用语义 token。", "提示卡位移使用 --uni-motion-feedback（默认 120ms）与 --ease-snap，减少动画时直接定位；图例按钮滚动使用 --uni-motion-state（默认 200ms）与 --ease-in-out，并允许用户输入中断。"] },
    },
    "en-US": {
      slug: "line-chart",
      locale: "en-US",
      summary: "Compare continuous trends with lines, axis labels, and custom tooltips.",
      whenToUse: ["Continuous trends where area fills would add visual noise.", "Annotating axis semantics via xAxisLabel / yAxisLabel."],
      whenNotToUse: ["Emphasizing composition or totals — use the area chart.", "Category comparison — use the bar chart."],
      examples: [
        { id: "line-chart-default", kind: "minimal", title: "Default lines", description: "Compare monthly rainfall in two cities, measured in millimeters." },
        { id: "line-chart-custom-tooltip", kind: "advanced", title: "Custom tooltip", description: "customTooltip renders a custom value card." },
      ],
      accessibility: { status: "covered", content: [LEGEND_KEYS_EN, "Use valueFormatter to include units in axis labels and tooltips."] },
      controlledBehavior: { status: "not-applicable", reason: CHART_SELECTION_EN },
      responsiveBehavior: { status: "covered", content: ["Width adapts to the parent; the container needs an explicit height."] },
      themeBehavior: { status: "covered", content: ["Axes, grid, and tooltip card use semantic tokens.", "Tooltip movement uses --uni-motion-feedback (120ms by default) and --ease-snap, positioning immediately under reduced motion. Legend-button scrolling uses --uni-motion-state (200ms by default) and --ease-in-out, and user input can interrupt it."] },
    },
  },
  "combo-chart": {
    "zh-CN": {
      slug: "combo-chart",
      locale: "zh-CN",
      summary: "在同一图中组合柱形和折线，可用双轴表示不同量纲。",
      whenToUse: ["两个相关指标共享同一类目轴（如收入与利润率）。", "两系列数值范围不可比时开启 enableBiaxial。"],
      whenNotToUse: ["指标多于两条主线——拆成多图或用图卡组合。", "只需要单一图表形态——直接用 BarChart / LineChart。"],
      examples: [
        { id: "combo-chart-default", kind: "minimal", title: "默认组合", description: "柱（收入）+ 线（成本）共轴。" },
        { id: "combo-chart-biaxial", kind: "variant", title: "双轴", description: "enableBiaxial 让金额与百分比共存。" },
      ],
      accessibility: { status: "covered", content: [LEGEND_KEYS_ZH, "图例中的方块代表柱形，短线代表折线。"] },
      controlledBehavior: { status: "not-applicable", reason: CHART_SELECTION_ZH },
      responsiveBehavior: { status: "covered", content: ["宽度自适应；双轴时右轴标签占位，注意窄屏留白。" ] },
      themeBehavior: { status: "covered", content: ["网格、轴与提示卡片走语义 token。", "提示卡位移使用 --uni-motion-feedback（默认 120ms）与 --ease-snap，减少动画时直接定位；图例按钮滚动使用 --uni-motion-state（默认 200ms）与 --ease-in-out，并允许用户输入中断。"] },
    },
    "en-US": {
      slug: "combo-chart",
      locale: "en-US",
      summary: "Combine bars and lines in one chart, with optional dual axes for different units.",
      whenToUse: ["Two related metrics sharing a category axis (e.g. revenue and margin).", "Enabling enableBiaxial when the series ranges are incomparable."],
      whenNotToUse: ["More than two main metrics — split into multiple charts or chart cards.", "A single shape suffices — use BarChart / LineChart directly."],
      examples: [
        { id: "combo-chart-default", kind: "minimal", title: "Default combo", description: "Bars (revenue) plus a line (costs) on a shared axis." },
        { id: "combo-chart-biaxial", kind: "variant", title: "Biaxial", description: "enableBiaxial puts currency and percent side by side." },
      ],
      accessibility: { status: "covered", content: [LEGEND_KEYS_EN, "Squares represent bars in the legend. Short lines represent line series."] },
      controlledBehavior: { status: "not-applicable", reason: CHART_SELECTION_EN },
      responsiveBehavior: { status: "covered", content: ["Width adapts; with biaxial mode the right axis reserves space on narrow screens."] },
      themeBehavior: { status: "covered", content: ["Grid, axes, and tooltip card use semantic tokens.", "Tooltip movement uses --uni-motion-feedback (120ms by default) and --ease-snap, positioning immediately under reduced motion. Legend-button scrolling uses --uni-motion-state (200ms by default) and --ease-in-out, and user input can interrupt it."] },
    },
  },
  "donut-chart": {
    "zh-CN": {
      slug: "donut-chart",
      locale: "zh-CN",
      summary: "用环形或饼形显示各部分占比，环形中心可显示主指标。",
      whenToUse: ["占比结构 ≤5 段。", "中心主指标无需悬停即可读。"],
      whenNotToUse: ["精确数值比较——柱状图或条形列表更易读。", "扇区很多——合并为「其他」或改用 BarList。"],
      examples: [
        { id: "donut-chart-default", kind: "minimal", title: "默认环形", description: "四城访客占比带中心合计。" },
        { id: "donut-chart-pie", kind: "variant", title: "饼形", description: "variant=\"pie\" 去除中心留白。" },
      ],
      accessibility: { status: "covered", content: ["提示框显示扇区数值。图表没有内置图例，建议在图旁列出各项名称和数值，方便键盘和读屏用户查阅。"] },
      controlledBehavior: { status: "not-applicable", reason: "展示型组件。" },
      responsiveBehavior: { status: "covered", content: ["固定 h-40 w-40 方形容器，横向排列时注意留白。"] },
      themeBehavior: { status: "covered", content: ["提示卡片使用语义 token，扇区颜色来自固定调色板。"] },
    },
    "en-US": {
      slug: "donut-chart",
      locale: "en-US",
      summary: "Show proportions as a donut or pie; the donut center can display a main metric.",
      whenToUse: ["Share-of-total structures with five or fewer slices.", "A center metric readable without hovering."],
      whenNotToUse: ["Precise value comparison — bars or a bar list read faster.", "Many slices — bucket into \"Other\" or switch to BarList."],
      examples: [
        { id: "donut-chart-default", kind: "minimal", title: "Default donut", description: "Four-city visitor share with a center total." },
        { id: "donut-chart-pie", kind: "variant", title: "Pie", description: "variant=\"pie\" removes the center hole." },
      ],
      accessibility: { status: "covered", content: ["Tooltips show slice values. The chart has no built-in legend. List the names and values alongside it for keyboard and screen reader users."] },
      controlledBehavior: { status: "not-applicable", reason: "Display-only component." },
      responsiveBehavior: { status: "covered", content: ["Fixed h-40 w-40 square container; mind spacing in horizontal layouts."] },
      themeBehavior: { status: "covered", content: ["The tooltip card uses semantic tokens. Slice colors come from the fixed palette."] },
    },
  },
  "spark-chart": {
    "zh-CN": {
      slug: "spark-chart",
      locale: "zh-CN",
      summary: "用迷你面积图、折线图或柱状图显示卡片和表格中的趋势。",
      whenToUse: ["在紧凑空间传达单一序列的走势方向。", "与显式数值配对使用（数值负责精确，小图负责形状）。"],
      whenNotToUse: ["需要坐标轴、图例或 tooltip 的完整图表场景。", "多系列对比。"],
      examples: [
        { id: "spark-chart-default", kind: "minimal", title: "三种迷你图", description: "面积、折线、柱形三列并排展示。" },
        { id: "spark-chart-kpi-card", kind: "advanced", title: "KPI 统计卡模式", description: "指标大字号 + 趋势微图 + 涨跌标注，第三张卡用环形微图表达占比。", demoKey: "kpi-card" },
      ],
      accessibility: { status: "covered", content: ["迷你图不承载精确数值，须搭配文本数值；可用 aria-label 标注趋势摘要。"] },
      controlledBehavior: { status: "not-applicable", reason: "展示型组件。" },
      responsiveBehavior: { status: "covered", content: ["宽度自适应父容器，高度固定紧凑。"] },
      themeBehavior: { status: "covered", content: ["颜色沿用图表调色板，容器无底色依赖。"] },
    },
    "en-US": {
      slug: "spark-chart",
      locale: "en-US",
      summary: "Show trends inside cards or tables with a small area, line, or bar chart.",
      whenToUse: ["Conveying a single series' direction in compact space.", "Pairing with an explicit number (number for precision, spark for shape)."],
      whenNotToUse: ["Full chart contexts needing axes, legends, or tooltips.", "Multi-series comparison."],
      examples: [
        { id: "spark-chart-default", kind: "minimal", title: "Three spark kinds", description: "Area, line, and bar sparks side by side." },
        { id: "spark-chart-kpi-card", kind: "advanced", title: "KPI card pattern", description: "Large metric, trend spark, and delta marker, with a donut micro-chart for share in the third card.", demoKey: "kpi-card" },
      ],
      accessibility: { status: "covered", content: ["Sparks never carry exact values; pair them with text and optionally aria-label trend summaries."] },
      controlledBehavior: { status: "not-applicable", reason: "Display-only component." },
      responsiveBehavior: { status: "covered", content: ["Width adapts to the parent with a fixed compact height."] },
      themeBehavior: { status: "covered", content: ["Colors reuse the chart palette; containers carry no background dependency."] },
    },
  },
  "category-bar": {
    "zh-CN": {
      slug: "category-bar",
      locale: "zh-CN",
      summary: "用分段横条显示占比，可添加阈值标记和提示。",
      whenToUse: ["在卡片等空间有限的区域比较各项占比。", "需要标记目标线或阈值（marker）。"],
      whenNotToUse: ["精确数值或排名——用 BarList。", "扇区语义或中心指标——用环形图。"],
      examples: [
        { id: "category-bar-default", kind: "minimal", title: "默认分类条", description: "三段占比加目标标记。" },
      ],
      accessibility: { status: "covered", content: ["values 中的每个值都必须是非负有限数，总和也必须有限。空数组显示“暂无数据”，全为零时显示“合计为零”。这两种情况下都不绘制分段和标记。", "标签显示累计值。有效标记以 meter 表示，位置和读屏数值都限制在 0 到总和之间。悬停可查看 marker.tooltip。标记值非有限时隐藏标记。"] },
      controlledBehavior: { status: "not-applicable", reason: "纯展示组件。" },
      responsiveBehavior: { status: "covered", content: ["宽度自适应父容器。"] },
      themeBehavior: { status: "covered", content: ["分段色为调色板色；标签文字用语义 token。"] },
    },
    "en-US": {
      slug: "category-bar",
      locale: "en-US",
      summary: "Show proportions in a segmented bar, with optional threshold markers and tooltips.",
      whenToUse: ["Compare proportions in a small space, such as a card.", "Set marker to indicate a target or threshold."],
      whenNotToUse: ["Use BarList for exact values or rankings.", "Use a donut chart for slices or a central value."],
      examples: [
        { id: "category-bar-default", kind: "minimal", title: "Default category bar", description: "Three segments plus a target marker." },
      ],
      accessibility: { status: "covered", content: ["Use finite, non-negative values with a finite total. An empty array shows “No data”. An all-zero array shows “Total is zero”. Both states omit the segments and marker.", "Labels show cumulative values. A finite marker uses the meter role. Its position and accessible value stay between 0 and the total. Hover to read marker.tooltip. A non-finite marker is hidden."] },
      controlledBehavior: { status: "not-applicable", reason: "Static display component." },
      responsiveBehavior: { status: "covered", content: ["Width adapts to the parent container."] },
      themeBehavior: { status: "covered", content: ["Segments use palette colors, and labels use semantic text tokens."] },
    },
  },
  "bar-list": {
    "zh-CN": {
      slug: "bar-list",
      locale: "zh-CN",
      summary: "用条形和数值展示排名，条目名称可链接到详情页。",
      whenToUse: ["在同一行显示名称、数值和详情链接。", "页面流量、来源榜等榜单场景。"],
      whenNotToUse: ["占比结构——用环形图或分类条。", "连续趋势——用迷你趋势图。"],
      examples: [
        { id: "bar-list-default", kind: "minimal", title: "默认条形列表", description: "页面访问量排行，数值格式化输出。" },
      ],
      accessibility: { status: "covered", content: ["每行都显示名称和数值。数值为零时保留该行，条形宽度为零。", "value 必须是非负有限数。任意一项无效时，列表显示错误提示，整组数据都不绘制。空数组显示“暂无数据”。"] },
      controlledBehavior: { status: "not-applicable", reason: "数据由调用方提供。设置 onValueChange 后，点击条形会返回对应条目。" },
      responsiveBehavior: { status: "covered", content: ["宽度自适应；名称过长自动截断省略。"] },
      themeBehavior: { status: "covered", content: ["文字使用主题前景色，条形在浅色和深色主题中使用不同深浅的蓝色。"] },
    },
    "en-US": {
      slug: "bar-list",
      locale: "en-US",
      summary: "Rank items with bars and values. Each name can link to a details page.",
      whenToUse: ["Show a name, value, and link to details in the same row.", "Rank pages or traffic sources by visits."],
      whenNotToUse: ["Use a donut chart or category bar to compare proportions.", "Use a spark chart for continuous trends."],
      examples: [
        { id: "bar-list-default", kind: "minimal", title: "Default bar list", description: "Page-visit ranking with formatted values." },
      ],
      accessibility: { status: "covered", content: ["Each row shows a name and value. Zero values keep their rows and have zero-width bars.", "Each value must be finite and non-negative. If any value is invalid, the list shows an error and draws no bars. An empty array shows “No data”."] },
      controlledBehavior: { status: "not-applicable", reason: "Your page supplies the data. When a user clicks a bar, onValueChange receives the corresponding item." },
      responsiveBehavior: { status: "covered", content: ["The list fits its container and truncates long names with an ellipsis."] },
      themeBehavior: { status: "covered", content: ["Text uses the theme foreground color. The bars use different shades of blue in light and dark modes."] },
    },
  },
  tracker: {
    "zh-CN": {
      slug: "tracker",
      locale: "zh-CN",
      summary: "用一系列状态块显示可用性、构建结果等事件历史。",
      whenToUse: ["离散事件历史（uptime、构建结果）。", "需要紧凑的时间线状态概览。"],
      whenNotToUse: ["连续指标——用面积图或折线图。", "需要精确数值标签——用表格。"],
      examples: [
        { id: "tracker-default", kind: "minimal", title: "默认跟踪条", description: "29 天状态块序列。" },
      ],
      accessibility: { status: "covered", content: ["在提示框中说明日期和状态，并在图表旁列出异常日期，方便键盘和读屏用户查阅。"] },
      controlledBehavior: { status: "not-applicable", reason: "纯展示组件。" },
      responsiveBehavior: { status: "covered", content: ["按容器宽度控制状态块数量。历史记录过多时，由外层容器提供横向滚动。"] },
      themeBehavior: { status: "covered", content: ["状态色沿用功能色 token；空槽使用低对比色。"] },
    },
    "en-US": {
      slug: "tracker",
      locale: "en-US",
      summary: "Show event history, such as uptime or build results, as a sequence of status blocks.",
      whenToUse: ["Show individual events such as uptime checks or build results.", "Summarize changes in status on a compact timeline."],
      whenNotToUse: ["Use an area or line chart for continuous metrics.", "Use a table to show exact values."],
      examples: [
        { id: "tracker-default", kind: "minimal", title: "Default tracker", description: "A 29-day sequence of status blocks." },
      ],
      accessibility: { status: "covered", content: ["Include the day and status in each tooltip. List incidents next to the chart for keyboard and screen reader users."] },
      controlledBehavior: { status: "not-applicable", reason: "Static display component." },
      responsiveBehavior: { status: "covered", content: ["Choose a block count that fits the available width. For longer histories, let the surrounding container scroll horizontally."] },
      themeBehavior: { status: "covered", content: ["Use semantic color tokens for status blocks and a muted color for empty slots."] },
    },
  },
  "progress-circle": {
    "zh-CN": {
      slug: "progress-circle",
      locale: "zh-CN",
      summary: "用圆环显示完成度或容量占比，中心可放数值和说明。",
      whenToUse: ["突出显示单个任务的完成度或容量使用率。", "在圆环中心同时显示数值和说明。"],
      whenNotToUse: ["表盘式仪表读数——用 Gauge。", "多段占比——用分类条或环形图。"],
      examples: [
        { id: "progress-circle-default", kind: "minimal", title: "默认进度环", description: "显示带宽使用率，并在中心标注百分比。" },
      ],
      accessibility: { status: "covered", content: ["进度环和读屏数值都限制在 0 到 max 之间。max 非正或非有限时按 100 处理。省略 value 或传入非有限值时显示 0。", "组件只显示确定的进度。请在 children 中显示与圆环一致的数值。"] },
      controlledBehavior: { status: "not-applicable", reason: "纯展示组件，进度由 value/max props 决定。" },
      responsiveBehavior: { status: "covered", content: ["尺寸由 radius 与 strokeWidth 决定，配合布局容器使用。"] },
      themeBehavior: { status: "covered", content: ["用 variant 选择进度环的配色，轨道颜色比进度线浅。"] },
    },
    "en-US": {
      slug: "progress-circle",
      locale: "en-US",
      summary: "Show completion or capacity as a ring, with a value and description in the center.",
      whenToUse: ["Show how much of a task is complete or how much capacity is in use.", "Display the value and a label in the center of the ring."],
      whenNotToUse: ["Use Gauge for a dial.", "Use a category bar or donut chart to compare multiple shares of a total."],
      examples: [
        { id: "progress-circle-default", kind: "minimal", title: "Default progress circle", description: "Show bandwidth usage with a percentage in the center." },
      ],
      accessibility: { status: "covered", content: ["The ring and its accessible value use the same range from 0 to max. A nonpositive or non-finite max defaults to 100. A missing or non-finite value defaults to 0.", "The ring always shows determinate progress. Keep the text in children consistent with the ring."] },
      controlledBehavior: { status: "not-applicable", reason: "The value and max props determine progress." },
      responsiveBehavior: { status: "covered", content: ["Set radius and strokeWidth to size the ring for its container."] },
      themeBehavior: { status: "covered", content: ["Use variant to choose the ring colors. The track is lighter than the progress arc."] },
    },
  },
};

/**
 * 与其他 guides-XX 一致的 ZH / EN 扁平记录（由上方双语结构派生）。
 * CHARTS_GUIDES 声明为 Partial，因此需要跳过未登记的条目。
 */
function flattenChartsGuides(locale: GuideLocale): Record<string, ComponentGuide> {
  const flattened: Record<string, ComponentGuide> = {};
  for (const [slug, pair] of Object.entries(CHARTS_GUIDES)) {
    if (pair) {
      flattened[slug] = pair[locale];
    }
  }
  return flattened;
}

export const CHARTS_GUIDES_ZH: Record<string, ComponentGuide> = flattenChartsGuides("zh-CN");

export const CHARTS_GUIDES_EN: Record<string, ComponentGuide> = flattenChartsGuides("en-US");
