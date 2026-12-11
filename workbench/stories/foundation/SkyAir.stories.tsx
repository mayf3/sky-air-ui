import type { Meta } from "@storybook/react-vite";
import { useState } from "react";
import { Button, Dialog, SelectField, StatusBadge, Switch, Tabs, TextField } from "@mayf3/ui-react";
import "../../../src/v3/foundation.css";
import "@mayf3/ui-react/sky-air.css";
import "./sky-air-demo.css";

export default {
  title: "Foundation/Sky Air",
  parameters: { foundation: "sky-air", layout: "fullscreen" },
} satisfies Meta;

const tracks = [
  { id: "reading", label: "论文精读" },
  { id: "method", label: "研究方法" },
  { id: "writing", label: "学术写作" },
];
const initial = { title: "从一个好问题开始", track: "method", showPrompt: true };
const prompt = "带上一个研究问题，我们一起拆解它。";

function WorkspaceDemo() {
  const [draft, setDraft] = useState(initial);
  const [open, setOpen] = useState(false);
  const track = tracks.find(item => item.id === draft.track)!.label;
  const title = draft.title.trim();
  const invitation = [title, "Learn · " + track, draft.showPrompt && prompt].filter(Boolean).join("\n\n");

  const fields = (
    <div className="mf3-stack-lg">
      <TextField
        label="课程标题" value={draft.title} isRequired
        onChange={value => setDraft({ ...draft, title: value })}
        errorMessage={title ? undefined : "请填写课程标题后再导出。"}
      />
      <SelectField
        label="所属系列" items={tracks} value={draft.track}
        onChange={id => { if (id) setDraft({ ...draft, track: id }); }}
      />
      <Switch
        isSelected={draft.showPrompt}
        onChange={checked => setDraft({ ...draft, showPrompt: checked })}
      >附上课前提示</Switch>
      <div className="mf3-row-flex">
        <Button isDisabled={!title} onPress={() => setOpen(true)}>导出邀请文字</Button>
        <Button intent="quiet" onPress={() => setDraft(initial)}>重置</Button>
      </div>
    </div>
  );
  const guide = (
    <div className="mf3-stack">
      <p>在应用入口依次加载这三个文件。第一项指向项目内的 V3 副本。</p>
      <pre className="mf3-pre">{`./v3/foundation.css
@mayf3/ui-react/styles.css
@mayf3/ui-react/sky-air.css`}</pre>
      <p>在 <code>body</code> 上设置 <code>class="mf3"</code>，让下拉框和弹窗也继承同一主题。使用 <code>data-theme="dark"</code> 查看深色外观。</p>
    </div>
  );

  return (
    <main className="sky-demo">
      <header className="sky-demo-header">
        <h1 className="mf3-h1">课程邀请函</h1>
        <StatusBadge intent="info">本地预览</StatusBadge>
      </header>
      <div className="sky-demo-layout">
        <Tabs aria-label="邀请函工具" items={[
          { id: "edit", label: "编辑内容", content: fields },
          { id: "guide", label: "接入说明", content: guide },
        ]} />
        <article aria-label="邀请函预览" className="sky-demo-preview">
          <div className="sky-demo-sea" />
          <div className="sky-demo-copy">
            <div className="mf3-between"><strong>Learn</strong><span>{track}</span></div>
            <h2>{title || "请填写课程标题"}</h2>
            {draft.showPrompt && <p>{prompt}</p>}
          </div>
        </article>
      </div>
      <Dialog
        isOpen={open} onOpenChange={setOpen} title="导出邀请文字"
        description="下载纯文本文件，内容仅保存在本机。"
        footer={<>
          <Button intent="quiet" onPress={() => setOpen(false)}>取消</Button>
          <Button onPress={() => {
            const link = document.createElement("a");
            link.href = "data:text/plain;charset=utf-8," + encodeURIComponent(invitation);
            link.download = "课程邀请函.txt";
            link.click();
            setOpen(false);
          }}>下载文本</Button>
        </>}
      >
        <p className="sky-demo-text">{invitation}</p>
      </Dialog>
    </main>
  );
}

export const Workspace = { render: () => <WorkspaceDemo /> };
