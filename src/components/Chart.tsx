// 1. Import the specific chart component from the React wrapper
import { Bar } from 'react-chartjs-2';

// 2. Import the core modules from Chart.js needed to render it
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';

// 3. Register the imported modules
ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

// 4. Define your chart data and options configuration
const options = {
  responsive: true,
  plugins: {
    legend: { position: 'top' as const },
    title: { display: true, text: 'Monthly Sales Data' },
  },
};

const data = {
  labels: ['January', 'February', 'March', 'April', 'May'],
  datasets: [
    {
      label: 'Revenue ($)',
      data: [1200, 1900, 3000, 5000, 4200],
      backgroundColor: 'rgba(54, 162, 235, 0.5)',
    },
  ],
};

// 5. Render the component
export default function Chart() {
  return (
    <div className='mx-auto w-[90%] mt-4 bg-white'>
      <Bar options={options} data={data} />
    </div>
  );
}
