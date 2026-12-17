import { useState } from "react";
import { Badge, Button, StepPoint, Tabs, useI18n } from "@hustradio/unitary-ui";

export function WorkflowExample() {
  const zh = useI18n().locale === "zh-CN";
  const [tab, setTab] = useState("pending");
  const [approved, setApproved] = useState(false);
  const requests = [
    { id: "REQ-0081", title: "ThinkPad X1 Carbon", status: approved ? "approved" : "pending" },
    { id: "REQ-0080", title: "SIGLENT SDS1104X-E", status: "approved" },
    { id: "REQ-0079", title: "Motorola DP4801e", status: "rejected" },
    { id: "REQ-0078", title: "KC901S+", status: "approved" },
  ] as const;
  const statuses = {
    pending: { title: zh ? "待审批" : "Pending", variant: "amber" },
    approved: { title: zh ? "已通过" : "Approved", variant: "green" },
    rejected: { title: zh ? "已驳回" : "Rejected", variant: "red" },
  } as const;

  function setApproval(value: boolean) {
    setApproved(value);
    setTab(value ? "approved" : "pending");
  }

  return (
    <div className="grid gap-6 xl:grid-cols-2">
      <div className="material-base p-4">
        <h3 className="text-label-16">REQ-0081 · ThinkPad X1 Carbon</h3>
        <ol className="my-3">
          <StepPoint status="done">{zh ? "提交申请" : "Submit request"}</StepPoint>
          <StepPoint status={approved ? "done" : "active"}>
            {zh ? "部门审批" : "Department approval"}
          </StepPoint>
          <StepPoint status={approved ? "done" : "idle"}>
            {zh ? "管理员确认" : "Admin confirmation"}
          </StepPoint>
          <StepPoint status={approved ? "done" : "idle"}>
            {zh ? "完成出借" : "Issue equipment"}
          </StepPoint>
        </ol>
        <div className="flex flex-wrap gap-2">
          <Button
            typeName="button"
            size="small"
            disabled={approved}
            onClick={() => setApproval(true)}
          >
            {zh ? "模拟全部通过" : "Simulate approval"}
          </Button>
          <Button typeName="button" size="small" type="tertiary" onClick={() => setApproval(false)}>
            {zh ? "重置流程" : "Reset workflow"}
          </Button>
        </div>
      </div>
      <div className="min-w-0 space-y-2">
        <Tabs
          tabs={Object.entries(statuses).map(([value, { title }]) => ({
            value,
            title: `${title} (${requests.filter((req) => req.status === value).length})`,
          }))}
          selected={tab}
          setSelected={setTab}
          ariaLabel={zh ? "审批状态" : "Approval status"}
        />
        <ul className="divide-y divide-border">
          {requests
            .filter((req) => req.status === tab)
            .map((req) => (
              <li key={req.id} className="flex flex-wrap items-center justify-between gap-2 py-3">
                <div>
                  <p className="text-label-14">{req.title}</p>
                  <p className="text-copy-13 text-muted-foreground">{req.id}</p>
                </div>
                <Badge variant={statuses[req.status].variant}>{statuses[req.status].title}</Badge>
              </li>
            ))}
        </ul>
        {!requests.some((req) => req.status === tab) && (
          <p>{zh ? "没有待审批的申请" : "No pending requests"}</p>
        )}
      </div>
    </div>
  );
}
