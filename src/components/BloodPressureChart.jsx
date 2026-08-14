
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend,
} from "chart.js";

import { Line } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend
);

const BloodPressureChart = ({ history }) => {
  const chartHistory = history.slice(0, 6).reverse();

  const labels = chartHistory.map(
    ({ month, year }) => `${month.slice(0, 3)} ${year}`
  );

  const systolicData = chartHistory.map(
    ({ blood_pressure }) => blood_pressure.systolic.value
  );

  const diastolicData = chartHistory.map(
    ({ blood_pressure }) => blood_pressure.diastolic.value
  );

  const data = {
    labels,
    datasets: [
      {
        label: "Systolic",
        data: systolicData,
        borderColor: "#e66ac2",
        backgroundColor: "#e66ac2",
        borderWidth: 2,
        pointRadius: 4,
        pointHoverRadius: 5,
        tension: 0.4,
      },
      {
        label: "Diastolic",
        data: diastolicData,
        borderColor: "#8d7bdc",
        backgroundColor: "#8d7bdc",
        borderWidth: 2,
        pointRadius: 4,
        pointHoverRadius: 5,
        tension: 0.4,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,

    plugins: {
      legend: {
        display: false,
      },

      tooltip: {
        mode: "index",
        intersect: false,
      },
    },

    scales: {
      x: {
        grid: {
          display: false,
        },

        border: {
          display: false,
        },

        ticks: {
          color: "#6b7280",
          font: {
            size: 10,
          },
        },
      },

      y: {
        min: 60,
        max: 180,

        ticks: {
          stepSize: 20,
          color: "#6b7280",
          font: {
            size: 10,
          },
        },

        grid: {
          color: "#ddd8e8",
        },

        border: {
          display: false,
        },
      },
    },
  };

  return (
    <div className="blood-pressure-chart">
      <Line data={data} options={options} />
    </div>
  );
};

export default BloodPressureChart;