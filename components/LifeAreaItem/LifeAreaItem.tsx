import { Slider } from "../Slider/Slider";
import styles from "./lifeAreaItem.module.css";

interface ILifeAreaItem {
  name: string;
  score: number;
  color: string;
  onNameChange: (newName: string) => void;
  onScoreChange: (newScore: number) => void;
}

export function LifeAreaItem({
  name,
  score,
  color,
  onNameChange,
  onScoreChange,
}: ILifeAreaItem) {
  return (
    <div className={styles.container} style={{ borderColor: color }}>
      <input value={name} onChange={(e) => onNameChange(e.target.value)} className={styles.input}/>
      <Slider
        value={String(score)}
        onSliderChange={(newValue) => onScoreChange(Number(newValue))}
      />
    </div>
  );
}
