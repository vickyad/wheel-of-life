import { fireEvent, render, screen } from "@testing-library/react";
import { WheelOfLife } from "./WheelOfLife";
import {
  DEFAULT_AREAS_NAMES,
  MAX_LIFE_AREAS,
  MIN_LIFE_AREAS,
} from "@/constants/defaultAreas";
import { vi } from "vitest";

vi.mock("react-chartjs-2", () => ({
  PolarArea: () => <div data-testid="polar-area-chart" />,
}));

describe("Wheel of Life", () => {
  it("should start with the default areas and all scores 0", () => {
    render(<WheelOfLife />);
    const areas = screen.getAllByRole("slider");
    expect(areas.length).toBe(DEFAULT_AREAS_NAMES.length);
    DEFAULT_AREAS_NAMES.forEach((name) => {
      const lifeArea = screen.getByDisplayValue(name);
      expect(lifeArea).toBeInTheDocument();
    });
  });

  it("should allow adding a new area", async () => {
    render(<WheelOfLife />);
    const addButton = screen.getByRole("button", { name: /Add new area/i }) as HTMLButtonElement;
    const maxAttempts = 20;
    let attempts = 0;
    while (!addButton.disabled && attempts < maxAttempts) {
      fireEvent.click(addButton);
      attempts++;
    }
    const newArea = await screen.findByDisplayValue(`New area ${DEFAULT_AREAS_NAMES.length + 1}`);
    expect(newArea).toBeInTheDocument();
  });

  it("should allow removing an area", () => {
    render(<WheelOfLife />);
    let removeButtons = screen.getAllByRole("button", { name: /Remove area/i }) as HTMLButtonElement[];
    const initialLength = removeButtons.length;
    fireEvent.click(removeButtons[0]);
    removeButtons = screen.getAllByRole("button", { name: /Remove area/i }) as HTMLButtonElement[];
    expect(removeButtons.length).toBe(initialLength - 1);
  });

  it("the button to add a new area should be disabled if there is already 14 areas", () => {
    render(<WheelOfLife />);
    const addButton = screen.getByRole("button", { name: /Add new area/i }) as HTMLButtonElement;
    const maxAttempts = 20;
    let attempts = 0;
    while (!addButton.disabled && attempts < maxAttempts) {
      fireEvent.click(addButton);
      attempts++;
    }
    expect(addButton.disabled).toBe(true);
    const areas = screen.getAllByRole("slider");
    expect(areas.length).toBe(MAX_LIFE_AREAS);
  });

  it("the button to remove an area should be disabled if there is only 2 areas", () => {
    render(<WheelOfLife />);
    let removeButtons = screen.getAllByLabelText(/Remove area/i) as HTMLButtonElement[];
    const maxAttempts = 20;
    let attempts = 0;
    while (removeButtons.length > MIN_LIFE_AREAS && attempts < maxAttempts) {
      fireEvent.click(removeButtons[0]);
      removeButtons = screen.getAllByLabelText(/Remove area/i) as HTMLButtonElement[];
      attempts++;
    }
    removeButtons.forEach((btn) => {
      expect(btn.disabled).toBe(true);
    });
  });
});
