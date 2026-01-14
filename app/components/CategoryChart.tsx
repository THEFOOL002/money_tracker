"use client";

import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
  type ChartOptions
} from "chart.js";
import { Pie } from "react-chartjs-2";

ChartJS.register(ArcElement, Tooltip, Legend);

export type CategoryChartItem = {
  category: string;
  total: number;
};

const colors = [
  "#34d399",
  "#60a5fa",
  "#f87171",
  "#fbbf24",
  "#a78bfa",
  "#fb923c",
  "#2dd4bf",
  "#f472b6"
];

export default function CategoryChart({ data }: { data: CategoryChartItem[] }) {
  if (!data.length) {
    return (
      <div className="rounded-2xl border border-dashed border-slate-200 p-8 text-center text-sm text-slate-500 dark:border-slate-700 dark:text-slate-400">
        暂无支出分类数据，添加支出后将在这里显示饼图。
      </div>
    );
  }

  const chartData = {
    labels: data.map((item) => item.category),
    datasets: [
      {
        data: data.map((item) => item.total),
        backgroundColor: data.map((_, index) => colors[index % colors.length]),
        borderWidth: 0
      }
    ]
  };

  const options: ChartOptions<"pie"> = {
    plugins: {
      legend: {
        position: "bottom"
      }
    }
  };

  return (
    <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
      <h3 className="mb-4 text-lg font-semibold text-slate-900 dark:text-slate-100">
        支出类别占比
      </h3>
      <Pie data={chartData} options={options} />
    </div>
  );
}
