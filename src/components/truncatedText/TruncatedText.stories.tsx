import React from "react";
import { Meta, StoryObj } from "@storybook/react-vite";
import { TruncatedText } from "./TruncatedText";

const meta: Meta = {
  title: "Components/TruncatedText",
  component: TruncatedText,
};

export default meta;

export const Basic: StoryObj = {
  render: () => (
    <div style={{ width: "12rem" }}>
      <TruncatedText>Production Database Cluster Primary Node</TruncatedText>
    </div>
  ),
  name: "truncated text",
};

export const WithLink: StoryObj = {
  render: () => (
    <div style={{ width: "12rem" }}>
      <TruncatedText href="#plan" onClick={(event) => event.preventDefault()}>
        Production Database Cluster Primary Node
      </TruncatedText>
    </div>
  ),
  name: "link",
};

export const UnbrokenString: StoryObj = {
  render: () => (
    <div style={{ width: "12rem" }}>
      <TruncatedText>
        https://example.com/aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa
      </TruncatedText>
    </div>
  ),
  name: "unbroken string",
};
