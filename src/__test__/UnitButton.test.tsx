import { render, screen, fireEvent, cleanup } from "@testing-library/react";
import { describe, it, expect, vi, afterEach } from "vitest";
import UnitButton from "../components/UnitButton";

describe("UnitButton", () => {
  afterEach(() => {
    cleanup();
  });

  it("should render with label", () => {
    const mockOnClick = vi.fn();
    render(<UnitButton label="%" onClick={mockOnClick} />);

    expect(screen.getByText("%")).not.toBeNull();
  });

  it("should render with children", () => {
    const mockOnClick = vi.fn();
    render(
      <UnitButton onClick={mockOnClick}>
        <span>Custom Content</span>
      </UnitButton>
    );

    expect(screen.getByText("Custom Content")).not.toBeNull();
  });

  it("should call onClick when clicked", () => {
    const mockOnClick = vi.fn();
    render(<UnitButton label="%" onClick={mockOnClick} />);

    const button = screen.getByText("%");
    fireEvent.click(button);

    expect(mockOnClick).toHaveBeenCalledTimes(1);
  });

  it("should have active class when isActive is true", () => {
    const mockOnClick = vi.fn();
    render(<UnitButton label="%" onClick={mockOnClick} isActive={true} />);

    const button = screen.getByText("%");
    expect(button.className).toContain("bg-button-active");
  });

  it("should not have active class when isActive is false", () => {
    const mockOnClick = vi.fn();
    render(<UnitButton label="%" onClick={mockOnClick} isActive={false} />);

    const button = screen.getByText("%");
    expect(button.className).not.toContain("bg-button-active");
  });

  it("should be disabled when disabled prop is true", () => {
    const mockOnClick = vi.fn();
    render(<UnitButton label="%" onClick={mockOnClick} disabled={true} />);

    const button = screen.getByText("%") as HTMLButtonElement;
    expect(button.disabled).toBe(true);
  });

  it("should not call onClick when disabled", () => {
    const mockOnClick = vi.fn();
    render(<UnitButton label="%" onClick={mockOnClick} disabled={true} />);

    const button = screen.getByText("%");
    fireEvent.click(button);

    expect(mockOnClick).not.toHaveBeenCalled();
  });

  it("should apply custom className", () => {
    const mockOnClick = vi.fn();
    render(
      <UnitButton label="%" onClick={mockOnClick} className="custom-class" />
    );

    const button = screen.getByText("%");
    expect(button.className).toContain("custom-class");
  });

  it("should use toggle variant by default", () => {
    const mockOnClick = vi.fn();
    render(<UnitButton label="%" onClick={mockOnClick} />);

    const button = screen.getByText("%");
    expect(button.className).toContain("w-[67px]");
  });

  it("should use icon variant when specified", () => {
    const mockOnClick = vi.fn();
    render(
      <UnitButton label="%" onClick={mockOnClick} variant="icon">
        <span>Icon</span>
      </UnitButton>
    );

    const button = screen.getByText("Icon").closest("button");
    expect(button).not.toBeNull();
    expect(button?.className).toContain("w-9");
  });

  it("should match snapshot with toggle variant and active", () => {
    const mockOnClick = vi.fn();
    const { container } = render(
      <UnitButton label="%" onClick={mockOnClick} isActive={true} />
    );
    expect(container).toMatchSnapshot();
  });

  it("should match snapshot with toggle variant and inactive", () => {
    const mockOnClick = vi.fn();
    const { container } = render(
      <UnitButton label="px" onClick={mockOnClick} isActive={false} />
    );
    expect(container).toMatchSnapshot();
  });

  it("should match snapshot with icon variant", () => {
    const mockOnClick = vi.fn();
    const { container } = render(
      <UnitButton onClick={mockOnClick} variant="icon">
        <span>Icon</span>
      </UnitButton>
    );
    expect(container).toMatchSnapshot();
  });

  it("should match snapshot when disabled", () => {
    const mockOnClick = vi.fn();
    const { container } = render(
      <UnitButton label="%" onClick={mockOnClick} disabled={true} />
    );
    expect(container).toMatchSnapshot();
  });
});

