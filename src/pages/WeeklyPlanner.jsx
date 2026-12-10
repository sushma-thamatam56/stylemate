
import { useState, useEffect } from 'react'

function WeeklyPlanner() {

  const days = [
    'Monday',
    'Tuesday',
    'Wednesday',
    'Thursday',
    'Friday',
    'Saturday',
    'Sunday'
  ]

  // Get saved outfits
  const [outfits] = useState(() => {
    const saved = localStorage.getItem('myOutfits')
    return saved ? JSON.parse(saved) : []
  })

  // Get weekly plan
  const [weeklyPlan, setWeeklyPlan] = useState(() => {
    const saved = localStorage.getItem('myWeeklyPlan')
    return saved ? JSON.parse(saved) : {}
  })

  // Save weekly plan
  useEffect(() => {
    localStorage.setItem('myWeeklyPlan', JSON.stringify(weeklyPlan))
  }, [weeklyPlan])

  // Get clothing items
  const clothes = JSON.parse(
    localStorage.getItem('myClothes') || '[]'
  )

  function getClothing(id) {
    return clothes.find(item => item.id === Number(id))
  }

  // Assign outfit to a day
  function assignOutfit(day, outfitId) {
    setWeeklyPlan(prev => ({
      ...prev,
      [day]: outfitId
    }))
  }

  // Remove planned outfit
  function removeOutfit(day) {
    setWeeklyPlan(prev => {
      const updated = { ...prev }
      delete updated[day]
      return updated
    })
  }

  // Get outfit by ID
  function getOutfit(id) {
    return outfits.find(item => item.id === Number(id))
  }

  return (
    <div className="page">

      <h1>Weekly Planner</h1>
      <p>Plan your outfits for the entire week.</p>

      <div className="planner-summary">
        <h3>Weekly Progress</h3>
        <h2>
          {Object.keys(weeklyPlan).length} / 7 Days Planned
        </h2>
        <div className="progress-bar">
          <div
            className="progress-fill"
            style={{
              width: `${(Object.keys(weeklyPlan).length / 7) * 100}%`
            }}
          ></div>
        </div>
      </div>

      <div className="weekly-planner-grid">

        {days.map(day => {

          const selectedOutfit = getOutfit(weeklyPlan[day])

          return (
            <div className="planner-day-card" key={day}>

              <h2>{day}</h2>

              <select
                value={weeklyPlan[day] || ''}
                onChange={e => assignOutfit(day, e.target.value)}
              >
                <option value="">Choose an Outfit</option>

                {outfits.map(outfit => (
                  <option key={outfit.id} value={outfit.id}>
                    Outfit #{outfit.id}
                  </option>
                ))}

              </select>

              {selectedOutfit ? (

                <div className="planned-outfit">

                  <div className="planned-outfit-images">

                    {[
                      selectedOutfit.top,
                      selectedOutfit.bottom,
                      selectedOutfit.dress,
                      selectedOutfit.shoes,
                      ...selectedOutfit.accessories
                    ].filter(Boolean).map(id => {

                      const item = getClothing(id)

                      if (!item) return null

                      return (
                        <div key={id}>
                          <img src={item.image} alt={item.name} />
                          <p>{item.name}</p>
                        </div>
                      )
                    })}

                  </div>

                  <button
                    className="delete-button"
                    onClick={() => removeOutfit(day)}
                  >
                    Remove Outfit
                  </button>

                </div>

              ) : (

                <p className="not-planned">
                  No outfit planned
                </p>

              )}

            </div>
          )
        })}

      </div>

      {outfits.length === 0 && (
        <p className="planner-message">
          No saved outfits available. Create outfits first!
        </p>
      )}

    </div>
  )
}

export default WeeklyPlanner
