 import { Bar } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';

// Register ChartJS components
ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

const SalesChart = () => {
  // Sample data
  const data = {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
    datasets: [
      {
        label: 'Monthly',
        data: [40000, 60000, 80000, 30000, 50000, 20000, 60000, 30000, 70000, 50000, 40000],
        backgroundColor: '#8A2BE2',
        stack: 'Stack 0',
      },
      {
        label: 'Annually',
        data: [30000, 20000, 10000, 40000, 30000, 50000, 20000, 10000, 20000, 40000, 30000],
        backgroundColor: '#E6E6FA',
        stack: 'Stack 0',
      },
    ],
  };

  // Chart options
  const options = {
    responsive: true,
    plugins: {
      legend: {
        position: 'top',
      },
      title: {
        display: true,
        text: 'SALES',
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        title: {
          display: true,
          text: '₦',
        },
        ticks: {
          callback: function (value) {
            return '₦' + value / 1000 + 'k';
          },
        },
      },
      x: {
        title: {
          display: true,
        },
      },
    },
  };

  return (
    <div className='sales-graph'>
      <Bar data={data} options={options} />
    </div>
  );
};

export default SalesChart