
import { useState, useEffect } from 'react'

function Favorites() {

  const [favorites, setFavorites] = useState(() => {
    const saved = localStorage.getItem('myOutfits')
    const outfits = saved ? JSON.parse(saved) : []

    return outfits.filter(outfit => outfit.favorite)
  })

  useEffect(() => {
    function loadFavorites() {
      const saved = localStorage.getItem('myOutfits')
      const outfits = saved ? JSON.parse(saved) : []

      setFavorites(outfits.filter(outfit => outfit.favorite))
    }

    window.addEventListener('storage', loadFavorites)

    return () => {
      window.removeEventListener('storage', loadFavorites)
    }
  }, [])

  const clothes = JSON.parse(
    localStorage.getItem('myClothes') || '[]'
  )

  function getClothing(id) {
    return clothes.find(item => item.id === Number(id))
  }

  function removeFavorite(id) {
    const saved = JSON.parse(
      localStorage.getItem('myOutfits') || '[]'
    )

    const updated = saved.map(outfit =>
      outfit.id === id
        ? { ...outfit, favorite: false }
        : outfit
    )

    localStorage.setItem('myOutfits', JSON.stringify(updated))

    setFavorites(updated.filter(outfit => outfit.favorite))
  }

  return (
    <div className="page">

      <h1>My Favorites ♥</h1>
      <p>All your favorite outfit combinations in one place.</p>

      <div className="saved-outfits-grid">

        {favorites.map(outfit => {

          const itemIds = [
            outfit.top,
            outfit.bottom,
            outfit.dress,
            outfit.shoes,
            ...outfit.accessories
          ].filter(Boolean)

          return (
            <div className="saved-outfit-card" key={outfit.id}>

              <div className="saved-outfit-images">

                {itemIds.map(id => {
                  const item = getClothing(id)

                  if (!item) return null

                  return (
                    <div className="preview-item" key={id}>
                      <img src={item.image} alt={item.name} />
                      <p>{item.name}</p>
                    </div>
                  )
                })}

              </div>

              <button
                className="favorite-button"
                onClick={() => removeFavorite(outfit.id)}
              >
                ♥ Remove from Favorites
              </button>

            </div>
          )
        })}

        {favorites.length === 0 && (
          <p>No favorite outfits yet. Add outfits to your favorites!</p>
        )}

      </div>

    </div>
  )
}

export default Favorites
