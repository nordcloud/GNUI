import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it, vi } from "vitest";
import { TruncatedText } from "./TruncatedText";

afterEach(() => {
  vi.restoreAllMocks();
});

function mockDimensions(scrollWidth: number, clientWidth: number) {
  vi.spyOn(HTMLElement.prototype, "scrollWidth", "get").mockReturnValue(
    scrollWidth
  );
  vi.spyOn(HTMLElement.prototype, "clientWidth", "get").mockReturnValue(
    clientWidth
  );
}

describe("truncatedText", () => {
  it("shows a tooltip only when the text is truncated", async () => {
    mockDimensions(200, 100);
    render(<TruncatedText>Production Database Cluster</TruncatedText>);

    await waitFor(() =>
      expect(screen.queryByRole("tooltip")).not.toBeInTheDocument()
    );
    userEvent.hover(screen.getByText("Production Database Cluster"));

    await expect(screen.findByRole("tooltip")).resolves.toHaveTextContent(
      "Production Database Cluster"
    );
  });

  it("does not show a tooltip when the text fits", async () => {
    mockDimensions(100, 100);
    render(<TruncatedText>Short text</TruncatedText>);

    await waitFor(() =>
      expect(screen.queryByRole("tooltip")).not.toBeInTheDocument()
    );
    userEvent.hover(screen.getByText("Short text"));

    expect(screen.queryByRole("tooltip")).not.toBeInTheDocument();
  });

  it("adds a tab stop for truncated non-link text", async () => {
    mockDimensions(200, 100);
    render(<TruncatedText>Production Database Cluster</TruncatedText>);

    await waitFor(() =>
      expect(screen.getByText("Production Database Cluster")).toHaveAttribute(
        "tabindex",
        "0"
      )
    );
  });
});
