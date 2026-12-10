
import { useState, useEffect } from 'react'

function OutfitCreator() {

  const [clothes] = useState(() => {
    const saved = localStorage.getItem('myClothes')
    return saved ? JSON.parse(saved) : []
  })

  const [outfits, setOutfits] = useState(() => {
    const saved = localStorage.getItem('myOutfits')
    return saved ? JSON.parse(saved) : []
  })

  const [top, setTop] = useState('')
  const [bottom, setBottom] = useState('')
  const [dress, setDress] = useState('')
  const [shoes, setShoes] = useState('')
  const [accessories, setAccessories] = useState([])

  useEffect(() => {
    localStorage.setItem('myOutfits', JSON.stringify(outfits))
  }, [outfits])

  const tops = clothes.filter(item => item.category === 'Tops')
  const bottoms = clothes.filter(item => item.category === 'Bottoms')
  const dresses = clothes.filter(item => item.category === 'Dresses')
  const shoeItems = clothes.filter(item => item.category === 'Shoes')
  const accessoryItems = clothes.filter(item => item.category === 'Accessories')

  // Find clothing item using its ID
  function getClothing(id) {
    return clothes.find(item => item.id === Number(id))
  }

  // Generate a meaningful outfit name
  function generateOutfitName(outfit) {
    const mainItems = outfit.dress
      ? [getClothing(outfit.dress)]
      : [getClothing(outfit.top), getClothing(outfit.bottom)]

    const names = mainItems
      .filter(Boolean)
      .map(item => item.name)

    return names.length > 0
      ? names.join(' + ')
      : 'My Outfit'
  }

  // Handle accessory selection
  function handleAccessory(id) {
    setAccessories(prev =>
      prev.includes(id)
        ? prev.filter(item => item !== id)
        : [...prev, id]
    )
  }

  // Save outfit
  function saveOutfit() {

    if (!dress && (!top || !bottom)) {
      alert('Select a dress OR select both a top and bottom')
      return
    }

    const newOutfit = {
      id: Date.now(),
      top: dress ? null : top,
      bottom: dress ? null : bottom,
      dress: dress || null,
      shoes,
      accessories,
      favorite: false
    }

    newOutfit.name = generateOutfitName(newOutfit)

    setOutfits(prev => [...prev, newOutfit])

    setTop('')
    setBottom('')
    setDress('')
    setShoes('')
    setAccessories([])

    alert(`"${newOutfit.name}" saved successfully!`)
  }

  // Delete outfit
  function deleteOutfit(id) {
    setOutfits(prev => prev.filter(item => item.id !== id))
  }

  // Toggle favorite
  function toggleFavorite(id) {
    setOutfits(prev =>
      prev.map(item =>
        item.id === id
          ? { ...item, favorite: !item.favorite }
          : item
      )
    )
  }

  // Preview component
  function ClothingPreview({ id }) {
    const item = getClothing(id)

    if (!item) return null

    return (
      <div className="preview-item">
        <img src={item.image} alt={item.name} />
        <p>{item.name}</p>
      </div>
    )
  }

  return (
    <div className="page">

      <h1>Outfit Creator</h1>
      <p>Create beautiful outfit combinations using your wardrobe.</p>

      <div className="outfit-creator-container">

        <div className="outfit-selection">

          <h2>Select Your Clothing</h2>

          <label>Choose a Top</label>
          <select
            value={top}
            onChange={e => {
              setTop(e.target.value)
              if (e.target.value) setDress('')
            }}
          >
            <option value="">Select Top</option>
            {tops.map(item => (
              <option key={item.id} value={item.id}>
                {item.name}
              </option>
            ))}
          </select>

          <label>Choose a Bottom</label>
          <select
            value={bottom}
            onChange={e => {
              setBottom(e.target.value)
              if (e.target.value) setDress('')
            }}
          >
            <option value="">Select Bottom</option>
            {bottoms.map(item => (
              <option key={item.id} value={item.id}>
                {item.name}
              </option>
            ))}
          </select>

          <div className="or-divider">OR</div>

          <label>Choose a Dress</label>
          <select
            value={dress}
            onChange={e => {
              setDress(e.target.value)
              if (e.target.value) {
                setTop('')
                setBottom('')
              }
            }}
          >
            <option value="">Select Dress</option>
            {dresses.map(item => (
              <option key={item.id} value={item.id}>
                {item.name}
              </option>
            ))}
          </select>

          <label>Choose Shoes (Optional)</label>
          <select
            value={shoes}
            onChange={e => setShoes(e.target.value)}
          >
            <option value="">Select Shoes</option>
            {shoeItems.map(item => (
              <option key={item.id} value={item.id}>
                {item.name}
              </option>
            ))}
          </select>

          <label>Choose Accessories (Optional)</label>

          <div className="accessory-list">
            {accessoryItems.map(item => (
              <label key={item.id} className="accessory-option">
                <input
                  type="checkbox"
                  checked={accessories.includes(item.id)}
                  onChange={() => handleAccessory(item.id)}
                />
                {item.name}
              </label>
            ))}

            {accessoryItems.length === 0 && (
              <p>No accessories in your wardrobe yet.</p>
            )}
          </div>

          <button className="add-button" onClick={saveOutfit}>
            Save Outfit
          </button>

        </div>

        <div className="outfit-preview">

          <h2>Outfit Preview</h2>

          <div className="preview-grid">
            <ClothingPreview id={top} />
            <ClothingPreview id={bottom} />
            <ClothingPreview id={dress} />
            <ClothingPreview id={shoes} />

            {accessories.map(id => (
              <ClothingPreview key={id} id={id} />
            ))}
          </div>

          {!top && !bottom && !dress && !shoes && accessories.length === 0 && (
            <p className="empty-preview">
              Select your clothing to see your outfit here.
            </p>
          )}

        </div>

      </div>

      <h2 className="saved-outfits-heading">My Saved Outfits</h2>

      <div className="saved-outfits-grid">

        {outfits.map(outfit => {

          const itemIds = [
            outfit.top,
            outfit.bottom,
            outfit.dress,
            outfit.shoes,
            ...outfit.accessories
          ].filter(Boolean)

          return (
            <div className="saved-outfit-card" key={outfit.id}>

              <h3 className="saved-outfit-name">
                {outfit.name || generateOutfitName(outfit)}
              </h3>

              <div className="saved-outfit-images">
                {itemIds.map(id => (
                  <ClothingPreview key={id} id={id} />
                ))}
              </div>

              <div className="saved-outfit-actions">

                <button
                  className="favorite-button"
                  onClick={() => toggleFavorite(outfit.id)}
                >
                  {outfit.favorite ? '♥ Favorite' : '♡ Add Favorite'}
                </button>

                <button
                  className="delete-button"
                  onClick={() => deleteOutfit(outfit.id)}
                >
                  Delete
                </button>

              </div>

            </div>
          )
        })}

        {outfits.length === 0 && (
          <p>No saved outfits yet. Create your first outfit!</p>
        )}

      </div>

    </div>
  )
}

export default OutfitCreator
