
import { useState, useEffect } from 'react'

function WearTracker() {

  const [clothes] = useState(() => {
    return JSON.parse(localStorage.getItem('myClothes') || '[]')
  })

  const [wearLogs, setWearLogs] = useState(() => {
    return JSON.parse(localStorage.getItem('wearLogs') || '[]')
  })

  useEffect(() => {
    localStorage.setItem('wearLogs', JSON.stringify(wearLogs))
  }, [wearLogs])

  // Mark clothing as worn
  function markAsWorn(clothingId) {
    const newLog = {
      id: Date.now(),
      clothingId: clothingId,
      date: new Date().toLocaleDateString('en-CA')
    }

    setWearLogs(prev => [...prev, newLog])
  }

  // Count how many times an item was worn
  function getWearCount(id) {
    return wearLogs.filter(log => log.clothingId === id).length
  }

  // Get last worn date
  function getLastWorn(id) {
    const logs = wearLogs
      .filter(log => log.clothingId === id)
      .sort((a, b) => b.date.localeCompare(a.date))

    return logs.length > 0 ? logs[0].date : 'Not worn yet'
  }

  // Items that have been worn
  const wornItems = clothes.filter(
    item => getWearCount(item.id) > 0
  )

  // Most worn item
  const mostWorn = wornItems.length > 0
    ? wornItems.reduce((best, item) =>
        getWearCount(item.id) > getWearCount(best.id)
          ? item
          : best
      )
    : null

  // Least worn item
  const leastWorn = wornItems.length > 0
    ? wornItems.reduce((least, item) =>
        getWearCount(item.id) < getWearCount(least.id)
          ? item
          : least
      )
    : null

  return (
    <div className="page">

      <h1>Wear Tracker</h1>
      <p>Track how often you wear your clothing.</p>

      <div className="stats-container">

        <div className="stat-card">
          <h3>Total Items Worn</h3>
          <h2>{wornItems.length}</h2>
        </div>

        <div className="stat-card">
          <h3>Total Wear Records</h3>
          <h2>{wearLogs.length}</h2>
        </div>

        <div className="stat-card">
          <h3>Most Worn Item</h3>
          <h2>{mostWorn ? mostWorn.name : '-'}</h2>
        </div>

        <div className="stat-card">
          <h3>Least Worn Item</h3>
          <h2>{leastWorn ? leastWorn.name : '-'}</h2>
        </div>

      </div>

      <h2 className="tracker-heading">My Clothing Usage</h2>

      <div className="tracker-grid">

        {clothes.map(item => (

          <div className="tracker-card" key={item.id}>

            <img src={item.image} alt={item.name} />

            <h3>{item.name}</h3>
            <p>{item.category}</p>

            <div className="usage-info">
              <p>
                <strong>Times Worn:</strong> {getWearCount(item.id)}
              </p>

              <p>
                <strong>Last Worn:</strong> {getLastWorn(item.id)}
              </p>
            </div>

            <button
              className="add-button"
              onClick={() => markAsWorn(item.id)}
            >
              ✓ Mark as Worn
            </button>

          </div>

        ))}

        {clothes.length === 0 && (
          <p>No clothing items available.</p>
        )}

      </div>

      <h2 className="tracker-heading">Wear History</h2>

      <div className="wear-history">

        {[...wearLogs].reverse().map(log => {

          const item = clothes.find(
            clothing => clothing.id === log.clothingId
          )

          if (!item) return null

          return (
            <div className="history-item" key={log.id}>

              <img src={item.image} alt={item.name} />

              <div>
                <h3>{item.name}</h3>
                <p>{log.date}</p>
              </div>

            </div>
          )
        })}

        {wearLogs.length === 0 && (
          <p>No wear history available yet.</p>
        )}

      </div>

    </div>
  )
}

export default WearTracker
