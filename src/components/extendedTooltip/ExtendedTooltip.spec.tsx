import {
  act,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Button } from "../button";
import { ExtendedTooltip, ExtendedTooltipProps } from "./ExtendedTooltip";

const caption =
  "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vestibulum sollicitudin.";

const getComponent = () =>
  render(
    <ExtendedTooltip caption={caption} position="start">
      <Button>Hover Me!</Button>
    </ExtendedTooltip>
  );

const getFocusComponent = (
  props: Partial<ExtendedTooltipProps> = {},
  inner: React.ReactNode = <button type="button">Trigger</button>
) =>
  render(
    <>
      <ExtendedTooltip caption={caption} {...props}>
        {inner}
      </ExtendedTooltip>
      <button type="button">Other</button>
    </>
  );

const advance = (ms: number) =>
  act(() => {
    vi.advanceTimersByTime(ms);
  });

const waitForClosed = () =>
  waitFor(() => expect(screen.queryByRole("tooltip")).not.toBeInTheDocument());

const settle = () =>
  act(async () => {
    await new Promise((resolve) => {
      setTimeout(resolve, 50);
    });
  });

const mockFocusVisible = (value: boolean) => {
  const originalMatches = Element.prototype.matches;
  vi.spyOn(Element.prototype, "matches").mockImplementation(function (
    this: Element,
    selector: string
  ) {
    if (selector === ":focus-visible") {
      return value;
    }
    return originalMatches.call(this, selector);
  });
};

afterEach(() => {
  vi.useRealTimers();
  vi.restoreAllMocks();
});

describe("hover", () => {
  it("shows on hover and hides when the pointer leaves", async () => {
    getComponent();
    expect(screen.queryByText(caption)).not.toBeInTheDocument();
    const button = screen.getByRole("button");
    userEvent.hover(button);
    await expect(screen.findByRole("tooltip")).resolves.toHaveTextContent(
      caption
    );
    userEvent.unhover(button);
    await waitForClosed();
  });

  it("hides on scroll", async () => {
    getComponent();
    userEvent.hover(screen.getByRole("button"));
    await expect(screen.findByRole("tooltip")).resolves.toBeInTheDocument();
    fireEvent.scroll(window);
    await waitForClosed();
    expect(screen.queryByRole("tooltip")).not.toBeInTheDocument();
  });
});

describe("keyboard focus", () => {
  it("opens on keyboard focus and closes on blur", async () => {
    getFocusComponent();
    expect(screen.queryByRole("tooltip")).not.toBeInTheDocument();
    userEvent.tab();
    expect(screen.getByText("Trigger")).toHaveFocus();
    await expect(screen.findByRole("tooltip")).resolves.toHaveTextContent(
      caption
    );
    userEvent.tab();
    expect(screen.getByText("Other")).toHaveFocus();
    await waitForClosed();
  });

  it("stays open when focus moves between children of the wrapper", async () => {
    getFocusComponent(
      {},
      <>
        <button type="button">First</button>
        <button type="button">Second</button>
      </>
    );
    userEvent.tab();
    await screen.findByRole("tooltip");
    userEvent.tab();
    expect(screen.getByText("Second")).toHaveFocus();
    await settle();
    expect(screen.getByRole("tooltip")).toBeInTheDocument();
  });

  it("closes on Escape and keeps focus on the trigger", async () => {
    getFocusComponent();
    userEvent.tab();
    await screen.findByRole("tooltip");
    userEvent.keyboard("{Escape}");
    await waitForClosed();
    expect(screen.getByText("Trigger")).toHaveFocus();
  });

  it("does not open through focus on mouse click", async () => {
    getFocusComponent();
    const trigger = screen.getByText("Trigger");
    userEvent.click(trigger, undefined, { skipHover: true });
    expect(trigger).toHaveFocus();
    await settle();
    expect(screen.queryByRole("tooltip")).not.toBeInTheDocument();
  });
});

describe("timeouts", () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  it("showTimeout delays opening on focus", () => {
    getFocusComponent({ showTimeout: 300 });
    userEvent.tab();
    advance(299);
    expect(screen.queryByRole("tooltip")).not.toBeInTheDocument();
    advance(1);
    expect(screen.getByRole("tooltip")).toBeInTheDocument();
  });

  it("hideTimeout delays closing on blur", () => {
    getFocusComponent({ hideTimeout: 200 });
    userEvent.tab();
    advance(0);
    expect(screen.getByRole("tooltip")).toBeInTheDocument();
    userEvent.tab();
    advance(199);
    expect(screen.getByRole("tooltip")).toBeInTheDocument();
    advance(1);
    expect(screen.queryByRole("tooltip")).not.toBeInTheDocument();
  });
});

describe(":focus-visible support", () => {
  it("opens when the focused element matches :focus-visible", async () => {
    mockFocusVisible(true);
    getFocusComponent();
    act(() => screen.getByText("Trigger").focus());
    await expect(screen.findByRole("tooltip")).resolves.toBeInTheDocument();
  });

  it("does not open when the focused element does not match :focus-visible", async () => {
    mockFocusVisible(false);
    getFocusComponent();
    act(() => screen.getByText("Trigger").focus());
    await settle();
    expect(screen.queryByRole("tooltip")).not.toBeInTheDocument();
  });
});
