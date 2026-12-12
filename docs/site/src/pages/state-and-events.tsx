import type { DocsLanguage } from "../i18n/language";

import { DocArticle, type DocPageContent } from "../components/doc-content";

/**
 * 「状态与事件」页面文案：结构化内容模型，中英双份同构，
 * 由 DocArticle 统一渲染（排版层级、行内代码样式集中在一处）。
 */

const zh: DocPageContent = {
  title: "状态与事件",
  lead: [
    "组件通过属性和回调提供状态控制，不提供 ",
    { code: "componentDidMount" },
    "、",
    { code: "componentWillUnmount" },
    " 这类通用生命周期接口。本页说明如何管理状态、接收变化和取消操作。",
  ],
  sections: [
    {
      heading: "受控与非受控",
      blocks: [
        {
          p: [
            "支持受控与非受控模式的组件（如 ",
            { code: "Input" },
            "、",
            { code: "Select" },
            "、",
            { code: "Combobox" },
            "、",
            { code: "Switch" },
            "）可以由父组件或组件自身保存状态：",
          ],
        },
        {
          ul: [
            [
              { strong: "受控模式：" },
              "父组件保存状态，通过 ",
              { code: "value" },
              "、",
              { code: "open" },
              " 或 ",
              { code: "checked" },
              " 传给组件，同时传对应的 ",
              { code: "on…Change" },
              " 回调接收新值。将新值写回状态后，界面才会更新。",
            ],
            [
              { strong: "非受控模式：" },
              "通过 ",
              { code: "defaultValue" },
              "、",
              { code: "defaultOpen" },
              " 或 ",
              { code: "defaultChecked" },
              " 设置初始值，之后由组件更新内部状态。是否提供变更回调，见对应组件的 API。",
            ],
          ],
        },
        {
          p: [
            "需要同步其他控件或从外部修改状态时，使用受控模式；只需设置初始值时，使用非受控模式。同一个状态不要同时传 ",
            { code: "value" },
            " 和 ",
            { code: "defaultValue" },
            "。具体支持哪些属性，以组件 API 为准。",
          ],
        },
      ],
    },
    {
      heading: "回调与取消操作",
      blocks: [
        {
          ul: [
            [
              { code: "on…Change" },
              " 通知状态变化请求。受控模式下，由父组件决定是否更新状态。",
            ],
            [
              { code: "onSelect" },
              "、",
              { code: "onConfirm" },
              "、",
              { code: "onCopy" },
              " 分别处理选择、确认和复制。触发时机和参数见各组件的 API。",
            ],
            [
              { strong: "取消后续操作：" },
              "部分组件先调用点击回调；在回调中调用 ",
              { code: "event.preventDefault()" },
              " 即取消。目前 ",
              { code: "CopyButton" },
              "、",
              { code: "TextWithCopyButton" },
              " 支持此用法，取消后不会复制或显示反馈。其他组件的取消方式见各自 API。",
            ],
            [
              "各组件的 API 表列出属性和回调签名。本库新增的属性（如 ",
              { code: "Checkbox.defaultChecked" },
              "）标有“框架扩展”。",
            ],
          ],
        },
      ],
    },
    {
      heading: "组件专用钩子与事件",
      blocks: [
        {
          p: [
            "组件专用钩子和事件见对应文档，例如 ",
            { link: ["Radio useRadio", "/components/radio"] },
            "、",
            { link: ["Toast useToasts", "/components/toast"] },
            "，以及 Video 的原生播放事件。",
          ],
        },
      ],
    },
    {
      heading: "草稿持久化",
      blocks: [
        {
          p: [
            "useDraft(options) 把表单草稿存进一个带命名空间与 schema 版本的存储键（",
            { code: "unitary-draft/v<version>/<key>" },
            "）：只在当前值与基线不同时写入，回到基线即删除记录，因此未编辑的表单不会留下存储痕迹。",
          ],
        },
        {
          ul: [
            [
              "不传 ",
              { code: "key" },
              " 时完全不触碰存储；",
              { code: "storage" },
              " 传 ",
              { code: "null" },
              " 或不可用（服务端渲染、隐私模式）时退化为普通 state。",
            ],
            [
              "服务端渲染返回 ",
              { code: "initial" },
              "，",
              { code: "isHydrated" },
              " 在客户端恢复完成后变为 true。切换存储键或版本时，组件先读取对应的草稿，避免把上一份草稿写入新位置。",
            ],
            [
              { code: "reset()" },
              " 回到基线并清理本命名空间的旧版本残留，不会碰其它命名空间或无关的存储键。",
            ],
            [
              "损坏的 JSON、旧版本记录、配额异常与存储禁用都只影响持久化，不抛给调用方；",
              { code: "serialize" },
              " / ",
              { code: "deserialize" },
              " 可替换序列化方式。",
            ],
          ],
        },
      ],
    },
    {
      heading: "任务数据适配器",
      blocks: [
        {
          p: [
            "usePolling 与 useEventStream 只负责「怎么拿数据」：前者按间隔轮询、后者订阅事件流。两者都不缓存、不共享状态，也不提供通用 async store——每个实例只管理自己的一次订阅。",
          ],
        },
        {
          ul: [
            [
              "失败后统一走 ",
              { code: "nextBackoffDelay(attempt, options)" },
              " 指数退避（默认 1s 起、2 倍增长、30s 封顶），两个适配器共用同一套参数。",
            ],
            [
              { code: "usePolling" },
              " 会等上一次请求结束再发起下一次。设置 immediate: false 后，仍可调用 refresh() 立即请求数据。",
              { code: "isDone(value)" },
              " 返回 true（例如已到终态）后停止调度。",
            ],
            [
              "卸载、",
              { code: "stop()" },
              "、",
              { code: "close()" },
              " 以及参数变化都会清理定时器并 abort 或 close 当前连接，不残留订阅。",
            ],
            [
              { code: "useEventStream" },
              " 在连接打开后将 isConnected 设为 true。收到 ",
              { code: "error" },
              " 后关闭旧连接，逐步延长重试间隔。解析失败时只调用 ",
              { code: "onError" },
              "，连接保持。",
            ],
            [
              "两者都接受 ",
              { code: "enabled" },
              " 以按条件挂起；",
              { code: "fetcher" },
              " 应尊重传入的 AbortSignal。",
            ],
          ],
        },
      ],
    },
  ],
};

