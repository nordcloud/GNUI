import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { Tag } from "../tag";
import { TagGroup } from "./TagGroup";

const tags = ["One", "Two", "Three"];

describe("tagGroup", () => {
  it("shows all tags when maxCount equals the tag count", () => {
    render(
      <TagGroup maxCount={3}>
        {tags.map((tag) => (
          <Tag key={tag} text={tag} />
        ))}
      </TagGroup>
    );

    expect(screen.queryByText(/\+\d+/)).not.toBeInTheDocument();
  });

  it("uses zero visible tags for maxCount zero", () => {
    render(
      <TagGroup maxCount={0}>
        {tags.map((tag) => (
          <Tag key={tag} text={tag} />
        ))}
      </TagGroup>
    );

    expect(
      screen.getByRole("button", { name: "Show 3 more tags" })
    ).toBeInTheDocument();
  });

  it("normalizes negative and fractional maxCount values", () => {
    const { rerender } = render(
      <TagGroup maxCount={-1}>
        {tags.map((tag) => (
          <Tag key={tag} text={tag} />
        ))}
      </TagGroup>
    );

    expect(
      screen.getByRole("button", { name: "Show 3 more tags" })
    ).toBeInTheDocument();

    rerender(
      <TagGroup maxCount={1.8}>
        {tags.map((tag) => (
          <Tag key={tag} text={tag} />
        ))}
      </TagGroup>
    );

    expect(
      screen.getByRole("button", { name: "Show 2 more tags" })
    ).toBeInTheDocument();
  });

  it("counts a Fragment as one child", () => {
    render(
      <TagGroup maxCount={1}>
        <>
          <Tag text="One" />
          <Tag text="Two" />
        </>
        <Tag text="Three" />
      </TagGroup>
    );

    expect(
      screen.getByRole("button", { name: "Show 1 more tag" })
    ).toBeInTheDocument();
  });

  it("opens the hidden tags by keyboard and closes on Escape", () => {
    render(
      <TagGroup maxCount={1}>
        {tags.map((tag) => (
          <Tag key={tag} text={tag} />
        ))}
      </TagGroup>
    );

    const trigger = screen.getByRole("button", { name: "Show 2 more tags" });
    expect(trigger).toHaveAttribute("aria-expanded", "false");
    expect(
      screen.queryByRole("region", { name: "2 additional tags" })
    ).not.toBeInTheDocument();

    trigger.focus();
    userEvent.keyboard("{Enter}");

    const list = screen.getByRole("region", { name: "2 additional tags" });
    expect(trigger).toHaveAttribute("aria-expanded", "true");
    expect(trigger).toHaveAttribute("aria-controls", list.id);
    expect(list).toHaveTextContent("Two");
    expect(list).toHaveTextContent("Three");
    expect(list).toHaveStyle({ maxHeight: "15rem", overflowY: "auto" });
    expect(list).toHaveFocus();
    userEvent.keyboard("{Escape}");
    expect(
      screen.queryByRole("region", { name: "2 additional tags" })
    ).not.toBeInTheDocument();
    expect(trigger).toHaveFocus();
    expect(trigger).toHaveAttribute("aria-expanded", "false");
  });

  it("keeps focus on the trigger when the popover opens by pointer", () => {
    render(
      <TagGroup maxCount={1}>
        {tags.map((tag) => (
          <Tag key={tag} text={tag} />
        ))}
      </TagGroup>
    );

    const trigger = screen.getByRole("button", { name: "Show 2 more tags" });
    userEvent.click(trigger);

    expect(
      screen.getByRole("region", { name: "2 additional tags" })
    ).toBeInTheDocument();
    expect(trigger).toHaveFocus();
  });

  it("shows all 20 tags in the scrollable popover", () => {
    const manyTags = Array.from(
      { length: 20 },
      (_, index) => `Tag ${index + 1}`
    );
    manyTags[19] =
      "GlobalInfrastructureSecurityAdministratorWithCrossRegionPermissions";
    render(
      <TagGroup maxCount={3}>
        {manyTags.map((tag) => (
          <Tag key={tag} text={tag} />
        ))}
      </TagGroup>
    );

    userEvent.click(screen.getByRole("button", { name: "Show 17 more tags" }));

    const list = screen.getByRole("region", { name: "17 additional tags" });
    expect(list).toHaveTextContent("Tag 4");
    expect(list).toHaveTextContent(manyTags[19]);
    expect(screen.getByText(manyTags[19])).toHaveStyle({
      whiteSpace: "normal",
      overflowWrap: "anywhere",
    });
  });
});
