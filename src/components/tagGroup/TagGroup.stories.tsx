import React from "react";
import { Meta, StoryObj } from "@storybook/react-vite";
import { Tag } from "../tag";
import { TagGroup } from "./TagGroup";

const meta: Meta = {
  title: "Components/TagGroup",
  component: TagGroup,
};

export default meta;

const roles = [
  "Administrator",
  "BillingManager",
  "SecurityAuditor",
  "DevOpsEngineer",
  "ComplianceOfficer",
  "ReadOnlyViewer",
];

export const Default: StoryObj = {
  render: () => (
    <TagGroup>
      {roles.map((role) => (
        <Tag key={role} text={role} />
      ))}
    </TagGroup>
  ),
  name: "default",
};

export const AllTagsVisible: StoryObj = {
  render: () => (
    <TagGroup maxCount={10}>
      {roles.map((role) => (
        <Tag key={role} text={role} color="success" />
      ))}
    </TagGroup>
  ),
  name: "all tags visible",
};
