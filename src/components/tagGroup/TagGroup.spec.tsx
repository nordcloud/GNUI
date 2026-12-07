import { render, screen } from "@testing-library/react";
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

    expect(screen.getByLabelText("3 more tags")).toBeInTheDocument();
  });

  it("normalizes negative and fractional maxCount values", () => {
    const { rerender } = render(
      <TagGroup maxCount={-1}>
        {tags.map((tag) => (
          <Tag key={tag} text={tag} />
        ))}
      </TagGroup>
    );

    expect(screen.getByLabelText("3 more tags")).toBeInTheDocument();

    rerender(
      <TagGroup maxCount={1.8}>
        {tags.map((tag) => (
          <Tag key={tag} text={tag} />
        ))}
      </TagGroup>
    );

    expect(screen.getByLabelText("2 more tags")).toBeInTheDocument();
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

    expect(screen.getByLabelText("1 more tag")).toBeInTheDocument();
  });
});
