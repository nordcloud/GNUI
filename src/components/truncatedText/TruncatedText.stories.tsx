import React from "react";
import { Meta, StoryObj } from "@storybook/react-vite";
import styled from "styled-components";
import theme from "../../theme";
import { MiddleTruncate } from "./MiddleTruncate";
import { TruncatedText } from "./TruncatedText";

const meta: Meta = {
  title: "Components/TruncatedText",
  component: TruncatedText,
};

export default meta;

const ResizableBox = styled.div<{ $width?: string }>`
  width: ${({ $width }) => $width || "280px"};
  border: 1px dashed ${theme.color.border.border02};
  background-color: ${theme.color.background.ui01};
  padding: ${theme.spacing.spacing03};
`;

const Stack = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${theme.spacing.spacing03};
`;

const arn =
  "arn:aws:iam::123456789012:role/service-role/NordcloudExecutionRole";

export const Basic: StoryObj = {
  render: () => (
    <Stack>
      <ResizableBox $width="260px">
        <TruncatedText>
          Production Database Cluster Primary Node 01 (eu-west-1)
        </TruncatedText>
      </ResizableBox>
      <ResizableBox $width="260px">
        <TruncatedText>Short Name</TruncatedText>
      </ResizableBox>
    </Stack>
  ),
  name: "truncated text",
};

export const WithLink: StoryObj = {
  render: () => (
    <ResizableBox $width="260px">
      <TruncatedText href="#plan" onClick={(event) => event.preventDefault()}>
        Production Database Cluster Primary Node 01 (eu-west-1)
      </TruncatedText>
    </ResizableBox>
  ),
  name: "link",
};

export const MiddleTruncation: StoryObj = {
  render: () => (
    <ResizableBox $width="320px">
      <MiddleTruncate prefixLength={16} suffixLength={15}>
        {arn}
      </MiddleTruncate>
    </ResizableBox>
  ),
  name: "middle truncate",
};

export const MiddleTruncationNarrow: StoryObj = {
  render: () => (
    <ResizableBox $width="200px">
      <MiddleTruncate prefixLength={16} suffixLength={15}>
        {arn}
      </MiddleTruncate>
    </ResizableBox>
  ),
  name: "middle truncate in a narrow container",
};