const en: DocPageContent = {
  title: "State & Events",
  lead: [
    "Components expose state control through props and callbacks, without general lifecycle APIs such as ",
    { code: "componentDidMount" },
    " or ",
    { code: "componentWillUnmount" },
    ". This page explains how to manage state, receive changes, and cancel actions.",
  ],
  sections: [
    {
      heading: "Controlled & uncontrolled",
      blocks: [
        {
          p: [
            "Components that support both controlled and uncontrolled modes, such as ",
            { code: "Input" },
            ", ",
            { code: "Select" },
            ", ",
            { code: "Combobox" },
            ", ",
            { code: "Switch" },
            ", can store state in the parent or in the component itself:",
          ],
        },
        {
          ul: [
            [
              { strong: "Controlled: " },
              "the parent stores state and passes the current value through ",
              { code: "value" },
              ", ",
              { code: "open" },
              ", or ",
              { code: "checked" },
              ", plus the matching ",
              { code: "on…Change" },
              " callback. Update the parent’s state with the new value to update the UI.",
            ],
            [
              { strong: "Uncontrolled: " },
              "use ",
              { code: "defaultValue" },
              ", ",
              { code: "defaultOpen" },
              ", or ",
              { code: "defaultChecked" },
              " to set the initial value, then let the component update its own state. Check its API for available change callbacks.",
            ],
          ],
        },
        {
          p: [
            "Use controlled mode to synchronize other controls or update state externally. Use uncontrolled mode when you only need an initial value. Do not pass both ",
            { code: "value" },
            " and ",
            { code: "defaultValue" },
            " for the same state. Check each component’s API for supported props.",
          ],
        },
      ],
    },
    {
      heading: "Callbacks and cancellation",
      blocks: [
        {
          ul: [
            [
              { code: "on…Change" },
              " reports a state change request. In controlled mode, the parent decides whether to update state.",
            ],
            [
              "Callbacks such as ",
              { code: "onSelect" },
              ", ",
              { code: "onConfirm" },
              ", and ",
              { code: "onCopy" },
              " handle selection, confirmation, and copying. Their timing and arguments are listed in each component’s API.",
            ],
            [
              { strong: "Cancel an action: " },
              "some components call your click callback before acting. Calling ",
              { code: "event.preventDefault()" },
              " cancels it. Currently ",
              { code: "CopyButton" },
              " and ",
              { code: "TextWithCopyButton" },
              " support this: cancellation skips copying and feedback. Check other components’ APIs for their cancellation behavior.",
            ],
            [
              "Each component’s API table lists its props and callback signatures. Props added by this library, such as ",
              { code: "Checkbox.defaultChecked" },
              ", have an “Extension” badge.",
            ],
          ],
        },
      ],
    },
    {
      heading: "Component hooks and events",
      blocks: [
        {
          p: [
            "See the relevant component page for its hooks and events, such as ",
            { link: ["Radio useRadio", "/components/radio"] },
            ", ",
            { link: ["Toast useToasts", "/components/toast"] },
            ", and Video’s native playback events.",
          ],
        },
      ],
    },
    {
      heading: "Draft persistence",
      blocks: [
        {
          p: [
            "useDraft(options) keeps a form draft in one namespaced, versioned storage key (",
            { code: "unitary-draft/v<version>/<key>" },
            "). It writes only while the current value differs from the baseline and deletes the record once the value returns to it, so an untouched form leaves nothing behind.",
          ],
        },
        {
          ul: [
            [
              "Without a ",
              { code: "key" },
              " the hook never touches storage; ",
              { code: "storage" },
              " set to ",
              { code: "null" },
              " or unavailable (server rendering, private mode) degrades to plain state.",
            ],
            [
              "Server rendering returns ",
              { code: "initial" },
              ". ",
              { code: "isHydrated" },
              " becomes true after the client restores the draft. When the key or version changes, the hook reads the new location before writing so the previous draft cannot overwrite it.",
            ],
            [
              { code: "reset()" },
              " returns to the baseline and removes stale versions of its own namespace without touching other namespaces or unrelated keys.",
            ],
            [
              "Corrupt JSON, stale versions, quota failures and disabled storage only affect persistence and never throw at the caller; ",
              { code: "serialize" },
              " / ",
              { code: "deserialize" },
              " can replace the wire format.",
            ],
          ],
        },
      ],
    },
    {
      heading: "Task data adapters",
      blocks: [
        {
          p: [
            "usePolling and useEventStream only decide how data arrives: the first polls on an interval, the second subscribes to an event stream. Neither caches, shares state or offers a general async store — each instance owns one subscription.",
          ],
        },
        {
          ul: [
            [
              "Failures share ",
              { code: "nextBackoffDelay(attempt, options)" },
              " exponential backoff (1s start, 2x growth, 30s cap), so both adapters take the same options.",
            ],
            [
              { code: "usePolling" },
              " waits for each request to finish before starting another. With immediate: false, you can still call refresh() to request data right away. Polling stops when ",
              { code: "isDone(value)" },
              " reports a terminal value.",
            ],
            [
              "Unmount, ",
              { code: "stop()" },
              ", ",
              { code: "close()" },
              " and option changes all clear timers and abort or close the current connection, leaving no subscription behind.",
            ],
            [
              { code: "useEventStream" },
              " sets isConnected to true when the connection opens. After an ",
              { code: "error" },
              ", it closes the old connection and retries with backoff. A parse failure calls ",
              { code: "onError" },
              " and leaves the connection open.",
            ],
            [
              "Both accept ",
              { code: "enabled" },
              " to suspend conditionally, and ",
              { code: "fetcher" },
              " must honour the AbortSignal it receives.",
            ],
          ],
        },
      ],
    },
  ],
};

export const STATE_EVENTS_CONTENT: Record<DocsLanguage, DocPageContent> = { "zh-CN": zh, "en-US": en };

export function StateAndEventsPage({ language }: { language: DocsLanguage }) {
  return <DocArticle content={STATE_EVENTS_CONTENT[language]} />;
}
