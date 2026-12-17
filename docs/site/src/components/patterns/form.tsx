import { useState } from "react";
import {
  Button,
  Checkbox,
  Input,
  Select,
  SelectItem,
  Textarea,
  Toggle,
  useI18n,
} from "@hustradio/unitary-ui";

export function FormExample() {
  const zh = useI18n().locale === "zh-CN";
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [department, setDepartment] = useState("");
  const [notify, setNotify] = useState(true);
  const [terms, setTerms] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const nameError = name.trim() === "";
  const emailError = !/^\S+@\S+\.\S+$/.test(email);

  return (
    <form
      className="mx-auto max-w-xl space-y-4"
      noValidate
      onSubmit={async (event) => {
        event.preventDefault();
        if (!terms || submitting) return;
        setSubmitted(true);
        if (nameError || emailError) return;
        setSubmitting(true);
        await new Promise((resolve) => setTimeout(resolve, 1200));
        setSubmitting(false);
      }}
      onReset={() => {
        setName("");
        setEmail("");
        setDepartment("");
        setNotify(true);
        setTerms(false);
        setSubmitted(false);
      }}
    >
      <Input
        label={zh ? "姓名（必填）" : "Name (required)"}
        placeholder={zh ? "输入姓名" : "Enter a name"}
        value={name}
        onChange={(e) => setName(e.target.value)}
        error={submitted && nameError ? (zh ? "姓名为必填项。" : "Enter a name.") : undefined}
      />
      <div className="grid gap-4 sm:grid-cols-2">
        <Input
          type="email"
          label={zh ? "邮箱（必填）" : "Email (required)"}
          placeholder="name@example.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          error={
            submitted && emailError ? (zh ? "邮箱格式不正确。" : "Enter a valid email.") : undefined
          }
        />
        <Input type="tel" label={zh ? "电话" : "Phone"} placeholder="+86 138-0000-0000" />
      </div>
      <Select
        label={zh ? "部门" : "Department"}
        value={department}
        onValueChange={setDepartment}
        placeholder={zh ? "选择部门" : "Select a department"}
      >
        <SelectItem value="admin">{zh ? "行政组" : "Administration"}</SelectItem>
        <SelectItem value="tech">{zh ? "技术组" : "Engineering"}</SelectItem>
        <SelectItem value="activity">{zh ? "活动组" : "Events"}</SelectItem>
        <SelectItem value="media">{zh ? "宣传组" : "Media"}</SelectItem>
      </Select>
      <Textarea
        label={zh ? "备注" : "Notes"}
        placeholder={zh ? "补充说明（可选）" : "Additional details (optional)"}
      />
      <div className="flex items-center justify-between gap-2">
        <span>{zh ? "邮件通知" : "Email notifications"}</span>
        <Toggle
          checked={notify}
          onChange={() => setNotify(!notify)}
          aria-label={zh ? "邮件通知" : "Email notifications"}
        />
      </div>
      <Checkbox checked={terms} onChange={() => setTerms(!terms)}>
        {zh ? "我已阅读并同意相关条款。" : "I have read and accept the terms."}
      </Checkbox>
      <div className="flex flex-wrap items-center gap-3">
        <Button typeName="submit" loading={submitting} disabled={!terms}>
          {zh ? "提交成员信息" : "Submit member details"}
        </Button>
        <Button typeName="reset" type="tertiary" disabled={submitting}>
          {zh ? "重置表单" : "Reset form"}
        </Button>
      </div>
    </form>
  );
}
