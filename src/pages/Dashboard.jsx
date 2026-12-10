
import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'

function Dashboard() {

  const [clothes, setClothes] = useState([])
  const [outfits, setOutfits] = useState([])
  const [weeklyPlan, setWeeklyPlan] = useState({})

  // Read actual data from Local Storage
  useEffect(() => {
    function loadDashboardData() {
      setClothes(JSON.parse(localStorage.getItem('myClothes') || '[]'))
      setOutfits(JSON.parse(localStorage.getItem('myOutfits') || '[]'))
      setWeeklyPlan(JSON.parse(localStorage.getItem('myWeeklyPlan') || '{}'))
    }

    loadDashboardData()

    // Refresh data when navigating back to Dashboard
    window.addEventListener('focus', loadDashboardData)

    return () => {
      window.removeEventListener('focus', loadDashboardData)
    }
  }, [])

  const favoriteOutfits = outfits.filter(outfit => outfit.favorite)

  const plannedDays = Object.values(weeklyPlan).filter(
    outfitId => outfitId !== '' && outfitId !== null
  ).length

  const recentClothes = [...clothes]
    .sort((a, b) => b.id - a.id)
    .slice(0, 4)

  return (
    <div className="page dashboard-page">

      <div className="dashboard-heading">
        <div>
          <h1>Welcome to StyleMate!</h1>
          <p>Your wardrobe, your style, your everyday inspiration.</p>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="stats-container">

        <div className="stat-card">
          <h3>Total Clothing Items</h3>
          <h2>{clothes.length}</h2>
        </div>

        <div className="stat-card">
          <h3>Saved Outfits</h3>
          <h2>{outfits.length}</h2>
        </div>

        <div className="stat-card">
          <h3>Favorite Outfits</h3>
          <h2>{favoriteOutfits.length}</h2>
        </div>

        <div className="stat-card">
          <h3>Planned Days</h3>
          <h2>{plannedDays}/7</h2>
        </div>

      </div>

      {/* Quick Actions */}
      <section className="dashboard-section">

        <h2>Quick Actions</h2>

        <div className="quick-actions">

          <Link to="/wardrobe" className="quick-action-card">
            <span>＋</span>
            <h3>Add Clothing</h3>
            <p>Organize your wardrobe</p>
          </Link>

          <Link to="/outfit-creator" className="quick-action-card">
            <span>✦</span>
            <h3>Create Outfit</h3>
            <p>Build a new look</p>
          </Link>

          <Link to="/weekly-planner" className="quick-action-card">
            <span>▦</span>
            <h3>Plan Your Week</h3>
            <p>Organize your outfits</p>
          </Link>

          <Link to="/wear-tracker" className="quick-action-card">
            <span>✓</span>
            <h3>Track Usage</h3>
            <p>Monitor your clothing</p>
          </Link>

        </div>

      </section>

      {/* Recently Added */}
      <section className="dashboard-section">

        <h2>Recently Added Clothing</h2>

        <div className="recent-clothes-grid">

          {recentClothes.map(item => (

            <div className="recent-clothing-card" key={item.id}>

              <img src={item.image} alt={item.name} />

              <div>
                <h3>{item.name}</h3>
                <p>{item.category}</p>
              </div>

            </div>

          ))}

          {recentClothes.length === 0 && (
            <p>No clothing added yet. Start building your wardrobe!</p>
          )}

        </div>

      </section>

      {/* Favorite Outfits */}
      <section className="dashboard-section">

        <div className="section-heading">
          <h2>Your Favorite Outfits</h2>
          <Link to="/favorites">View All</Link>
        </div>

        <div className="dashboard-favorites">

          {favoriteOutfits.slice(0, 3).map(outfit => {

            const outfitIds = [
              outfit.dress,
              outfit.top,
              outfit.bottom,
              outfit.shoes,
              ...(outfit.accessories || [])
            ].filter(Boolean)

            const outfitImages = outfitIds.map(id =>
              clothes.find(item => item.id === id)
            ).filter(Boolean)

            return (
              <div className="dashboard-outfit-card" key={outfit.id}>

                <div className="dashboard-outfit-images">
                  {outfitImages.map(item => (
                    <img
                      key={item.id}
                      src={item.image}
                      alt={item.name}
                    />
                  ))}
                </div>

                <p>{outfitImages.length} clothing items</p>

              </div>
            )
          })}

          {favoriteOutfits.length === 0 && (
            <p>No favorite outfits yet. Save an outfit as a favorite!</p>
          )}

        </div>

      </section>

    </div>
  )
}

export default Dashboard
