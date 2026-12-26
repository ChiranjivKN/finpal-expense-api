import { useState } from 'react';
import { loginUser } from '../api/authApi';

function Login({ onLogin }) {
    const[email, setEmail] = useState("");
    const[password, setPassword] = useState("");

    const[loading, setLoading] = useState(false);
    const[error, setError] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();

        setLoading(true);
        setError("");

        try {
            const token = await loginUser(email, password);
            onLogin(token);

        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className = "login-container">
            <h2>Welcome to FinPal</h2>
            <p>Login to manage your expenses like a pro!</p>

            <form onSubmit={handleSubmit}>
                <div>
                    <label>Email</label>
                    <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="Enter Your Email"
                        required                    
                    />
                </div>

                <div>
                    <label>Password</label>
                    <input
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="Enter Your Password"
                        required
                    />
                </div>

                <button type="submit" disabled={loading}>
                    {loading ? "Logging in..." : "Login"}
                </button>

                {error && <p className="error-message">{error}</p>}
            </form>
        </div>
    );
}

export default Login;