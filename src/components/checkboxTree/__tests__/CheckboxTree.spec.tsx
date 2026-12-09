import { render, screen } from "@testing-library/react";
import { CheckboxTree } from "../CheckboxTree";
import { CheckboxTreeProps } from "../types";

const data = [
  {
    uid: "meat",
    label: "Meat",
    children: [
      {
        uid: "pork",
        label: "Pork",
        children: [
          {
            uid: "ham",
            label: "Ham",
          },
          {
            uid: "bacon",
            label: "Bacon",
            children: [
              {
                uid: "15%",
                label: "15%",
              },
            ],
          },
        ],
      },
      {
        uid: "chicken",
        label: "Chicken",
        children: [
          {
            uid: "cbreast",
            label: "Breast",
          },
        ],
      },
      {
        uid: "turkey",
        label: "Turkey",
        children: [
          {
            uid: "tbreast",
            label: "Breast",
          },
        ],
      },
    ],
  },
];

const renderComponent = ({
  composition,
  selected,
  expanded,
}: CheckboxTreeProps) =>
  render(
    <CheckboxTree
      composition={composition}
      selected={selected}
      expanded={expanded}
    />
  );

test("setting pre-expanded items", async () => {
  renderComponent({
    composition: data,
    expanded: ["meat", "meat->pork"],
  });

  await expect(screen.findByText("Pork")).resolves.toBeInTheDocument();
  await expect(screen.findByText("Ham")).resolves.toBeInTheDocument();
});

test("setting pre-selected items", () => {
  renderComponent({
    composition: data,
    selected: ["meat"],
  });

  expect(screen.getByRole("checkbox", { name: "Meat" })).toBeChecked();
});
