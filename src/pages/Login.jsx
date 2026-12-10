
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

async function hashPassword(password) {
  const data = new TextEncoder().encode(password)
  const hash = await crypto.subtle.digest('SHA-256', data)

  return Array.from(new Uint8Array(hash))
    .map(byte => byte.toString(16).padStart(2, '0'))
    .join('')
}

function Login() {
  const navigate = useNavigate()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [message, setMessage] = useState('')

  async function handleLogin(e) {
    e.preventDefault()
    setMessage('')

    if (!email.trim() || !password) {
      setMessage('Please enter your email and password.')
      return
    }

    try {
      const savedAccount = localStorage.getItem('styleMateAccount')

      if (!savedAccount) {
        setMessage('No account found. Please register first.')
        return
      }

      const account = JSON.parse(savedAccount)
      const enteredHash = await hashPassword(password)

      if (
        email.trim().toLowerCase() !== account.email ||
        enteredHash !== account.passwordHash
      ) {
        setMessage('Invalid email or password.')
        return
      }

      sessionStorage.setItem('styleMateLoggedIn', 'true')

      localStorage.setItem('userProfile', JSON.stringify({
        name: account.name,
        email: account.email
      }))

      navigate('/')
    } catch {
      setMessage('Login failed. Please try again.')
    }
  }

  return (
    <div className="auth-page">
      <form className="auth-card" onSubmit={handleLogin}>
        <h1>StyleMate</h1>
        <p>Welcome back! Login to continue.</p>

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
          placeholder="Enter your password"
        />

        {message && <p className="auth-message">{message}</p>}

        <button type="submit" className="auth-button">
          Login
        </button>

        <p className="auth-switch">
          Don't have an account? <Link to="/register">Register</Link>
        </p>
      </form>
    </div>
  )
}

export default Login
