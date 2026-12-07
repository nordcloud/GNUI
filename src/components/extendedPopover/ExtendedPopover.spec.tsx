import { act, fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { vi } from "vitest";
import { Button } from "../button";
import { ExtendedPopover, ExtendedPopoverAction } from "./ExtendedPopover";

const TEST_LABEL = "one";

const getComponent = (
  triggerOn: ExtendedPopoverAction = "hover",
  closeOn: ExtendedPopoverAction = "hover"
) => {
  render(
    <ExtendedPopover
      placement="top"
      position="center"
      triggerOn={triggerOn}
      closeOn={closeOn}
      trigger={<Button type="button">Click Me!</Button>}
      content={
        <ul
          style={{
            backgroundColor: "grey",
            padding: "0.5rem",
            border: "solid 1px black",
          }}
        >
          <li>{TEST_LABEL}</li>
          <li>two</li>
        </ul>
      }
    />
  );
};

const isPopoverShown = (
  triggerOn: ExtendedPopoverAction = "hover",
  closeOn: ExtendedPopoverAction = "hover"
) => {
  getComponent(triggerOn, closeOn);
  expect(screen.queryByText(TEST_LABEL)).not.toBeInTheDocument();
  const button = screen.getByRole("button");
  if (triggerOn === "hover") {
    userEvent.hover(button);
  } else {
    userEvent.click(button);
  }
  expect(screen.getByText(TEST_LABEL)).toBeInTheDocument();

  return { button };
};

test("shows on hover", () => {
  isPopoverShown();
  expect(screen.getByText(TEST_LABEL)).toBeInTheDocument();
});

test("shows on click", () => {
  isPopoverShown("click");
  expect(screen.getByText(TEST_LABEL)).toBeInTheDocument();
});

test("hides on hover outside", () => {
  const { button } = isPopoverShown();
  userEvent.unhover(button);
  expect(screen.queryByText(TEST_LABEL)).not.toBeInTheDocument();
});

test("hides on click outside", () => {
  isPopoverShown("click", "click");
  userEvent.click(document.body);
  expect(screen.queryByText(TEST_LABEL)).not.toBeInTheDocument();
});

test("hides on Escape", () => {
  const { button } = isPopoverShown("click");
  userEvent.keyboard("{Escape}");
  expect(screen.queryByText(TEST_LABEL)).not.toBeInTheDocument();
  expect(button).toHaveFocus();
});

test("only notifies when a scroll closes an open popover", async () => {
  vi.useFakeTimers();
  try {
    const onOpenChange = vi.fn();
    render(
      <ExtendedPopover
        triggerOn="click"
        trigger={<Button type="button">Click Me!</Button>}
        content={<div>{TEST_LABEL}</div>}
        onOpenChange={onOpenChange}
      />
    );

    fireEvent.scroll(window);
    await act(async () => {
      await vi.advanceTimersByTimeAsync(100);
    });
    expect(onOpenChange).not.toHaveBeenCalled();

    userEvent.click(screen.getByRole("button", { name: "Click Me!" }));
    expect(onOpenChange).toHaveBeenCalledTimes(1);
    expect(onOpenChange).toHaveBeenLastCalledWith(true);

    fireEvent.scroll(window);
    await act(async () => {
      await vi.advanceTimersByTimeAsync(100);
    });
    expect(onOpenChange).toHaveBeenCalledTimes(2);
    expect(onOpenChange).toHaveBeenLastCalledWith(false);
  } finally {
    vi.useRealTimers();
  }
});
