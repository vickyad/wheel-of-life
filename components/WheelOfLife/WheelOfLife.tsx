"use client";
import { useState } from "react";
import { Chart } from "../Chart/Chart";
import {
  DEFAULT_AREAS_NAMES,
  MAX_LIFE_AREAS,
  MIN_LIFE_AREAS,
} from "@/constants/defaultAreas";
import { LifeAreaProps } from "@/types/LifeAreaProps";
import { LifeAreaItem } from "../LifeAreaItem/LifeAreaItem";
import styles from "./wheelOfLife.module.css";
import { CHART_COLORS } from "@/constants/chartColors";
import { TrashIcon } from "../TrashIcon/TrashIcon";

export function WheelOfLife() {
  const [areas, setAreas] = useState<LifeAreaProps[]>(
    DEFAULT_AREAS_NAMES.map((name) => ({ name: name, score: 0 }))
  );
  const [counter, setCounter] = useState(areas.length + 1);

  function handleUpdateName(name: string, index: number) {
    const areasUpdated = areas.map((area, i) => {
      if (i === index) return { ...area, name: name };
      return area;
    });
    setAreas(areasUpdated);
  }

  function handleUpdateScore(score: number, index: number) {
    const areasUpdated = areas.map((area, i) => {
      if (i === index) return { ...area, score: score };
      return area;
    });
    setAreas(areasUpdated);
  }

  function handleAddNewArea() {
    const areasUpdated = [...areas, { name: `New area ${counter}`, score: 0 }];
    setAreas(areasUpdated);
    setCounter(counter + 1);
  }

  function handleRemoveArea(name: string) {
    const areasUpdated = areas.filter((area) => area.name !== name);
    setAreas(areasUpdated);
  }

  return (
    <main className={styles.container}>
      <Chart areas={areas} />
      <div>
        <button
          onClick={handleAddNewArea}
          disabled={areas.length >= MAX_LIFE_AREAS}
          className={styles.addButton}
        >
          Add new area
        </button>
        <ul className={styles.listContainer}>
          {areas.map((area, index) => (
            <li
              key={`life_area_item_${index}`}
              className={styles.itemContainer}
            >
              <LifeAreaItem
                name={area.name}
                score={area.score}
                color={CHART_COLORS[index]}
                onNameChange={(newName) => handleUpdateName(newName, index)}
                onScoreChange={(newScore) => handleUpdateScore(newScore, index)}
              />
              <button
                onClick={() => handleRemoveArea(area.name)}
                disabled={areas.length <= MIN_LIFE_AREAS}
                className={styles.transparentButton}
                aria-label="Remove area"
              >
                <TrashIcon/>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}
