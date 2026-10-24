"use client";

import useCssColors from "@/hooks/use-css-colors";
import "chart.js/auto";

import { useDictionary } from "@/hooks";
import { Radar } from "react-chartjs-2";

export type MaturityRadarProps = {
  maturityLevels?: number[];
};

export default function MaturityRadar(props: MaturityRadarProps) {
  const { dictionary } = useDictionary();
  const cssColor = useCssColors();

  const chartData = {
    labels: ["1", "2", "3", "4", "5"],
    datasets: [
      {
        label: dictionary.translate("maturityLevel"),
        data: props.maturityLevels,
        fill: true,
        backgroundColor: cssColor("--chart-primary-background-color"),
        borderColor: cssColor("--chart-primary-color"),
        pointBackgroundColor: cssColor("--chart-primary-color"),
        pointBorderColor: cssColor("--chart-primary-background-color"),
        pointHoverBackgroundColor: cssColor("--chart-primary-background-color"),
        pointHoverBorderColor: cssColor("--chart-primary-color"),
        pointRadius: 5,
        pointHoverRadius: 10,
      },
      {
        label: dictionary.translate("maturityLevel"),
        data: [2, 3, 2, 3, 2],
        fill: true,
        backgroundColor: cssColor("--chart-secondary-background-color"),
        borderColor: cssColor("--chart-secondary-color"),
        borderDash: [7, 3],
        pointBackgroundColor: cssColor("--chart-secondary-color"),
        pointBorderColor: cssColor("--chart-secondary-background-color"),
        pointHoverBackgroundColor: cssColor("--chart-secondary-background-color"),
        pointHoverBorderColor: cssColor("--chart-secondary-color"),
        pointRadius: 5,
        pointHoverRadius: 10,
      },
    ],
  };

  const config = {
    type: "radar",
    data: chartData,
    options: {
      locale: "pt-Br",
      scales: {
        r: {
          grid: { lineWidth: 2 },
          angleLines: { lineWidth: 2 },
          ticks: { display: false, stepSize: 1 },
          pointLabels: {
            backdropColor: cssColor("--chart-primary-color"),
            backdropPadding: () => ({ width: 32, height: 32, bottom: 5, left: 11, right: 11, top: 5 }),
            borderRadius: 16,
            display: true,
            color: cssColor("--chart-light-foreground"),
            font: { size: 20 },
            padding: 0,
          },
          suggestedMin: 0,
          suggestedMax: 5,
        },
      },
      elements: {
        line: {
          borderWidth: 2,
          spanGaps: false,
        },
      },
      plugins: {
        legend: { display: false },
      },
    },
  };

  return <Radar {...config} />;
}
