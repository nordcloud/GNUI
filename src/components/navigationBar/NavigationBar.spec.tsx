// The icons are decorative SVGs without an accessible role or name, so they can only be located through the DOM
/* eslint-disable testing-library/no-container, testing-library/no-node-access */

import { fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MenuItem } from "./MenuItem";
import { NavigationBar } from "./NavigationBar";

test("renders hamburger for expanding", () => {
  const { container } = renderDummyNavBar();

  expect(container.querySelector("svg")).toBeInTheDocument();
});

test("doesn't render hamburger when expanding is disabled", () => {
  const { container } = renderDummyNavBar(false);

  expect(container.querySelector("svg")).not.toBeInTheDocument();
});

test("renders MenuItems as icons without text when folded", () => {
  const { container } = renderNavBarWithItems();

  expect(container.querySelectorAll("svg")).toHaveLength(3);
  expect(screen.queryByText("Dashboard")).not.toBeInTheDocument();
});

test("renders MenutItems as icons with text when unfolded", async () => {
  const { container } = renderNavBarWithItems();

  expect(screen.queryByText("Dashboard")).not.toBeInTheDocument();

  const hamburger = container.querySelector("svg");

  expect(hamburger).toBeDefined();
  if (hamburger) {
    userEvent.click(hamburger);
  }

  expect(container.firstChild).toBeDefined();
  if (container.firstChild) {
    fireEvent.transitionEnd(container.firstChild);
  }

  const text = await screen.findByText("Dashboard");
  expect(text).toBeInTheDocument();
});

test("calls onExpandClick when hamburger is clicked", () => {
  const onExpandClick = vi.fn();
  const { container } = renderNavBarWithExpandClick(onExpandClick);
  const hamburger = container.querySelector("svg");
  expect(hamburger).toBeInTheDocument();
  if (hamburger) {
    userEvent.click(hamburger);
  }
  expect(onExpandClick).toHaveBeenCalledTimes(1);
});

function renderDummyNavBar(showHamburger = true) {
  return render(
    <NavigationBar expandable={showHamburger}>
      <a href="https://www.nordcloud.com" target="_blank" rel="noreferrer">
        Link
      </a>
    </NavigationBar>
  );
}

function renderNavBarWithItems(showHamburger = true) {
  return render(
    <NavigationBar expandable={showHamburger}>
      <MenuItem caption="Dashboard" icon="dashboard" />
      <MenuItem caption="Cloud" icon="cloud" />
    </NavigationBar>
  );
}

function renderNavBarWithExpandClick(onExpandClick: () => void) {
  return render(
    <NavigationBar expandable onExpandClick={onExpandClick}>
      <a href="https://www.nordcloud.com" target="_blank" rel="noreferrer">
        Link
      </a>
    </NavigationBar>
  );
}
