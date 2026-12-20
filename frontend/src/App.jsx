
import Settings from './Settings'
import CarbonFootprint from './CarbonFootprint'
import EnergyChart from './EnergyChart'
import Analytics from './Analytics'
import Alerts from './Alerts'
import Recommendations from './Recommendations'
import MonthlyComparison from './MonthlyComparison'
import { useState, useEffect } from 'react'
import './App.css'
import Login from './Login'
import Register from './Register'

const API_URL = 'https://smart-energy-monitoring-system-c3b2.onrender.com/api'

const defaultAppliances = [
  { name: 'Air Conditioner', watts: 1500, hours: 2 },
  { name: 'Refrigerator', watts: 150, hours: 8 },
  { name: 'Lights', watts: 50, hours: 6 },
  { name: 'Fans', watts: 225, hours: 8 }
]

function Dashboard({ onLogout }) {
  const [appliances, setAppliances] = useState([])
  const [applianceName, setApplianceName] = useState('')
  const [watts, setWatts] = useState('')
  const [hours, setHours] = useState('')

  const [rate, setRate] = useState(
    () => localStorage.getItem('electricityRate') || '6'
  )

  const [usageLimit, setUsageLimit] = useState(
    () => localStorage.getItem('usageLimit') || '200'
  )

  const [notifications, setNotifications] = useState(
    () => localStorage.getItem('notifications') !== 'false'
  )

  const [loading, setLoading] = useState(true)
  const [billHistory, setBillHistory] = useState([])
  const [savingBill, setSavingBill] = useState(false)

  // Calculate monthly appliance usage
  const calculateUsage = (power, dailyHours) =>
    (power * dailyHours * 30) / 1000

  // Load appliances from MongoDB
  useEffect(() => {
    const loadAppliances = async () => {
      try {
        const response = await fetch(`${API_URL}/appliances`)

        if (!response.ok) {
          throw new Error('Could not load appliances')
        }

        const data = await response.json()

        if (data.length === 0) {
          const savedDefaults = await Promise.all(
            defaultAppliances.map(async (item) => {
              const result = await fetch(`${API_URL}/appliances`, {
                method: 'POST',
                headers: {
                  'Content-Type': 'application/json'
                },
                body: JSON.stringify(item)
              })

              if (!result.ok) {
                throw new Error('Could not save default appliances')
              }

              return result.json()
            })
          )

          setAppliances(savedDefaults)
        } else {
          setAppliances(data)
        }
      } catch (error) {
        console.error('Loading error:', error)
        alert('Could not load appliances. Check your backend server.')
      } finally {
        setLoading(false)
      }
    }

    loadAppliances()
  }, [])

  // Load previous bills
  useEffect(() => {
    const fetchBills = async () => {
      try {
        const response = await fetch(`${API_URL}/bills`)

        if (!response.ok) {
          throw new Error('Failed to fetch bills')
        }

        const data = await response.json()
        setBillHistory(data)
      } catch (error) {
        console.error('Error fetching bills:', error)
      }
    }

    fetchBills()
  }, [])

  // Automatically calculate total monthly usage
  const totalUsage = appliances.reduce(
    (total, item) =>
      total + calculateUsage(item.watts, item.hours),
    0
  )

  // Automatic bill units from appliance consumption
  const billUnits = totalUsage.toFixed(2)

  // Automatically calculate estimated bill
  const estimatedBill = Number(billUnits) * Number(rate)

  // Add appliance
  const addAppliance = async (e) => {
    e.preventDefault()

    if (
      !applianceName.trim() ||
      Number(watts) <= 0 ||
      Number(hours) <= 0 ||
      Number(hours) > 24
    ) {
      alert('Please enter valid appliance details!')
      return
    }

    try {
      const response = await fetch(`${API_URL}/appliances`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          name: applianceName.trim(),
          watts: Number(watts),
          hours: Number(hours)
        })
      })

      if (!response.ok) {
        throw new Error('Failed to add appliance')
      }

      const savedAppliance = await response.json()

      setAppliances((previous) => [...previous, savedAppliance])

      setApplianceName('')
      setWatts('')
      setHours('')

      alert('Appliance saved successfully!')
    } catch (error) {
      console.error('Add error:', error)
      alert('Could not save appliance. Check your backend.')
    }
  }

  // Delete appliance
  const deleteAppliance = async (id) => {
    try {
      const response = await fetch(`${API_URL}/appliances/${id}`, {
        method: 'DELETE'
      })

      if (!response.ok) {
        throw new Error('Failed to delete appliance')
      }

      setAppliances((previous) =>
        previous.filter((item) => item._id !== id)
      )

      alert('Appliance deleted successfully!')
    } catch (error) {
      console.error('Delete error:', error)
      alert('Could not delete appliance.')
    }
  }

  // Save electricity bill
  const saveBill = async () => {
    const units = Number(billUnits)
    const billRate = Number(rate)

    if (
      !Number.isFinite(units) ||
      units < 0 ||
      !Number.isFinite(billRate) ||
      billRate <= 0
    ) {
      alert('Please enter a valid electricity rate.')
      return
    }

    try {
      setSavingBill(true)

      const response = await fetch(`${API_URL}/bills`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          units,
          rate: billRate,
          amount: units * billRate
        })
      })

      if (!response.ok) {
        throw new Error('Could not save bill')
      }

      const savedBill = await response.json()

      setBillHistory((previous) => [savedBill, ...previous])

      alert('Bill saved successfully!')
    } catch (error) {
      console.error('Save bill error:', error)
      alert('Could not save bill. Please check your backend.')
    } finally {
      setSavingBill(false)
    }
  }

  return (
    <div className="app">

      {/* Sidebar */}
      <aside className="sidebar">
        <h2>⚡ SmartEnergy</h2>

        <nav>
          <a className="active" href="#">Dashboard</a>
          <a href="#monitoring">Energy Monitoring</a>
          <a href="#appliances">Appliances</a>
          <a href="#bill-calculator">Bill Calculator</a>
          <a href="#monthly-comparison">Monthly Comparison</a>
          <a href="#analytics">Analytics</a>
          <a href="#recommendations">Energy Recommendations</a>
          <a href="#carbon-footprint">Carbon Footprint</a>
          <a href="#alerts">Alerts & Notifications</a>
          <a href="#settings">Settings</a>
        </nav>
      </aside>

      <main className="main">

        {/* Dashboard Header */}
        <header>
          <div>
            <h1>Energy Dashboard</h1>
            <p>Monitor and manage your electricity consumption.</p>
          </div>

          <button onClick={onLogout}>Logout</button>
        </header>

        {/* Dashboard Cards */}
        <section className="cards">

          <div className="card">
            <h3>Today's Usage</h3>
            <h2>12.5 kWh</h2>
            <p>Electricity consumed today</p>
          </div>

          <div className="card">
            <h3>Monthly Usage</h3>
            <h2>{totalUsage.toFixed(2)} kWh</h2>
            <p>Calculated appliance usage</p>
          </div>

          <div className="card">
            <h3>Estimated Bill</h3>
            <h2>₹{estimatedBill.toFixed(2)}</h2>
            <p>Based on appliance consumption</p>
          </div>

          <div className="card">
            <h3>Energy Status</h3>
            <h2 className="normal">Normal</h2>
            <p>Sample status</p>
          </div>

        </section>

        {/* Energy Monitoring */}
        <section className="content" id="monitoring">

          <div className="panel">
            <h2>Energy Monitoring</h2>
            <EnergyChart appliances={appliances} />
          </div>

          <div className="panel">
            <h2>Energy Saving Tips</h2>
            <ul>
              <li>Switch off unused lights.</li>
              <li>Use energy-efficient appliances.</li>
              <li>Reduce unnecessary AC usage.</li>
              <li>Monitor daily electricity consumption.</li>
            </ul>
          </div>

        </section>

        {/* Appliance Management */}
        <section className="panel appliance-panel" id="appliances">

          <h2>Appliance Management</h2>
          <p>Add appliances and calculate their electricity consumption.</p>

          <form onSubmit={addAppliance} className="appliance-form">

            <input
              type="text"
              placeholder="Appliance name"
              value={applianceName}
              onChange={(e) => setApplianceName(e.target.value)}
              required
            />

            <input
              type="number"
              placeholder="Power (Watts)"
              value={watts}
              onChange={(e) => setWatts(e.target.value)}
              min="1"
              step="any"
              required
            />

            <input
              type="number"
              placeholder="Hours per day"
              value={hours}
              onChange={(e) => setHours(e.target.value)}
              min="0.1"
              max="24"
              step="any"
              required
            />

            <button type="submit">Add Appliance</button>

          </form>

          <h3>Appliance Energy Consumption</h3>

          {loading ? (
            <p>Loading appliances...</p>
          ) : appliances.length === 0 ? (
            <p>No appliances added yet.</p>
          ) : (
            appliances.map((item) => (

              <div className="appliance" key={item._id}>

                <div className="appliance-details">
                  <strong>{item.name}</strong>
                  <p>{item.watts} W × {item.hours} hours/day</p>
                </div>

                <strong>
                  {calculateUsage(item.watts, item.hours).toFixed(2)} kWh/month
                </strong>

                <button
                  type="button"
                  onClick={() => deleteAppliance(item._id)}
                >
                  Delete
                </button>

              </div>

            ))
          )}

          <div className="total-usage">
            <h3>Total Monthly Usage: {totalUsage.toFixed(2)} kWh</h3>
            <p>Automatically calculated from all appliances.</p>
          </div>

        </section>

        {/* Automatic Electricity Bill Calculator */}
        <section className="panel bill-panel" id="bill-calculator">

          <h2>Electricity Bill Calculator</h2>
          <p>Automatically calculate your estimated bill from appliance usage.</p>

          <div className="bill-form">

            <div>
              <label>Monthly Electricity Consumption (Units)</label>
              <input
                type="number"
                value={billUnits}
                readOnly
              />
            </div>

            <div>
              <label>Cost Per Unit (₹)</label>
              <input
                type="number"
                value={rate}
                onChange={(e) => setRate(e.target.value)}
                min="0.01"
                step="any"
                placeholder="Enter cost per unit"
              />
            </div>

          </div>

          <div className="bill-result">
            <p>Estimated Electricity Bill</p>
            <h2>₹{estimatedBill.toFixed(2)}</h2>
            <p>
              {billUnits} units × ₹{Number(rate).toFixed(2)}
            </p>
          </div>

          <button
            type="button"
            onClick={saveBill}
            disabled={savingBill}
          >
            {savingBill ? 'Saving...' : 'Save Bill'}
          </button>

          {/* Previous Bill History */}
          <div className="bill-history">
            <h3>Previous Bill History</h3>

            {billHistory.length === 0 ? (
              <p>No saved bills yet.</p>
            ) : (
              billHistory.map((bill) => (
                <div className="bill-history-item" key={bill._id}>

                  <p>
                    Date: {new Date(bill.date).toLocaleDateString()}
                  </p>

                  <p>
                    {Number(bill.units).toFixed(2)} units × ₹
                    {Number(bill.rate).toFixed(2)}
                  </p>

                  <strong>
                    ₹{Number(bill.amount).toFixed(2)}
                  </strong>

                </div>
              ))
            )}
          </div>

        </section>

        {/* Monthly Comparison */}
        <section className="panel" id="monthly-comparison">
          <MonthlyComparison bills={billHistory} />
        </section>

        {/* Analytics */}
        <section className="panel" id="analytics">
          <Analytics appliances={appliances} />
        </section>

        {/* Energy Recommendations */}
        <section className="panel" id="recommendations">
          <Recommendations appliances={appliances} />
        </section>

        {/* Carbon Footprint */}
        <section className="panel" id="carbon-footprint">
          <CarbonFootprint appliances={appliances} />
        </section>

        {/* Alerts connected to Settings */}
        <section className="panel" id="alerts">
          <Alerts
            totalUsage={totalUsage}
            appliances={appliances}
            limit={Number(usageLimit)}
            notifications={notifications}
          />
        </section>

        {/* Settings connected to Dashboard */}
        <section className="panel" id="settings">
          <Settings
            rate={rate}
            setRate={setRate}
            usageLimit={usageLimit}
            setUsageLimit={setUsageLimit}
            notifications={notifications}
            setNotifications={setNotifications}
          />
        </section>

      </main>
    </div>
  )
}

function App() {
  const [page, setPage] = useState('login')

  if (page === 'login') {
    return (
      <Login
        onLogin={() => setPage('dashboard')}
        onRegister={() => setPage('register')}
      />
    )
  }

  if (page === 'register') {
    return (
      <Register
        onRegister={() => setPage('login')}
        onLogin={() => setPage('login')}
      />
    )
  }

  return (
    <Dashboard onLogout={() => setPage('login')} />
  )
}

export default App
