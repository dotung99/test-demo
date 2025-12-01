import { render, screen, cleanup } from "@testing-library/react";
import { describe, it, expect, afterEach } from "vitest";
import Tooltip from "../components/Tooltip";

describe("Tooltip", () => {
  afterEach(() => {
    cleanup();
  });

  it("should not render when show is false", () => {
    render(
      <Tooltip message="Test message" position="left" show={false} />
    );

    expect(screen.queryByText("Test message")).toBeNull();
  });

  it("should render when show is true", () => {
    render(
      <Tooltip message="Test message" position="left" show={true} />
    );

    expect(screen.getByText("Test message")).not.toBeNull();
  });

  it("should display the message", () => {
    render(
      <Tooltip message="Custom tooltip message" position="left" show={true} />
    );

    expect(screen.getByText("Custom tooltip message")).not.toBeNull();
  });

  it("should apply left position classes", () => {
    const { container } = render(
      <Tooltip message="Test" position="left" show={true} />
    );

    const tooltip = container.querySelector(".absolute");
    expect(tooltip?.className).toContain("left-[18px]");
  });

  it("should apply right position classes", () => {
    const { container } = render(
      <Tooltip message="Test" position="right" show={true} />
    );

    const tooltip = container.querySelector(".absolute");
    expect(tooltip?.className).toContain("right-[18px]");
  });

  it("should match snapshot with left position", () => {
    const { container } = render(
      <Tooltip message="Test message" position="left" show={true} />
    );
    expect(container).toMatchSnapshot();
  });

  it("should match snapshot with right position", () => {
    const { container } = render(
      <Tooltip message="Test message" position="right" show={true} />
    );
    expect(container).toMatchSnapshot();
  });
});

