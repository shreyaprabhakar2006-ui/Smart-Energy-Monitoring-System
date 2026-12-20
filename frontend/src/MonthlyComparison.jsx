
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

function MonthlyComparison({ bills = [] }) {
  // Keep the latest saved bill record for each month.
  const monthlyRecords = {}

  bills.forEach((bill) => {
    const date = new Date(bill.date)

    if (Number.isNaN(date.getTime())) return

    const key = `${date.getFullYear()}-${String(
      date.getMonth() + 1
    ).padStart(2, '0')}`

    if (
      !monthlyRecords[key] ||
      date > new Date(monthlyRecords[key].date)
    ) {
      monthlyRecords[key] = bill
    }
  })

  const months = Object.keys(monthlyRecords).sort()

  const monthlyData = months.map((month) => ({
    month: new Date(
      Number(month.split('-')[0]),
      Number(month.split('-')[1]) - 1
    ).toLocaleDateString('en-IN', {
      month: 'short',
      year: 'numeric'
    }),
    units: Number(monthlyRecords[month].units)
  }))

  const currentMonth = monthlyData[monthlyData.length - 1]
  const previousMonth = monthlyData[monthlyData.length - 2]

  let comparisonText = 'Save bills in different months to compare usage.'

  if (currentMonth && previousMonth) {
    const difference = currentMonth.units - previousMonth.units

    if (difference > 0) {
      comparisonText =
        `Usage increased by ${difference.toFixed(2)} units compared with the previous saved month.`
    } else if (difference < 0) {
      comparisonText =
        `Usage decreased by ${Math.abs(difference).toFixed(2)} units compared with the previous saved month.`
    } else {
      comparisonText = 'Your usage is the same as the previous saved month.'
    }
  }

  // Monthly chart data
  const chartData = {
    labels: monthlyData.map((item) => item.month),
    datasets: [
      {
        label: 'Electricity Usage (Units)',
        data: monthlyData.map((item) => item.units),
        backgroundColor: '#2563eb',
        borderRadius: 6,
        barThickness: 45,
        maxBarThickness: 60
      }
    ]
  }

  // Chart display settings
  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'top'
      },
      title: {
        display: true,
        text: 'Monthly Electricity Usage Comparison'
      }
    },
    scales: {
      x: {
        grid: {
          display: false
        }
      },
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
    <div className="monthly-comparison">
      <h2>📊 Monthly Usage Comparison</h2>

      <p>Compare your saved electricity bills month by month.</p>

      {monthlyData.length === 0 ? (
        <p>No saved bill records available. Save a bill to begin.</p>
      ) : (
        <>
          <div style={{ height: '300px', marginTop: '20px' }}>
            <Bar data={chartData} options={chartOptions} />
          </div>

          <h3>Monthly Usage Details</h3>

          {monthlyData.map((item) => (
            <div className="bill-history-item" key={item.month}>
              <strong>{item.month}</strong>
              <p>{item.units.toFixed(2)} units</p>
            </div>
          ))}

          <div className="total-usage">
            <h3>Usage Comparison</h3>
            <p>{comparisonText}</p>
          </div>
        </>
      )}
    </div>
  )
}

export default MonthlyComparison
