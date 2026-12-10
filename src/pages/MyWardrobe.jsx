
import { useState, useEffect } from 'react'

function MyWardrobe() {

  const [clothes, setClothes] = useState(() => {
    const savedClothes = localStorage.getItem('myClothes')
    return savedClothes ? JSON.parse(savedClothes) : []
  })

  const [name, setName] = useState('')
  const [category, setCategory] = useState('')
  const [image, setImage] = useState('')

  // New states
  const [search, setSearch] = useState('')
  const [filterCategory, setFilterCategory] = useState('All')
  const [sortOrder, setSortOrder] = useState('default')

  useEffect(() => {
    localStorage.setItem('myClothes', JSON.stringify(clothes))
  }, [clothes])

  function handleImageChange(e) {
    const file = e.target.files[0]

    if (file) {
      const reader = new FileReader()

      reader.onloadend = () => {
        setImage(reader.result)
      }

      reader.readAsDataURL(file)
    }
  }

  function addClothing(e) {
    e.preventDefault()

    if (!name || !category || !image) {
      alert('Please fill all fields and upload an image')
      return
    }

    const newClothing = {
      id: Date.now(),
      name: name,
      category: category,
      image: image
    }

    setClothes([...clothes, newClothing])

    setName('')
    setCategory('')
    setImage('')
    e.target.reset()
  }

  function deleteClothing(id) {
    const updatedClothes = clothes.filter(
      (item) => item.id !== id
    )

    setClothes(updatedClothes)
  }

  // Search, filter and sort
  const filteredClothes = clothes
    .filter((item) =>
      item.name.toLowerCase().includes(search.toLowerCase())
    )
    .filter((item) =>
      filterCategory === 'All' || item.category === filterCategory
    )
    .sort((a, b) => {
      if (sortOrder === 'A-Z') {
        return a.name.localeCompare(b.name)
      }

      if (sortOrder === 'Z-A') {
        return b.name.localeCompare(a.name)
      }

      return 0
    })

  return (
    <div className="page">

      <h1>My Wardrobe</h1>
      <p>Manage all your clothing items in one place.</p>

      <form className="clothing-form" onSubmit={addClothing}>

        <input
          type="text"
          placeholder="Clothing name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          <option value="">Select Category</option>
          <option value="Tops">Tops</option>
          <option value="Bottoms">Bottoms</option>
          <option value="Dresses">Dresses</option>
          <option value="Shoes">Shoes</option>
          <option value="Accessories">Accessories</option>
        </select>

        <input
          type="file"
          accept="image/*"
          onChange={handleImageChange}
        />

        {image && (
          <img
            src={image}
            alt="Clothing preview"
            className="image-preview"
          />
        )}

        <button type="submit" className="add-button">
          + Add Clothing
        </button>

      </form>

      <h2 className="wardrobe-heading">
        My Clothing Collection ({clothes.length})
      </h2>

      {/* Search, Filter and Sort */}
      <div className="wardrobe-controls">

        <input
          type="text"
          placeholder="Search clothing..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          value={filterCategory}
          onChange={(e) => setFilterCategory(e.target.value)}
        >
          <option value="All">All Categories</option>
          <option value="Tops">Tops</option>
          <option value="Bottoms">Bottoms</option>
          <option value="Dresses">Dresses</option>
          <option value="Shoes">Shoes</option>
          <option value="Accessories">Accessories</option>
        </select>

        <select
          value={sortOrder}
          onChange={(e) => setSortOrder(e.target.value)}
        >
          <option value="default">Default Order</option>
          <option value="A-Z">Name: A to Z</option>
          <option value="Z-A">Name: Z to A</option>
        </select>

      </div>

      <div className="clothing-grid">

        {filteredClothes.map((item) => (
          <div className="clothing-card" key={item.id}>

            <img src={item.image} alt={item.name} />

            <h3>{item.name}</h3>
            <p>{item.category}</p>

            <button
              className="delete-button"
              onClick={() => deleteClothing(item.id)}
            >
              Delete
            </button>

          </div>
        ))}

        {filteredClothes.length === 0 && (
          <p>No matching clothing items found.</p>
        )}

      </div>

    </div>
  )
}

export default MyWardrobe
