import {
  Chart as ChartJS,
  BarElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend
} from "chart.js";
import { Bar } from "react-chartjs-2";

// Register chart components
ChartJS.register(
  BarElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend
);

function ProductivityChart({ tasks }) {
  const completed = tasks.filter(task => task.completed).length;
  const pending = tasks.length - completed;

  const data = {
    labels: ["Completed Tasks", "Pending Tasks"],
    datasets: [
      {
        label: "Task Status",
        data: [completed, pending],
        backgroundColor: ["#198754", "#dc3545"]
      }
    ]
  };

  const options = {
    responsive: true,
    plugins: {
      legend: {
        display: true
      }
    }
  };

  return (
    <div className="card card-body mb-4">
      <h5 className="mb-3">Task Productivity Chart</h5>
      <Bar data={data} options={options} />
    </div>
  );
}

export default ProductivityChart;
