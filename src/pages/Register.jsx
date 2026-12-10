
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

async function hashPassword(password) {
  const data = new TextEncoder().encode(password)
  const hash = await crypto.subtle.digest('SHA-256', data)

  return Array.from(new Uint8Array(hash))
    .map(byte => byte.toString(16).padStart(2, '0'))
    .join('')
}

function Register() {
  const navigate = useNavigate()

  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [message, setMessage] = useState('')

  async function handleRegister(e) {
    e.preventDefault()
    setMessage('')

    if (!name.trim() || !email.trim() || !password || !confirmPassword) {
      setMessage('Please fill in all fields.')
      return
    }

    if (password.length < 6) {
      setMessage('Password must contain at least 6 characters.')
      return
    }

    if (password !== confirmPassword) {
      setMessage('Passwords do not match.')
      return
    }

    try {
      const existingAccount = localStorage.getItem('styleMateAccount')

      if (existingAccount) {
        setMessage('An account already exists in this demo. Please login.')
        return
      }

      const passwordHash = await hashPassword(password)

      const account = {
        name: name.trim(),
        email: email.trim().toLowerCase(),
        passwordHash
      }

      localStorage.setItem('styleMateAccount', JSON.stringify(account))
      localStorage.setItem('userProfile', JSON.stringify({
        name: account.name,
        email: account.email
      }))

      sessionStorage.setItem('styleMateLoggedIn', 'true')

      navigate('/')
    } catch {
      setMessage('Registration failed. Please try again.')
    }
  }

  return (
    <div className="auth-page">
      <form className="auth-card" onSubmit={handleRegister}>
        <h1>StyleMate</h1>
        <p>Create your account</p>

        <label>Full Name</label>
        <input
          type="text"
          value={name}
          onChange={e => setName(e.target.value)}
          placeholder="Enter your name"
        />

        <label>Email Address</label>
        <input
          type="email"
          value={email}
          onChange={e => setEmail(e.target.value)}
          placeholder="Enter your email"
        />

        <label>Password</label>
        <input
          type="password"
          value={password}
          onChange={e => setPassword(e.target.value)}
          placeholder="Create a password"
        />

        <label>Confirm Password</label>
        <input
          type="password"
          value={confirmPassword}
          onChange={e => setConfirmPassword(e.target.value)}
          placeholder="Confirm your password"
        />

        {message && <p className="auth-message">{message}</p>}

        <button type="submit" className="auth-button">
          Create Account
        </button>

        <p className="auth-switch">
          Already have an account? <Link to="/login">Login</Link>
        </p>
      </form>
    </div>
  )
}

export default Register
