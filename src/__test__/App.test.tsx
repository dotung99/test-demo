import { render, screen, fireEvent, cleanup } from "@testing-library/react";
import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import App from "../App";

describe("App", () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    cleanup();
    vi.restoreAllMocks();
    vi.useRealTimers();
  });

  it("should render the app with initial values", () => {
    render(<App />);
    
    expect(screen.getByText("Unit")).not.toBeNull();
    expect(screen.getByText("Value")).not.toBeNull();
  });

  it("should match snapshot", () => {
    const { container } = render(<App />);
    expect(container).toMatchSnapshot();
  });

  it("should change unit from % to px", () => {
    render(<App />);
    
    const pxButton = screen.getByText("px");
    fireEvent.click(pxButton);
    
    expect(pxButton.className).toContain("bg-button-active");
  });

  it("should change unit from px to %", () => {
    render(<App />);
    
    // Đầu tiên chuyển sang px
    const pxButton = screen.getByText("px");
    fireEvent.click(pxButton);
    
    // Sau đó chuyển lại về %
    const percentButton = screen.getByText("%");
    fireEvent.click(percentButton);
    
    expect(percentButton.className).toContain("bg-button-active");
  });

  it("should limit value to 100 when switching from px to % with value > 100", () => {
    render(<App />);
    
    // Đầu tiên chuyển sang px
    const pxButton = screen.getByText("px");
    fireEvent.click(pxButton);
    
    // Đặt giá trị thành 150 (mô phỏng bằng cách gõ vào input)
    const input = screen.getByRole("textbox");
    fireEvent.change(input, { target: { value: "150" } });
    fireEvent.blur(input);
    
    // Chuyển lại về %
    const percentButton = screen.getByText("%");
    fireEvent.click(percentButton);
    
    // Giá trị nên bị giới hạn ở 100
    expect((input as HTMLInputElement).value).toBe("100");
  });

  it("should increment value correctly", () => {
    render(<App />);
    
    const input = screen.getByRole("textbox");
    const incrementButton = screen.getByAltText("Increase");
    
    expect((input as HTMLInputElement).value).toBe("1");
    
    fireEvent.click(incrementButton);
    
    expect((input as HTMLInputElement).value).toBe("2");
  });

  it("should decrement value correctly", () => {
    render(<App />);
    
    const input = screen.getByRole("textbox");
    const decrementButton = screen.getByAltText("Decrease");
    
    // Đặt giá trị ban đầu là 5
    fireEvent.change(input, { target: { value: "5" } });
    fireEvent.blur(input);
    
    fireEvent.click(decrementButton);
    
    expect((input as HTMLInputElement).value).toBe("4");
  });

  it("should show tooltip when trying to decrement below 0", () => {
    render(<App />);
    
    const input = screen.getByRole("textbox");
    const decrementButton = screen.getByAltText("Decrease");
    
    // Đặt giá trị thành 0
    fireEvent.change(input, { target: { value: "0" } });
    fireEvent.blur(input);
    
    // Thử giảm giá trị - điều này nên hiển thị tooltip ngay lập tức
    fireEvent.click(decrementButton);
    
    // Tooltip nên xuất hiện ngay lập tức (setShowTooltip(true) được gọi)
    const tooltip = screen.queryByText("Value must be greater than 0");
    expect(tooltip).not.toBeNull();
  });

  it("should show tooltip when trying to increment above 100 in % mode", () => {
    render(<App />);
    
    const input = screen.getByRole("textbox");
    const incrementButton = screen.getByAltText("Increase");
    
    // Đặt giá trị thành 100
    fireEvent.change(input, { target: { value: "100" } });
    fireEvent.blur(input);
    
    // Thử tăng giá trị - điều này nên hiển thị tooltip ngay lập tức
    fireEvent.click(incrementButton);
    
    // Tooltip nên xuất hiện ngay lập tức (setShowTooltip(true) được gọi)
    const tooltip = screen.queryByText("Value must smaller than 100");
    expect(tooltip).not.toBeNull();
  });

  it("should allow values above 100 in px mode", () => {
    render(<App />);
    
    // Chuyển sang px
    const pxButton = screen.getByText("px");
    fireEvent.click(pxButton);
    
    const input = screen.getByRole("textbox");
    const incrementButton = screen.getByAltText("Increase");
    
    // Đặt giá trị thành 100
    fireEvent.change(input, { target: { value: "100" } });
    fireEvent.blur(input);
    
    // Tăng giá trị nên hoạt động
    fireEvent.click(incrementButton);
    
    expect((input as HTMLInputElement).value).toBe("101");
  });

  it("should update previousValidValue when value changes within valid range", () => {
    render(<App />);
    
    const input = screen.getByRole("textbox");
    
    // Thay đổi giá trị thành 50
    fireEvent.change(input, { target: { value: "50" } });
    fireEvent.blur(input);
    
    expect((input as HTMLInputElement).value).toBe("50");
    
    // Thay đổi thành giá trị không hợp lệ sau đó blur nên khôi phục về 50
    fireEvent.change(input, { target: { value: "abc" } });
    fireEvent.blur(input);
    
    expect((input as HTMLInputElement).value).toBe("50");
  });
});
