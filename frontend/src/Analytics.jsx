
import { useState } from 'react'
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
} from 'chart.js'

import { Line } from 'react-chartjs-2'

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
)

function Analytics({ appliances = [] }) {
  const [period, setPeriod] = useState('weekly')

  // Calculate estimated daily usage from MongoDB appliances
  const dailyTotal = appliances.reduce(
    (sum, item) => sum + (item.watts * item.hours) / 1000,
    0
  )

  const usageData = {
    daily: {
      labels: ['6 AM', '9 AM', '12 PM', '3 PM', '6 PM', '9 PM'],
      values: [
        dailyTotal * 0.1,
        dailyTotal * 0.15,
        dailyTotal * 0.2,
        dailyTotal * 0.15,
        dailyTotal * 0.25,
        dailyTotal * 0.15
      ]
    },
    weekly: {
      labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
      values: Array(7).fill(dailyTotal)
    },
    monthly: {
      labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4'],
      values: Array(4).fill(dailyTotal * 7)
    }
  }

  const currentData = usageData[period]

  const total = currentData.values.reduce(
    (sum, value) => sum + value,
    0
  )

  const highest = Math.max(...currentData.values, 0)

  const highestIndex = currentData.values.indexOf(highest)

  const data = {
    labels: currentData.labels,
    datasets: [
      {
        label: 'Estimated Energy Usage (kWh)',
        data: currentData.values,
        borderColor: '#2563eb',
        backgroundColor: '#93c5fd',
        tension: 0.4,
        fill: true
      }
    ]
  }

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'top'
      }
    },
    scales: {
      y: {
        beginAtZero: true,
        title: {
          display: true,
          text: 'Energy Usage (kWh)'
        }
      }
    }
  }

  return (
    <div className="analytics-section">

      <h2>Energy Analytics and Reports</h2>
      <p>Analyze your estimated electricity consumption.</p>

      <div className="analytics-buttons">
        <button
          className={period === 'daily' ? 'selected' : ''}
          onClick={() => setPeriod('daily')}
        >
          Daily
        </button>

        <button
          className={period === 'weekly' ? 'selected' : ''}
          onClick={() => setPeriod('weekly')}
        >
          Weekly
        </button>

        <button
          className={period === 'monthly' ? 'selected' : ''}
          onClick={() => setPeriod('monthly')}
        >
          Monthly
        </button>
      </div>

      <div className="analytics-cards">

        <div className="analytics-card">
          <h3>Total Usage</h3>
          <h2>{total.toFixed(2)} kWh</h2>
        </div>

        <div className="analytics-card">
          <h3>Highest Usage</h3>
          <h2>{highest.toFixed(2)} kWh</h2>
        </div>

        <div className="analytics-card">
          <h3>Average Usage</h3>
          <h2>
            {(total / currentData.values.length).toFixed(2)} kWh
          </h2>
        </div>

      </div>

      <div className="analytics-chart">
        <h3>
          {period.charAt(0).toUpperCase() + period.slice(1)}
          {' '}Energy Consumption
        </h3>

        <div style={{ height: '300px' }}>
          <Line data={data} options={options} />
        </div>
      </div>

      <div className="highest-day">
        <h3>Highest Consumption Period</h3>
        <p>
          {currentData.labels[highestIndex]} -
          {' '}{highest.toFixed(2)} kWh
        </p>
      </div>

    </div>
  )
}

export default Analytics
