import { render, screen, fireEvent, cleanup } from "@testing-library/react";
import { describe, it, expect, vi, afterEach } from "vitest";
import UnitSelector from "../components/UnitSelector";

describe("UnitSelector", () => {
  afterEach(() => {
    cleanup();
  });

  it("should render with label and unit buttons", () => {
    const mockOnUnitChange = vi.fn();
    render(
      <UnitSelector label="Unit" unit="%" onUnitChange={mockOnUnitChange} />
    );

    expect(screen.getByText("Unit")).not.toBeNull();
    expect(screen.getByText("%")).not.toBeNull();
    expect(screen.getByText("px")).not.toBeNull();
  });

  it("should highlight active unit", () => {
    const mockOnUnitChange = vi.fn();
    render(
      <UnitSelector label="Unit" unit="%" onUnitChange={mockOnUnitChange} />
    );

    const percentButton = screen.getByText("%");
    expect(percentButton.className).toContain("bg-button-active");
  });

  it("should call onUnitChange when clicking on a unit button", () => {
    const mockOnUnitChange = vi.fn();
    render(
      <UnitSelector label="Unit" unit="%" onUnitChange={mockOnUnitChange} />
    );

    const pxButton = screen.getByText("px");
    fireEvent.click(pxButton);

    expect(mockOnUnitChange).toHaveBeenCalledWith("px");
  });

  it("should call onUnitChange when clicking on % button", () => {
    const mockOnUnitChange = vi.fn();
    render(
      <UnitSelector label="Unit" unit="px" onUnitChange={mockOnUnitChange} />
    );

    const percentButton = screen.getByText("%");
    fireEvent.click(percentButton);

    expect(mockOnUnitChange).toHaveBeenCalledWith("%");
  });

  it("should match snapshot with % unit selected", () => {
    const mockOnUnitChange = vi.fn();
    const { container } = render(
      <UnitSelector label="Unit" unit="%" onUnitChange={mockOnUnitChange} />
    );
    expect(container).toMatchSnapshot();
  });

  it("should match snapshot with px unit selected", () => {
    const mockOnUnitChange = vi.fn();
    const { container } = render(
      <UnitSelector label="Unit" unit="px" onUnitChange={mockOnUnitChange} />
    );
    expect(container).toMatchSnapshot();
  });
});

