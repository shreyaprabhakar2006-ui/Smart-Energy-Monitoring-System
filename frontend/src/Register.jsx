
import { useState } from 'react'

function Register({ onRegister, onLogin }) {
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()

    const password = e.target.password.value
    const confirmPassword = e.target.confirmPassword.value

    if (password !== confirmPassword) {
      alert("Passwords do not match!")
      return
    }

    onRegister()
  }

  return (
    <div className="auth-container">
      <form className="auth-box" onSubmit={handleSubmit}>
        <h1>⚡ SmartEnergy</h1>

        <h2>Create Account</h2>
        <p>Register to manage your electricity usage.</p>

        <label>Full Name</label>
        <input
          type="text"
          placeholder="Enter your name"
          required
        />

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
            name="password"
            placeholder="Create password"
            required
            minLength="6"
          />

          <span onClick={() => setShowPassword(!showPassword)}>
            {showPassword ? "Hide" : "Show"}
          </span>
        </div>

        <label>Confirm Password</label>
        <div className="password-field">
          <input
            type={showConfirmPassword ? "text" : "password"}
            name="confirmPassword"
            placeholder="Confirm password"
            required
            minLength="6"
          />

          <span onClick={() => setShowConfirmPassword(!showConfirmPassword)}>
            {showConfirmPassword ? "Hide" : "Show"}
          </span>
        </div>

        <button type="submit">Register</button>

        <p className="auth-link">
          Already have an account?
          <span onClick={onLogin}> Login</span>
        </p>
      </form>
    </div>
  )
}

export default Register
