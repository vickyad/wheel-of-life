interface ISlider {
  value: string;
  onSliderChange: (newValue: string) => void;
}

export function Slider({ value, onSliderChange }: ISlider) {
  return (
    <input
      type="range"
      min={0}
      max={10}
      value={value}
      onChange={(e) => onSliderChange(e.target.value)}
    />
  );
}
