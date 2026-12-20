
function Alerts({
  totalUsage = 0,
  appliances = [],
  limit = 200,
  notifications = true
}) {
  const isHighUsage = totalUsage > limit

  const highUsageAppliances = appliances.filter(
    (item) => (item.watts * item.hours * 30) / 1000 > 50
  )

  return (
    <div className="alerts-section">
      <h2>Energy Alerts & Notifications</h2>
      <p>Monitor your electricity usage and receive alerts.</p>

      {!notifications ? (
        <div className="alert-box">
          <h3>🔕 Notifications Disabled</h3>
          <p>
            Enable notifications in Settings to view energy alerts.
          </p>
        </div>
      ) : (
        <>
          <div className={`alert-box ${isHighUsage ? 'warning' : 'success'}`}>
            <h3>
              {isHighUsage
                ? '⚠️ High Energy Consumption!'
                : '✅ Normal Energy Usage'}
            </h3>

            <p>
              {isHighUsage
                ? `Your monthly usage is ${totalUsage.toFixed(2)} kWh. Please reduce electricity consumption.`
                : `Your monthly usage is ${totalUsage.toFixed(2)} kWh. Your consumption is within the limit.`}
            </p>

            <p>Monthly Usage Limit: {limit} kWh</p>
          </div>

          <div className="alert-box">
            <h3>💡 Energy Saving Reminder</h3>
            <p>Switch off appliances when they are not in use.</p>
          </div>

          <div className="alert-box">
            <h3>🔌 Appliance Alerts</h3>

            {highUsageAppliances.length > 0 ? (
              highUsageAppliances.map((item) => (
                <p key={item._id}>
                  ⚠️ {item.name} uses more than 50 kWh per month.
                </p>
              ))
            ) : (
              <p>All appliances are within the usage limit.</p>
            )}
          </div>
        </>
      )}
    </div>
  )
}

export default Alerts
