import { useState } from "react";
import {
  Eye,
  EyeOff,
  Wallet,
} from "lucide-react";
import {
  Link,
  useNavigate,
} from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Signup() {
  const navigate = useNavigate();
  const { signup } = useAuth();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] =
    useState("");

  const [showPassword, setShowPassword] =
    useState(false);

  const [showConfirmPassword, setShowConfirmPassword] =
    useState(false);

  const [error, setError] = useState("");

  function handleSubmit(event) {
    event.preventDefault();

    setError("");

    if (
      !name.trim() ||
      !email.trim() ||
      !password ||
      !confirmPassword
    ) {
      setError("Please fill in all fields.");
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    const result = signup(
      name,
      email,
      password
    );

    if (!result.success) {
      setError(result.message);
      return;
    }

    /*
     * Account created successfully.
     *
     * We don't automatically log the user in.
     * Send them to login instead.
     */
    navigate("/login");
  }

  return (
    <div className="login-page">
      <div className="login-card">

        {/* Logo */}

        <div className="login-logo">
          <div className="logo-icon">
            <Wallet size={20} />
          </div>

          <span>Smart Spend</span>
        </div>

        {/* Header */}

        <div className="login-header">
          <h1>Create your account</h1>

          <p>
            Start managing your finances today.
          </p>
        </div>

        {/* Form */}

        <form
          className="login-form"
          onSubmit={handleSubmit}
        >

          {/* Name */}

          <div className="form-group">
            <label htmlFor="name">
              Full name
            </label>

            <input
              id="name"
              type="text"
              placeholder="Enter your name"
              value={name}
              onChange={(event) => {
                setName(event.target.value);
                setError("");
              }}
            />
          </div>

          {/* Email */}

          <div className="form-group">
            <label htmlFor="signup-email">
              Email
            </label>

            <input
              id="signup-email"
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(event) => {
                setEmail(event.target.value);
                setError("");
              }}
            />
          </div>

          {/* Password */}

          <div className="form-group">
            <label htmlFor="signup-password">
              Password
            </label>

            <div className="password-input">

              <input
                id="signup-password"
                type={
                  showPassword
                    ? "text"
                    : "password"
                }
                placeholder="At least 6 characters"
                value={password}
                onChange={(event) => {
                  setPassword(event.target.value);
                  setError("");
                }}
              />

              <button
                type="button"
                className="password-toggle"
                onClick={() =>
                  setShowPassword(
                    (previous) => !previous
                  )
                }
              >
                {showPassword ? (
                  <EyeOff size={17} />
                ) : (
                  <Eye size={17} />
                )}
              </button>

            </div>
          </div>

          {/* Confirm Password */}

          <div className="form-group">
            <label htmlFor="confirm-password">
              Confirm password
            </label>

            <div className="password-input">

              <input
                id="confirm-password"
                type={
                  showConfirmPassword
                    ? "text"
                    : "password"
                }
                placeholder="Confirm your password"
                value={confirmPassword}
                onChange={(event) => {
                  setConfirmPassword(
                    event.target.value
                  );
                  setError("");
                }}
              />

              <button
                type="button"
                className="password-toggle"
                onClick={() =>
                  setShowConfirmPassword(
                    (previous) => !previous
                  )
                }
              >
                {showConfirmPassword ? (
                  <EyeOff size={17} />
                ) : (
                  <Eye size={17} />
                )}
              </button>

            </div>
          </div>

          {/* Error */}

          {error && (
            <div className="login-error">
              {error}
            </div>
          )}

          {/* Submit */}

          <button
            type="submit"
            className="primary-button login-button"
          >
            Create account
          </button>

        </form>

        {/* Login link */}

        <div className="login-footer">
          <span>
            Already have an account?
          </span>

          <Link to="/login">
            Sign in
          </Link>
        </div>

      </div>
    </div>
  );
}

export default Signup;