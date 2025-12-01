import { render, screen, cleanup } from "@testing-library/react";
import { describe, it, expect, vi, afterEach } from "vitest";
import ValueSelector from "../components/ValueSelector";

describe("ValueSelector", () => {
  const defaultProps = {
    label: "Value",
    value: 1,
    onChange: vi.fn(),
    onDecrement: vi.fn(),
    onIncrement: vi.fn(),
    showTooltip: false,
    tooltipMessage: "",
    tooltipPosition: "center" as const,
    unit: "%",
    previousValidValue: 1,
    onValidValueChange: vi.fn(),
  };

  it("should render with label", () => {
    render(<ValueSelector {...defaultProps} />);

    expect(screen.getByText("Value")).not.toBeNull();
  });

  afterEach(() => {
    cleanup();
  });

  it("should render ValueInput component", () => {
    const { container } = render(<ValueSelector {...defaultProps} />);

    const input = container.querySelector('input[type="text"]');
    expect(input).not.toBeNull();
  });

  it("should pass props to ValueInput", () => {
    const { container } = render(<ValueSelector {...defaultProps} value={50} />);

    const input = container.querySelector('input[type="text"]') as HTMLInputElement;
    expect(input.value).toBe("50");
  });

  it("should match snapshot", () => {
    const { container } = render(<ValueSelector {...defaultProps} />);
    expect(container).toMatchSnapshot();
  });

  it("should match snapshot with different value", () => {
    const { container } = render(<ValueSelector {...defaultProps} value={50} />);
    expect(container).toMatchSnapshot();
  });
});

