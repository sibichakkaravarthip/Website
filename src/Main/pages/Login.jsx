    import { useState } from 'react';
    import '../../Components/Main.css';
    import { useNavigate } from 'react-router-dom';
    import RoomBookingApp from '../../RoomBookingApp';


    export function Login(){
       const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);


        function handleLogin(e) {
        e.preventDefault();
        setError("");
   const savedUserRaw = localStorage.getItem("registeredUser");

    if (!savedUserRaw) {
      setError("User not registered. Please sign up first.");
      return;
    }

    const savedUser = JSON.parse(savedUserRaw);

    if (email !== savedUser.email || password !== savedUser.password) {
      setError("Invalid email or password");
      return;
    }

    localStorage.setItem("profile", JSON.stringify(savedUser));
    alert("Login successful!");
    navigate("/rooms");
  }

        return (
            <div className="auth-container">
                <div className="auth-card">
                    <div className="auth-header">
                        <h1>Login to StayComfort</h1>
                        <p>Access your account and manage your bookings</p>
                    </div>

                    <form onSubmit={handleLogin} className="auth-form">
                        <div className="form-group">
                            <label htmlFor="email">Email Address</label>
                            <input
                                id="email"
                                type="email"
                                placeholder="you@example.com"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                            />
                        </div>

                        <div className="form-group">
                            <label htmlFor="password">Password</label>
                            <input
                                id="password"
                                type="password"
                                placeholder="••••••••"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                            />
                        </div>

                        {error && <div className="form-error">{error}</div>}

                        <button   type="submit" className="btn-submit" disabled={loading}>
                            {loading ? "Logging in..." : "Login"}
                        </button>
                    </form>

                    <div className="auth-footer">
                        <p>Don't have an account? <a href="/singin">Sign up here</a></p>
                        <p><a href="/forgot-password">Forgot your password?</a></p>
                    </div>
                </div>
            </div>
        )
    }