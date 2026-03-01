import React, { useState } from 'react';
import './Login.css';

const Login = ({ onLogin, onSwitchToSignup }) => {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        setIsLoading(true);
        setError('');

        // Simulate API call
        setTimeout(() => {
            if (username=='admin' && password=='admin') {
                onLogin();
            } else {
                setError('Invalid username or password.');
                setIsLoading(false);
            }
        }, 800);
    };

    const isButtonEnabled = username && password.length >= 6;

    return (
        <div className="login-container">
            <div className="login-card">
                {/* ... existing form content ... */}
                <h1 className="login-logo">Instagram</h1>

                <form className="login-form" onSubmit={handleSubmit}>
                    <input
                        type="text"
                        placeholder="Phone number, username, or email"
                        className="login-input"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                    />
                    <input
                        type="password"
                        placeholder="Password"
                        className="login-input"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                    />

                    <button
                        type="submit"
                        className="login-button"
                        disabled={!isButtonEnabled || isLoading}
                    >
                        {isLoading ? 'Logging in...' : 'Log in'}
                    </button>
                </form>

                <div className="divider">
                    <div className="line"></div>
                    <div className="or-text">OR</div>
                    <div className="line"></div>
                </div>

                {error && <p className="error-message">{error}</p>}

                <a href="#" className="forgot-password">Forgot password?</a>
            </div>

            <div className="login-card" style={{ marginTop: '10px' }}>
                <p className="signup-text">
                    Don't have an account? <span className="signup-link" onClick={onSwitchToSignup}>Sign up</span>
                </p>
            </div>
        </div>
    );
};

export default Login;
