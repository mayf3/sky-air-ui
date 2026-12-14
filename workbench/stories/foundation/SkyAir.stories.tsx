import type { Meta } from "@storybook/react-vite";
import { useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { Button, Dialog, SegmentedControl, SelectField, StatusBadge, Switch, Tabs, TextField } from "@mayf3/ui-react";
import "../../../src/v3/foundation.css";
import "@mayf3/ui-react/sky-air.css";
import "@mayf3/ui-react/controls-3.4.css";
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

type DemoProps = { tools?: ReactNode };

function DemoHeader({ controls, tools }: DemoProps & { controls?: boolean }) {
  return (
    <header className="sky-demo-header">
      <svg className="sky-demo-icon" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round">
        {controls ? (
          <path d="M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z" />
        ) : (
          <><rect x="2" y="5" width="20" height="14" rx="3" /><path d="m3 7 9 7 9-7" /></>
        )}
      </svg>
      <h1>{controls ? "React 组件" : "课程邀请函"}</h1>
      <span className="sky-demo-tools">{tools}</span>
    </header>
  );
}

function WorkspaceDemo({ tools }: DemoProps) {
  const [draft, setDraft] = useState(initial);
  const [open, setOpen] = useState(false);
  const track = tracks.find(item => item.id === draft.track)!.label;
  const title = draft.title.trim();
  const invitation = [title, "Learn · " + track, draft.showPrompt && prompt].filter(Boolean).join("\n\n");

  const fields = (
    <div className="sky-demo-fields">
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
      <div className="sky-demo-actions">
        <Button isDisabled={!title} onPress={() => setOpen(true)}>
          <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 15V2m-4 4 4-4 4 4M7 10H4v11h16V10h-3"/>
          </svg>
          导出邀请文字
        </Button>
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
      <DemoHeader tools={tools} />
      <div className="sky-demo-layout">
        <section className="sky-demo-inspector" aria-label="邀请函设置">
          <Tabs aria-label="邀请函工具" items={[
            { id: "edit", label: "编辑内容", content: fields },
            { id: "guide", label: "接入说明", content: guide },
          ]} />
        </section>
        <div className="sky-demo-canvas">
          <div className="sky-demo-legend"><span>邀请函预览</span><StatusBadge intent="info">本地预览</StatusBadge></div>
          <article aria-label="邀请函预览" className="sky-demo-preview">
            <div className="sky-demo-sea" />
            <div className="sky-demo-copy">
              <div className="sky-demo-track"><strong>Learn</strong><span>{track}</span></div>
              <h2>{title || "请填写课程标题"}</h2>
              {draft.showPrompt && <p>{prompt}</p>}
            </div>
          </article>
        </div>
      </div>
      <Dialog
        isOpen={open} onOpenChange={setOpen} title="导出邀请文字"
        description="下载纯文本文件，内容仅保存在本机。"
        footer={<>
          <Button intent="quiet" autoFocus onPress={() => setOpen(false)}>取消</Button>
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

function Sample({ title, name, children }: { title: string; name: string; children: ReactNode }) {
  return (
    <section className="sky-example">
      <h2>{title}<span>{name}</span></h2>
      <div>{children}</div>
    </section>
  );
}

function ActionIcon({ name }: { name: "preview" | "reset" | "clear" }) {
  const paths = {
    preview: "M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12ZM15 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0Z",
    reset: "M4 4v6h6M4 10a8.5 8.5 0 1 1 .5 6",
    clear: "M4 6h16M9 6V3h6v3M6 6l1 15h10l1-15M10 10v7m4-7v7",
  };
  return (
    <svg width="16" height="16" aria-hidden="true" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d={paths[name]} />
    </svg>
  );
}

const controlsInitial = { ...initial, duration: "45" };

/** Each example uses the public API and the same in-memory draft. */
function ControlsDemo({ tools, showComposition }: DemoProps & { showComposition?: boolean }) {
  const [draft, setDraft] = useState(controlsInitial);
  const [dialog, setDialog] = useState<"preview" | "clear" | null>(null);
  const [message, setMessage] = useState("");
  const titleInput = useRef<HTMLInputElement>(null);
  function updateDraft(changes: Partial<typeof controlsInitial>) {
    setDraft({ ...draft, ...changes });
    setMessage("");
  }
  const title = draft.title.trim();
  const track = tracks.find(item => item.id === draft.track)!.label;
  const preview = (
    <div className="sky-draft">
      <strong>{title || "请填写课程标题"}</strong>
      <span>{track}{showComposition && draft.duration.trim() && ` · ${draft.duration.trim()} 分钟`}</span>
      {draft.showPrompt && <p>{prompt}</p>}
    </div>
  );
  return (
    <main className="sky-demo sky-samples">
      <DemoHeader controls tools={tools} />
      <div className="sky-examples">
        <Sample title="操作按钮" name="Button">
          <div className="sky-example-row">
            <Button onPress={() => setDialog("preview")} isDisabled={!title}>
              {showComposition && <ActionIcon name="preview" />}预览邀请函
            </Button>
            <Button intent="secondary" onPress={() => {
              setDraft(controlsInitial);
              setMessage("已恢复初始内容。");
            }}>{showComposition && <ActionIcon name="reset" />}重置</Button>
            <Button intent="quiet" isDisabled>已禁用</Button>
            <div className="sky-example-row">
              <Button intent="secondary" loading>载入中</Button>
              <Button intent="danger" onPress={() => setDialog("clear")} isDisabled={!title}>
                {showComposition && <ActionIcon name="clear" />}清空标题
              </Button>
            </div>
          </div>
          <p className="sky-example-note" role="status">{message || "调整下方控件，预览会同步变化。"}</p>
        </Sample>
        <Sample title="输入与选择" name="TextField · SelectField">
          <div className={showComposition ? "sky-example-fields sky-example-duration" : "sky-example-fields"}>
            <TextField label="课程标题" inputRef={titleInput} isRequired value={draft.title}
              onChange={value => updateDraft({ title: value })}
              errorMessage={title ? undefined : "标题不能为空，请输入课程名称。"} />
            <SelectField label="所属系列" items={tracks} value={draft.track}
              onChange={id => { if (id) updateDraft({ track: id }); }} />
            {showComposition && (
              <TextField
                label="课程时长" inputMode="numeric" suffix="分钟"
                leadingIcon={
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
                    <circle cx="12" cy="12" r="9" />
                    <path d="M12 7v5l3 2" />
                  </svg>
                }
                value={draft.duration} onChange={duration => updateDraft({ duration })}
              />
            )}
          </div>
        </Sample>
        <Sample title="开关" name="Switch">
          <div className="sky-example-row">
            <Switch isSelected={draft.showPrompt} onChange={checked => updateDraft({ showPrompt: checked })}>附上课前提示</Switch>
            <Switch isDisabled>同步到云端</Switch>
          </div>
        </Sample>
        <Sample title="状态标签" name="StatusBadge">
          <div className="sky-example-row sky-example-badges">
            <StatusBadge intent="success">已完成</StatusBadge>
            <StatusBadge intent="info">执行中</StatusBadge>
            <StatusBadge intent="warning">待确认</StatusBadge>
            <StatusBadge intent="danger">失败</StatusBadge>
            <StatusBadge>待核实</StatusBadge>
          </div>
        </Sample>
        <Sample title="标签页与对话框" name="Tabs · Dialog">
          <Tabs aria-label="邀请预览与操作" items={[
            { id: "preview", label: "邀请内容", content: preview },
            { id: "example", label: "对话框", content: (
              <div className="sky-example-row">
                <Button intent="secondary" onPress={() => setDialog("preview")} isDisabled={!title}>打开对话框</Button>
                <span>{title ? "按 Esc 关闭并返回此处。" : "填写课程标题后可预览。"}</span>
              </div>
            ) },
            { id: "keyboard", label: "键盘操作", content: (
              <p>Tab 移动焦点，方向键切换标签，空格键切换开关。回车键打开菜单或对话框，Esc 退出。</p>
            ) },
          ]} />
        </Sample>
      </div>
      <Dialog
        isOpen={dialog !== null} onOpenChange={open => { if (!open) setDialog(null); }}
        title={dialog === "clear" ? "清空课程标题？" : "邀请函预览"}
        description={dialog === "clear" ? "只会清空本页的课程标题，其他选项会保留。" : "本地预览不会发送任何内容。"}
        footer={dialog === "clear" ? <>
          <Button intent="secondary" autoFocus onPress={() => setDialog(null)}>取消</Button>
          <Button intent="danger" onPress={() => {
            setDraft({ ...draft, title: "" });
            setMessage("标题已清空，请填写新标题或重置。");
            setDialog(null);
            // The trigger becomes disabled. Focus the field once the modal unmounts.
            requestAnimationFrame(() => titleInput.current?.focus());
          }}>清空</Button>
        </> : <Button autoFocus onPress={() => setDialog(null)}>完成</Button>}
      >
        {dialog === "preview" && preview}
      </Dialog>
    </main>
  );
}

function ControlsVersion() {
  const [version, setVersion] = useState("3.4");
  // Switch the portal host without remounting the controls or changing Storybook's theme.
  useLayoutEffect(() => {
    const { dataset } = document.body;
    const previous = dataset.controls;
    if (version === "3.4") dataset.controls = version;
    else delete dataset.controls;
    return () => {
      if (previous === undefined) delete dataset.controls;
      else dataset.controls = previous;
    };
  }, [version]);

  return (
    <SegmentedControl
      aria-label="控件版本"
      items={[{ id: "3.3", label: "3.3" }, { id: "3.4", label: "3.4" }]}
      value={version}
      onChange={setVersion}
    />
  );
}

export const Workspace = { render: () => <WorkspaceDemo /> };
export const Controls = { render: () => <ControlsDemo /> };
export const ControlsPreview = { render: () => <ControlsDemo tools={<ControlsVersion />} showComposition /> };
