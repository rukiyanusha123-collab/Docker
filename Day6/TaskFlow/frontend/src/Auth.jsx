
import { useState } from "react";
import { loginUser, registerUser } from "./api";
import "./Auth.css";

function Auth({ onLogin }) {
  const [isRegister, setIsRegister] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setMessage("");
    setLoading(true);

    try {
      if (isRegister) {
        await registerUser({
          name: name.trim(),
          email: email.trim(),
          password,
        });

        setMessage("Account created successfully! Please login.");
        setIsRegister(false);
        setName("");
        setPassword("");
      } else {
        const data = await loginUser({
          email: email.trim(),
          password,
        });

        localStorage.setItem("token", data.token);
        localStorage.setItem("user", JSON.stringify(data.user));
        onLogin(data.user);
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const switchMode = () => {
    setIsRegister((previous) => !previous);
    setError("");
    setMessage("");
    setPassword("");
  };

  return (
    <main className="auth-screen">
      <div className="auth-decoration auth-decoration-one" />
      <div className="auth-decoration auth-decoration-two" />

      <section className="auth-shell">
        <div className="auth-showcase">
          <div className="auth-showcase-top">
            <div className="auth-logo-mark">T</div>
            <span>taskflow<span className="auth-logo-dot">.</span></span>
          </div>

          <div className="auth-showcase-content">
            <span className="auth-overline">YOUR SPACE. YOUR PACE.</span>
            <h1>
              Make room for
              <br />
              <span>great things.</span>
            </h1>
            <p>
              A calmer way to organise your work, focus on what matters,
              and make every day count.
            </p>

            <div className="auth-preview">
              <div className="auth-preview-heading">
                <span>YOUR DAILY FOCUS</span>
                <span className="auth-preview-star">✦</span>
              </div>
              <div className="auth-preview-task">
                <span className="auth-preview-check">✓</span>
                <div>
                  <strong>Small steps, big progress.</strong>
                  <small>One task at a time.</small>
                </div>
              </div>
              <div className="auth-preview-progress">
                <span />
              </div>
              <div className="auth-preview-caption">
                <span>Stay consistent</span>
                <span>Keep growing ✦</span>
              </div>
            </div>
          </div>

          <div className="auth-showcase-footer">
            <span>✦</span>
            <p>Plan with purpose. Progress with confidence.</p>
          </div>
        </div>

        <div className="auth-panel">
          <div className="auth-mobile-brand">
            <div className="auth-logo-mark">T</div>
            <span>taskflow<span className="auth-logo-dot">.</span></span>
          </div>

          <div className="auth-panel-content">
            <div className="auth-heading">
              <span className="auth-overline">
                {isRegister ? "A FRESH START" : "WELCOME TO YOUR WORKSPACE"}
              </span>
              <h2>
                {isRegister ? "Create your account." : "Welcome back."}
              </h2>
              <p>
                {isRegister
                  ? "Set up your personal workspace and get things moving."
                  : "Sign in to pick up right where you left off."}
              </p>
            </div>

            {error && (
              <div className="auth-alert auth-alert-error" role="alert">
                <span>!</span>
                {error}
              </div>
            )}

            {message && (
              <div className="auth-alert auth-alert-success" role="status">
                <span>✓</span>
                {message}
              </div>
            )}

            <form onSubmit={handleSubmit} className="auth-form">
              {isRegister && (
                <div className="auth-field">
                  <label htmlFor="auth-name">Full name</label>
                  <input
                    id="auth-name"
                    type="text"
                    placeholder="Enter your full name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    autoComplete="name"
                    maxLength={80}
                    required
                  />
                </div>
              )}

              <div className="auth-field">
                <label htmlFor="auth-email">Email address</label>
                <input
                  id="auth-email"
                  type="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  autoComplete="email"
                  required
                />
              </div>

              <div className="auth-field">
                <label htmlFor="auth-password">Password</label>
                <div className="auth-password-wrap">
                  <input
                    id="auth-password"
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    autoComplete={isRegister ? "new-password" : "current-password"}
                    minLength={6}
                    required
                  />
                  <button
                    type="button"
                    className="auth-password-toggle"
                    onClick={() => setShowPassword((previous) => !previous)}
                    aria-label={showPassword ? "Hide password" : "Show password"}
                  >
                    {showPassword ? "Hide" : "Show"}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                className="auth-submit"
                disabled={loading}
              >
                {loading
                  ? "Please wait..."
                  : isRegister
                    ? "Create my account"
                    : "Sign in to TaskFlow"}
                <span>→</span>
              </button>
            </form>

            <div className="auth-switch">
              <span>
                {isRegister
                  ? "Already have an account?"
                  : "New to TaskFlow?"}
              </span>
              <button type="button" onClick={switchMode}>
                {isRegister ? "Sign in" : "Create an account"}
              </button>
            </div>
          </div>

          <div className="auth-panel-footer">
            <span>✦</span>
            Your personal workspace, all in one place.
          </div>
        </div>
      </section>
    </main>
  );
}

export default Auth;
