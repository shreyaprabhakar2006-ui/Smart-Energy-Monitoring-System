
function Settings({
  rate,
  setRate,
  usageLimit,
  setUsageLimit,
  notifications,
  setNotifications
}) {
  const saveSettings = (e) => {
    e.preventDefault()

    if (
      Number(rate) <= 0 ||
      Number(usageLimit) <= 0 ||
      !Number.isFinite(Number(rate)) ||
      !Number.isFinite(Number(usageLimit))
    ) {
      alert('Please enter valid values!')
      return
    }

    localStorage.setItem('electricityRate', rate)
    localStorage.setItem('usageLimit', usageLimit)
    localStorage.setItem('notifications', String(notifications))

    alert('Settings saved successfully!')
  }

  return (
    <div className="settings-section">
      <h2>⚙️ Settings</h2>
      <p>Manage your energy monitoring preferences.</p>

      <form onSubmit={saveSettings}>
        <div>
          <label>Electricity Rate (₹ per unit)</label>
          <input
            type="number"
            min="0.01"
            step="any"
            value={rate}
            onChange={(e) => setRate(e.target.value)}
            required
          />
        </div>

        <div>
          <label>Monthly Usage Limit (kWh)</label>
          <input
            type="number"
            min="1"
            step="any"
            value={usageLimit}
            onChange={(e) => setUsageLimit(e.target.value)}
            required
          />
        </div>

        <div>
          <label>
            <input
              type="checkbox"
              checked={notifications}
              onChange={(e) => setNotifications(e.target.checked)}
            />
            Enable Energy Notifications
          </label>
        </div>

        <button type="submit">Save Settings</button>
      </form>
    </div>
  )
}

export default Settings
