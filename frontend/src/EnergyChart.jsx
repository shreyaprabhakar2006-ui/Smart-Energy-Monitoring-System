
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
} from 'chart.js'

import { Bar } from 'react-chartjs-2'

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
)

function EnergyChart({ appliances = [] }) {
  const data = {
    labels: appliances.map((item) => item.name),
    datasets: [
      {
        label: 'Daily Energy Usage (kWh)',
        data: appliances.map(
          (item) => (item.watts * item.hours) / 1000
        ),
        backgroundColor: '#2563eb',
        borderRadius: 6
      }
    ]
  }

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'top'
      },
      title: {
        display: true,
        text: 'Daily Energy Usage by Appliance'
      }
    },
    scales: {
      y: {
        beginAtZero: true,
        title: {
          display: true,
          text: 'Units (kWh)'
        }
      }
    }
  }

  return (
    <div style={{ height: '300px' }}>
      {appliances.length > 0 ? (
        <Bar data={data} options={options} />
      ) : (
        <p>No appliance data available.</p>
      )}
    </div>
  )
}

export default EnergyChart
