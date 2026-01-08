"use client";
import "./chartjs-setup";
import { PolarArea } from "react-chartjs-2";
import { LifeAreaProps } from "@/types/LifeAreaProps";
import styles from './chart.module.css'
import { CHART_COLORS } from "@/constants/chartColors";

interface IChart {
  areas: LifeAreaProps[];
}

export function Chart({ areas }: IChart) {
  const data = {
    labels: areas.map((area) => area.name),
    datasets: [
      {
        data: areas.map((area) => area.score),
        backgroundColor: CHART_COLORS,
      },
    ],
  };

  const options = {
    scales: {
      r: {
        min: 0,
        max: 10,
        ticks: {
          stepSize: 1,
        },
      },
    },
  };

  return <div className={styles.container}><PolarArea data={data} options={options} /></div>;
}
