import { useState } from "react";
import { Button, Input, Select, SelectItem, Toggle, useI18n } from "@hustradio/unitary-ui";

const defaults = {
  email: true,
  push: false,
  weekly: true,
  language: "zh",
  organization: "HUST Radio",
};

export function SettingsExample() {
  const zh = useI18n().locale === "zh-CN";
  const [settings, setSettings] = useState(defaults);
  const [saved, setSaved] = useState(false);
  const notifications = [
    {
      key: "email",
      title: zh ? "邮件通知" : "Email notifications",
      description: zh ? "通过邮件接收审批结果" : "Receive approval decisions by email",
    },
    {
      key: "push",
      title: zh ? "桌面推送" : "Desktop notifications",
      description: zh ? "有新待办时提醒我" : "Notify me about new tasks",
    },
    {
      key: "weekly",
      title: zh ? "每周摘要" : "Weekly digest",
      description: zh ? "每周一接收资产周报" : "Receive an asset report every Monday",
    },
  ] as const;
  function update(values: Partial<typeof defaults>) {
    setSettings((previous) => ({ ...previous, ...values }));
    setSaved(false);
  }

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <div className="divide-y divide-border">
        {notifications.map(({ key, title, description }) => (
          <div key={key} className="flex items-center justify-between gap-4 py-3">
            <div>
              <p className="text-label-14">{title}</p>
              <p className="text-copy-13 text-muted-foreground">{description}</p>
            </div>
            <Toggle
              checked={settings[key]}
              onChange={() => update({ [key]: !settings[key] })}
              aria-label={title}
            />
          </div>
        ))}
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <Select
          label={zh ? "界面语言" : "Interface language"}
          value={settings.language}
          onValueChange={(language) => update({ language })}
        >
          <SelectItem value="zh">简体中文</SelectItem>
          <SelectItem value="en">English</SelectItem>
          <SelectItem value="ja">日本語</SelectItem>
        </Select>
        <Input
          label={zh ? "组织名称" : "Organization name"}
          value={settings.organization}
          onChange={(event) => update({ organization: event.target.value })}
        />
      </div>
      <div className="flex flex-wrap gap-3">
        <Button typeName="button" onClick={() => setSaved(true)}>
          {saved ? (zh ? "已保存" : "Saved") : zh ? "保存更改" : "Save changes"}
        </Button>
        <Button typeName="button" type="tertiary" onClick={() => update(defaults)}>
          {zh ? "恢复默认设置" : "Restore defaults"}
        </Button>
      </div>
    </div>
  );
}
