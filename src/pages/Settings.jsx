
import { useState, useEffect } from 'react'

function Settings() {

  // Load profile details
  const [profile, setProfile] = useState(() => {
    return JSON.parse(localStorage.getItem('userProfile') || '{"name":"","email":""}')
  })

  // Load style preferences
  const [preferences, setPreferences] = useState(() => {
    return JSON.parse(
      localStorage.getItem('stylePreferences') ||
      '{"style":"Casual","color":"Black"}'
    )
  })

  const [currentPassword, setCurrentPassword] = useState('')
  const [newPassword, setNewPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [message, setMessage] = useState('')

  // Save profile and preferences
  useEffect(() => {
    localStorage.setItem('userProfile', JSON.stringify(profile))
  }, [profile])

  useEffect(() => {
    localStorage.setItem('stylePreferences', JSON.stringify(preferences))
  }, [preferences])

  // Update profile fields
  function handleProfileChange(e) {
    const { name, value } = e.target

    setProfile(prev => ({
      ...prev,
      [name]: value
    }))
  }

  // Update style preferences
  function handlePreferenceChange(e) {
    const { name, value } = e.target

    setPreferences(prev => ({
      ...prev,
      [name]: value
    }))
  }

  // Demo password validation
  function handlePasswordChange(e) {
    e.preventDefault()
    setMessage('')

    if (!currentPassword || !newPassword || !confirmPassword) {
      setMessage('Please fill in all password fields.')
      return
    }

    if (newPassword.length < 6) {
      setMessage('New password must contain at least 6 characters.')
      return
    }

    if (newPassword !== confirmPassword) {
      setMessage('New password and confirm password do not match.')
      return
    }

    setMessage('Password form validated. Real password changes require backend authentication.')

    setCurrentPassword('')
    setNewPassword('')
    setConfirmPassword('')
  }

  // Clear StyleMate data only
  function clearAppData() {
    const confirmClear = window.confirm(
      'Are you sure? This will delete your wardrobe, outfits, planner, wear history and settings.'
    )

    if (confirmClear) {
      const keys = [
        'myClothes',
        'myOutfits',
        'myWeeklyPlan',
        'wearLogs',
        'userProfile',
        'stylePreferences'
      ]

      keys.forEach(key => localStorage.removeItem(key))

      setProfile({ name: '', email: '' })
      setPreferences({ style: 'Casual', color: 'Black' })

      alert('StyleMate data cleared successfully!')
    }
  }

  return (
    <div className="page settings-page">

      <h1>Settings</h1>
      <p>Manage your profile and StyleMate preferences.</p>

      {/* Profile Section */}
      <section className="settings-section">

        <h2>Profile Details</h2>

        <div className="settings-form">

          <label>Full Name</label>
          <input
            type="text"
            name="name"
            value={profile.name}
            onChange={handleProfileChange}
            placeholder="Enter your name"
          />

          <label>Email Address</label>
          <input
            type="email"
            name="email"
            value={profile.email}
            onChange={handleProfileChange}
            placeholder="Enter your email"
          />

          <p className="settings-note">
            Your profile details are saved automatically.
          </p>

        </div>

      </section>

      {/* Style Preferences */}
      <section className="settings-section">

        <h2>Style Preferences</h2>

        <div className="settings-form">

          <label>Preferred Clothing Style</label>

          <select
            name="style"
            value={preferences.style}
            onChange={handlePreferenceChange}
          >
            <option value="Casual">Casual</option>
            <option value="Formal">Formal</option>
            <option value="Traditional">Traditional</option>
            <option value="Sporty">Sporty</option>
            <option value="Minimalist">Minimalist</option>
          </select>

          <label>Favorite Color</label>

          <select
            name="color"
            value={preferences.color}
            onChange={handlePreferenceChange}
          >
            <option value="Black">Black</option>
            <option value="White">White</option>
            <option value="Blue">Blue</option>
            <option value="Pink">Pink</option>
            <option value="Red">Red</option>
            <option value="Green">Green</option>
            <option value="Beige">Beige</option>
            <option value="Brown">Brown</option>
          </select>

        </div>

      </section>

      {/* Change Password */}
      <section className="settings-section">

        <h2>Change Password</h2>

        <form className="settings-form" onSubmit={handlePasswordChange}>

          <label>Current Password</label>
          <input
            type="password"
            value={currentPassword}
            onChange={e => setCurrentPassword(e.target.value)}
            placeholder="Enter current password"
          />

          <label>New Password</label>
          <input
            type="password"
            value={newPassword}
            onChange={e => setNewPassword(e.target.value)}
            placeholder="Enter new password"
          />

          <label>Confirm New Password</label>
          <input
            type="password"
            value={confirmPassword}
            onChange={e => setConfirmPassword(e.target.value)}
            placeholder="Confirm new password"
          />

          <button type="submit" className="add-button">
            Update Password
          </button>

          {message && <p className="settings-message">{message}</p>}

        </form>

      </section>

      {/* Clear Data */}
      <section className="settings-section danger-section">

        <h2>Storage Management</h2>

        <p>
          Clear your StyleMate data, including clothing items,
          saved outfits, weekly plans and wear history.
        </p>

        <button
          className="clear-data-button"
          onClick={clearAppData}
        >
          Clear All StyleMate Data
        </button>

      </section>

    </div>
  )
}

export default Settings
