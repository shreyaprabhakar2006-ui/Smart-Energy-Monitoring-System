
function CarbonFootprint({ appliances = [] }) {
  const emissionFactor = 0.7

  const monthlyUsage = appliances.reduce((total, item) => {
    return total + (Number(item.watts) * Number(item.hours) * 30) / 1000
  }, 0)

  const carbonEmission = monthlyUsage * emissionFactor

  return (
    <div className="carbon-section">
      <h2>🌱 Carbon Footprint Calculator</h2>

      <p>Estimated environmental impact of your electricity usage.</p>

      <div className="carbon-card">
        <h3>Monthly Electricity Usage</h3>
        <h2>{monthlyUsage.toFixed(2)} kWh</h2>
      </div>

      <div className="carbon-card">
        <h3>Estimated CO₂ Emissions</h3>
        <h2>{carbonEmission.toFixed(2)} kg CO₂</h2>
      </div>

      <p>
        💡 Tip: Switch off unused appliances to reduce electricity
        consumption and your carbon footprint.
      </p>

      <small>
        Calculation uses an illustrative emission factor of
        {` ${emissionFactor} kg CO₂/kWh.`}
      </small>
    </div>
  )
}

export default CarbonFootprint
