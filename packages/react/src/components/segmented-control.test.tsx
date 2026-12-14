import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { SegmentedControl } from "./segmented-control";

const items = [
  { id: "sm", label: "小号" },
  { id: "md", label: "中号", isDisabled: true },
  { id: "lg", label: "大号" },
];

const radio = (name: string) => screen.getByRole("radio", { name });

describe("SegmentedControl", () => {
  it("names a horizontal radio group and selects the first enabled option", () => {
    render(<SegmentedControl aria-label="字号" items={items.slice(1)} />);
    expect(screen.getByRole("radiogroup", { name: "字号" })).toHaveAttribute("data-orientation", "horizontal");
    expect(radio("中号")).toBeDisabled();
    expect(radio("大号")).toBeChecked();
    expect(screen.queryByRole("tablist")).toBeNull();
  });

  it("supports an external label and submits only the current setting", async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    render(
      <form aria-label="外观">
        <p id="size-label">字号</p>
        <SegmentedControl aria-labelledby="size-label" name="size" items={items} defaultValue="lg" onChange={onChange} />
      </form>,
    );
    expect(screen.getByRole("radiogroup", { name: "字号" })).toBeVisible();
    expect(radio("大号")).toBeChecked();
    await user.click(radio("中号"));
    expect(onChange).not.toHaveBeenCalled();
    await user.click(radio("小号"));
    await user.click(radio("小号"));
    expect(onChange).toHaveBeenCalledExactlyOnceWith("sm");
    expect(radio("小号")).toBeChecked();
    expect(radio("大号")).not.toBeChecked();
    expect(screen.getByRole("form")).toHaveFormValues({ size: "sm" });
  });

  it("uses one tab stop and arrow navigation skips disabled segments", async () => {
    const user = userEvent.setup();
    render(<><SegmentedControl aria-label="字号" items={items} /><button>下一步</button></>);
    await user.tab();
    expect(radio("小号")).toHaveFocus();
    await user.keyboard("{ArrowRight}");
    expect(radio("大号")).toHaveFocus();
    expect(radio("大号")).toBeChecked();
    expect(radio("大号").closest("label")).toHaveAttribute("data-selected");
    await user.tab();
    expect(screen.getByRole("button")).toHaveFocus();
  });

  it("respects a controlled value until its owner updates it", async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    const props = { "aria-label": "字号", items, onChange };
    const { rerender } = render(<SegmentedControl {...props} value="sm" />);
    await user.click(radio("大号"));
    expect(onChange).toHaveBeenCalledWith("lg");
    expect(radio("小号")).toBeChecked();
    rerender(<SegmentedControl {...props} value="lg" />);
    expect(radio("大号")).toBeChecked();
    expect(radio("小号")).not.toBeChecked();
  });

  it("disables the whole group without losing the selection", async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    render(<SegmentedControl aria-label="字号" items={items} value="lg" isDisabled onChange={onChange} />);
    for (const option of screen.getAllByRole("radio")) expect(option).toBeDisabled();
    await user.click(radio("小号"));
    expect(radio("大号")).toBeChecked();
    expect(onChange).not.toHaveBeenCalled();
  });
});
