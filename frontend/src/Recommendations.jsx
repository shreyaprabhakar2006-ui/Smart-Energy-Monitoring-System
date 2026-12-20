
function Recommendations({ appliances = [] }) {
  const getRecommendation = (item) => {
    const dailyUsage = (item.watts * item.hours) / 1000
    const monthlyUsage = dailyUsage * 30

    if (item.name.toLowerCase().includes('air conditioner')) {
      return 'Set the AC temperature around 24–26°C and reduce unnecessary usage.'
    }

    if (item.name.toLowerCase().includes('refrigerator')) {
      return 'Avoid opening the refrigerator frequently and maintain proper cooling.'
    }

    if (item.name.toLowerCase().includes('light')) {
      return 'Switch off unused lights and consider energy-efficient LED bulbs.'
    }

    if (item.name.toLowerCase().includes('fan')) {
      return 'Switch off fans when leaving the room and use suitable speed settings.'
    }

    if (monthlyUsage > 50) {
      return 'Consider reducing daily usage or choosing an energy-efficient model.'
    }

    return 'Switch off this appliance when not in use to save electricity.'
  }

  return (
    <div className="recommendations-section">
      <h2>💡 Energy Saving Recommendations</h2>

      <p>
        Personalized suggestions based on your appliance usage.
      </p>

      {appliances.length === 0 ? (
        <p>Add appliances to receive recommendations.</p>
      ) : (
        appliances.map((item) => (
          <div className="recommendation-card" key={item._id}>
            <h3>{item.name}</h3>

            <p>
              Daily Usage: {((item.watts * item.hours) / 1000).toFixed(2)} kWh
            </p>

            <p>
              Monthly Usage: {((item.watts * item.hours * 30) / 1000).toFixed(2)} kWh
            </p>

            <p>
              💡 {getRecommendation(item)}
            </p>
          </div>
        ))
      )}
    </div>
  )
}

export default Recommendations
