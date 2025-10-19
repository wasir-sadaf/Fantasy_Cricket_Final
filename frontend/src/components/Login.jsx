import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import './Login.css'

function Login({ onLogin }) {
  const navigate = useNavigate()
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  })
  const [errors, setErrors] = useState({})
  const [apiError, setApiError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const validate = () => {
    const newErrors = {}
    
    if (!formData.email) newErrors.email = 'Email is required'
    else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'Email is invalid'
    
    if (!formData.password) newErrors.password = 'Password is required'
    
    return newErrors
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setApiError('')
    const validationErrors = validate()
    
    if (Object.keys(validationErrors).length === 0) {
      setLoading(true)
      try {
        const res = await fetch("http://localhost:3000/api/auth/login", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            email: formData.email,
            password: formData.password
          })
        })

        const data = await res.json()

        if (!res.ok) {
          setApiError(data.message || data.error || "Login failed")
        } else {
          // save user info in localStorage
          const user = {
            user_id: data.user.user_id, // save user_id from backend
            name: data.user.name,
            email: data.user.email
          }
          localStorage.setItem("fantasyUser", JSON.stringify(user))
          onLogin(user)
          navigate('/main-menu')
        }

      } catch (err) {
        console.error(err)
        setApiError("Network error")
      } finally {
        setLoading(false)
      }

    } else {
      setErrors(validationErrors)
    }
  }

  return (
    <div className="login-container">
      <div className="login-card">
        <div className="login-header">
          <span className="header-icon">🏏</span>
          <h1>Sign In to Fantasy Cricket</h1>
        </div>

        {apiError && <div className="api-error">{apiError}</div>}

        <form onSubmit={handleSubmit} className="login-form">
          <div className="form-group">
            <label htmlFor="email">Email Address</label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Enter your email address"
            />
            {errors.email && <span className="error">{errors.email}</span>}
          </div>
          
          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input
              type="password"
              id="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Enter your password"
            />
            {errors.password && <span className="error">{errors.password}</span>}
          </div>
          
          <button type="submit" className="signin-btn" disabled={loading}>
            {loading ? "Signing In..." : "Sign In"}
          </button>
        </form>

        <div className="login-footer">
          <p className="signup-link">
            No account? <Link to="/signup">Join now</Link>
          </p>
          <p className="reset-link">
            <Link to="/reset-password">Reset Password</Link>
          </p>
        </div>
      </div>
    </div>
  )
}

export default Login
