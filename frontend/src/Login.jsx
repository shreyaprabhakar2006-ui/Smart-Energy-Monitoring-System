
import { useState } from 'react'

function Login({ onLogin, onRegister }) {
  const [showPassword, setShowPassword] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    onLogin()
  }

  return (
    <div className="auth-container">
      <form className="auth-box" onSubmit={handleSubmit}>
        <h1>⚡ SmartEnergy</h1>

        <h2>Welcome Back!</h2>
        <p>Login to monitor your energy usage.</p>

        <label>Email Address</label>
        <input
          type="email"
          placeholder="Enter your email"
          required
        />

        <label>Password</label>

        <div className="password-field">
          <input
            type={showPassword ? "text" : "password"}
            placeholder="Enter password"
            required
          />

          <span onClick={() => setShowPassword(!showPassword)}>
            {showPassword ? "Hide" : "Show"}
          </span>
        </div>

        <button type="submit">Login</button>

        <p className="auth-link">
          Don't have an account?
          <span onClick={onRegister}> Register</span>
        </p>
      </form>
    </div>
  )
}

export default Login
