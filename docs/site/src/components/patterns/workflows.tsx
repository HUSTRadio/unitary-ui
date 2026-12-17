import type { DocsLanguage } from "../../i18n/language";
import { DemoShowCode } from "../demo-show-code";
import {
  DocsPageLead,
  DocsPageTitle,
  DocsParagraph,
  DocsSection,
  DocsSectionTitle,
} from "../docs-typography";
import { FormExample } from "./form";
import formSource from "./form.tsx?example-source";
import { DataTableExample } from "./data-table";
import tableSource from "./data-table.tsx?example-source";
import { WorkflowExample } from "./workflow";
import workflowSource from "./workflow.tsx?example-source";
import { SettingsExample } from "./settings";
import settingsSource from "./settings.tsx?example-source";

const patterns = [
  {
    id: "form",
    labelZh: "成员表单",
    labelEn: "Member form",
    hintZh: "勾选同意条款后，试着提交空表单，再按提示填写姓名和邮箱。",
    hintEn:
      "Accept the terms and submit the empty form. Follow the prompts to enter a name and email.",
    Example: FormExample,
    source: formSource,
  },
  {
    id: "table",
    labelZh: "资产表格",
    labelEn: "Asset table",
    hintZh:
      "选中 ThinkPad，再搜索 SIGLENT。全选只影响当前可见的行，清空搜索后仍能看到已选的 ThinkPad。",
    hintEn:
      "Select the ThinkPad and search for SIGLENT. Select all affects only visible rows. Clear the search to see the ThinkPad still selected.",
    Example: DataTableExample,
    source: tableSource,
  },
  {
    id: "workflow",
    labelZh: "借用审批",
    labelEn: "Loan approvals",
    hintZh: "切换审批状态来筛选申请。模拟审批通过后，查看步骤进度和各状态下的申请数量。",
    hintEn: "Filter requests by status. Simulate approval and check the steps and request counts.",
    Example: WorkflowExample,
    source: workflowSource,
  },
  {
    id: "settings",
    labelZh: "偏好设置",
    labelEn: "Preferences",
    hintZh: "修改通知方式和组织名称，试试保存和恢复默认设置。这里的语言选项只作用于示例。",
    hintEn:
      "Edit notifications and the organization name, then try saving and restoring defaults. The language selection applies only to this example.",
    Example: SettingsExample,
    source: settingsSource,
  },
];

export function WorkflowsPage({ language }: { language: DocsLanguage }) {
  const zh = language === "zh-CN";
  return (
    <>
      <DocsPageTitle>{zh ? "业务流程" : "Workflows"}</DocsPageTitle>
      <DocsPageLead>
        {zh
          ? "在下方试用四种组件组合，展开代码即可复制示例。数据只保留在当前页面，刷新后重置。"
          : "Try the four patterns and expand the code to copy each example. Data stays on this page and resets on reload."}
      </DocsPageLead>
      {patterns.map(({ id, labelZh, labelEn, hintZh, hintEn, Example, source }) => (
        <DocsSection
          key={id}
          data-pattern={id}
          data-readme-label-zh={labelZh}
          data-readme-label-en={labelEn}
        >
          <DocsSectionTitle>{zh ? labelZh : labelEn}</DocsSectionTitle>
          <DocsParagraph>{zh ? hintZh : hintEn}</DocsParagraph>
          <div className="mt-4 rounded-lg border border-gray-alpha-400">
            <div className="p-3 sm:p-6">
              <Example />
            </div>
            <DemoShowCode code={source} />
          </div>
        </DocsSection>
      ))}
    </>
  );
}
