import React, { useState } from "react";
import { Meta, StoryObj } from "@storybook/react-vite";
import styled from "styled-components";
import { Box } from "../components/box";
import { ExtendedTooltip } from "../components/extendedTooltip";
import Table from "../components/table/Table";
import { Tag } from "../components/tag";
import { TagGroup } from "../components/tagGroup";
import { TruncatedText } from "../components/truncatedText";
import theme from "../theme";

const meta: Meta = {
  title: "Patterns/OverflowTruncation",
};

export default meta;

const ResizableContainer = styled.div<{ $width: number }>`
  width: ${({ $width }) => $width}px;
  border: 1px dashed ${theme.color.border.border02};
  background-color: ${theme.color.background.ui01};
  padding: ${theme.spacing.spacing03};
  margin-top: ${theme.spacing.spacing02};
  transition: width 0.1s ease;
`;

const SliderWrapper = styled.div`
  display: flex;
  align-items: center;
  gap: ${theme.spacing.spacing03};
  margin-bottom: ${theme.spacing.spacing03};
`;

const FixedTable = styled(Table)`
  table-layout: fixed;
`;

const NameWithTag = styled.div`
  display: flex;
  align-items: center;
  gap: ${theme.spacing.spacing02};
  min-width: 0;
`;

const SecondaryLine = styled.div`
  font-size: ${theme.fontSizes.sm};
  color: ${theme.color.text.text02};
`;

const FieldLabel = styled(SecondaryLine)`
  margin-bottom: ${theme.spacing.spacing01};
`;

const resources = [
  {
    name: "prod-db-postgres-primary-node-us-east-1a",
    type: "PostgreSQL database instance",
    region: "us-east-1",
  },
  {
    name: "api-gateway-eu-west-1",
    type: "API Gateway",
    region: "eu-west-1",
  },
  {
    name: "analytics-warehouse-staging-cluster-ap-southeast-1",
    type: "Redshift cluster",
    region: "ap-southeast-1",
  },
];

function TableCellDemo() {
  const [width, setWidth] = useState(400);

  return (
    <Box spacing="spacing04">
      <SliderWrapper>
        <label htmlFor="table-cell-width-slider">
          Container Width ({width}px):
        </label>
        <input
          id="table-cell-width-slider"
          type="range"
          min="280"
          max="520"
          value={width}
          onChange={(e) => setWidth(Number(e.target.value))}
        />
      </SliderWrapper>

      <ResizableContainer $width={width}>
        <FixedTable small>
          <colgroup>
            <col />
            <col style={{ width: "9rem" }} />
          </colgroup>
          <Table.thead>
            <Table.tr>
              <Table.th>Resource Name / Type</Table.th>
              <Table.th>Region</Table.th>
            </Table.tr>
          </Table.thead>
          <Table.tbody>
            {resources.map(({ name, type, region }, index) => (
              <Table.tr key={name}>
                <Table.td>
                  <NameWithTag>
                    <TruncatedText>{name}</TruncatedText>
                    {index === 0 && <Tag text="New" />}
                  </NameWithTag>
                  <SecondaryLine>
                    <TruncatedText>{type}</TruncatedText>
                  </SecondaryLine>
                </Table.td>
                <Table.td>{region}</Table.td>
              </Table.tr>
            ))}
          </Table.tbody>
        </FixedTable>
      </ResizableContainer>
    </Box>
  );
}

export const TableCell: StoryObj = {
  render: () => <TableCellDemo />,
  name: "name in a table cell",
};

type RegionStatus = "accessible" | "inaccessible";

const regions: { name: string; status: RegionStatus }[] = [
  { name: "eu-west-1", status: "accessible" },
  { name: "eu-central-1", status: "accessible" },
  { name: "us-east-1", status: "inaccessible" },
  { name: "us-west-2", status: "accessible" },
  { name: "ap-southeast-1", status: "accessible" },
  { name: "ap-northeast-1", status: "accessible" },
  { name: "sa-east-1", status: "inaccessible" },
  { name: "ca-central-1", status: "accessible" },
];

const regionTagProps = {
  accessible: { color: "success", caption: "Accessible" },
  inaccessible: { color: "danger", caption: "Inaccessible" },
} as const;

function TagCollectionDemo() {
  const [maxCount, setMaxCount] = useState(3);

  return (
    <Box spacing="spacing04">
      <SliderWrapper>
        <label htmlFor="max-count-slider">Max Visible Tags ({maxCount}):</label>
        <input
          id="max-count-slider"
          type="range"
          min="1"
          max={regions.length}
          value={maxCount}
          onChange={(e) => setMaxCount(Number(e.target.value))}
        />
      </SliderWrapper>

      <FieldLabel>Regions</FieldLabel>
      <TagGroup maxCount={maxCount}>
        {regions.map(({ name, status }) => (
          <ExtendedTooltip
            key={name}
            position="start"
            status={regionTagProps[status].color}
            caption={regionTagProps[status].caption}
          >
            <Tag text={name} color={regionTagProps[status].color} />
          </ExtendedTooltip>
        ))}
      </TagGroup>
    </Box>
  );
}

export const TagCollectionOverflow: StoryObj = {
  render: () => <TagCollectionDemo />,
  name: "tag collections",
};

const users = [
  { name: "Alex Morgan", roles: ["Administrator"] },
  { name: "Sam Rivera", roles: ["Operator", "Viewer"] },
  {
    name: "Jordan Lee",
    roles: [
      "Administrator",
      "Operator",
      "Viewer",
      "Billing Manager",
      "Report Reader",
      "Budget Approver",
      "Auditor",
    ],
  },
  {
    name: "Taylor Kim",
    roles: [
      "Project Manager",
      "Release Approver",
      "Account Auditor",
      "Notification Editor",
      "Viewer",
    ],
  },
];

function TagCollectionInTableDemo() {
  const [maxCount, setMaxCount] = useState(3);

  return (
    <Box spacing="spacing04">
      <SliderWrapper>
        <label htmlFor="roles-max-count-slider">
          Max Visible Tags ({maxCount}):
        </label>
        <input
          id="roles-max-count-slider"
          type="range"
          min="1"
          max="3"
          value={maxCount}
          onChange={(event) => setMaxCount(Number(event.target.value))}
        />
      </SliderWrapper>

      <FixedTable small striped>
        <colgroup>
          <col />
          <col style={{ width: "40rem" }} />
        </colgroup>
        <Table.thead>
          <Table.tr>
            <Table.th>Name</Table.th>
            <Table.th>Roles</Table.th>
          </Table.tr>
        </Table.thead>
        <Table.tbody>
          {users.map(({ name, roles }) => (
            <Table.tr key={name}>
              <Table.td>
                <TruncatedText>{name}</TruncatedText>
              </Table.td>
              <Table.td>
                <TagGroup nowrap maxCount={maxCount}>
                  {roles.map((role) => (
                    <Tag key={role} text={role} />
                  ))}
                </TagGroup>
              </Table.td>
            </Table.tr>
          ))}
        </Table.tbody>
      </FixedTable>
    </Box>
  );
}

export const TagCollectionInTable: StoryObj = {
  render: () => <TagCollectionInTableDemo />,
  name: "tag collection in a table",
};
