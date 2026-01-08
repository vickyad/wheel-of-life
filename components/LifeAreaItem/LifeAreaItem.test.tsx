import { fireEvent, render, screen } from "@testing-library/react";
import { vi } from "vitest";
import { LifeAreaItem } from "./LifeAreaItem";

describe("Life Area Item", () => {
  it("should display name and slider", () => {
    render(
      <LifeAreaItem
        name="New Area"
        score={0}
        color='white'
        onNameChange={() => {}}
        onScoreChange={() => {}}
      />
    );
    const name = screen.getByDisplayValue("New Area");
    expect(name).toBeInTheDocument();
    const score = screen.getByRole("slider");
    expect(score).toBeInTheDocument();
  });

  it("should call onNameChange when name is updated", () => {
    const handleChange = vi.fn();
    render(
      <LifeAreaItem
        name="New Area"
        score={0}
        color='white'
        onNameChange={handleChange}
        onScoreChange={() => {}}
      />
    );
    const name = screen.getByDisplayValue("New Area") as HTMLInputElement;
    fireEvent.change(name, { target: { value: "New Area Updated" } });
    expect(handleChange).toHaveBeenCalledWith("New Area Updated");
  });

  it("should call onScoreChange when slider changes", () => {
    const handleScoreChange = vi.fn();
    render(
      <LifeAreaItem
        name="New Area"
        score={5}
        color='white'
        onNameChange={() => {}}
        onScoreChange={handleScoreChange}
      />
    );
    const slider = screen.getByRole("slider") as HTMLInputElement;
    fireEvent.change(slider, { target: { value: "7" } });
    expect(handleScoreChange).toHaveBeenCalledWith(7);
  });
});
