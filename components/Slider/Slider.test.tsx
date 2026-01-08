import { fireEvent, render, screen } from "@testing-library/react";
import { vi } from "vitest";
import { Slider } from "./Slider";

describe("Slider", () => {
  it("should render the proper value", () => {
    render(<Slider value={"5"} onSliderChange={() => {}} />);
    const slider = screen.getByRole("slider") as HTMLInputElement;
    expect(slider.value).toBe("5");
  });

  it("calls onSliderChange when value changes", () => {
    const handleChange = vi.fn();
    render(<Slider value="5" onSliderChange={handleChange} />);
    const slider = screen.getByRole("slider") as HTMLInputElement;
    fireEvent.change(slider, { target: { value: "7" } });
    expect(handleChange).toHaveBeenCalled();
    expect(handleChange).toHaveBeenCalledWith("7");
  });
});
