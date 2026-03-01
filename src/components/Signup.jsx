import React, { useState } from 'react';
import './Login.css'; // Reusing Login styles for consistency

const Signup = ({ onSignup, onSwitchToLogin }) => {
    const [email, setEmail] = useState('');
    const [fullName, setFullName] = useState('');
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        setError('');
        setIsLoading(true);

        // Simulate API delay
        setTimeout(() => {
            if (email && fullName && username && password) {
                // In a real app, we would validate and create the user here
                onSignup();
            } else {
                setError('Please fill in all fields.');
                setIsLoading(false);
            }
        }, 800);
    };

    const isButtonEnabled = email && fullName && username && password.length >= 6;

    return (
        <div className="login-container">
            <div className="login-card">
                <h1 className="login-logo">Instagram</h1>
                <p className="signup-instruction">
                    Sign up to see photos and videos from your friends.
                </p>

                <form className="login-form" onSubmit={handleSubmit}>
                    <input
                        type="email"
                        placeholder="Mobile Number or Email"
                        className="login-input"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                    />
                    <input
                        type="text"
                        placeholder="Full Name"
                        className="login-input"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                    />
                    <input
                        type="text"
                        placeholder="Username"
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

                    <p className="signup-terms">
                        People who use our service may have uploaded your contact information to Instagram.
                    </p>

                    <button
                        type="submit"
                        className="login-button"
                        disabled={!isButtonEnabled || isLoading}
                    >
                        {isLoading ? 'Signing up...' : 'Sign up'}
                    </button>
                </form>

                {error && <p className="error-message">{error}</p>}
            </div>

            <div className="login-card" style={{ marginTop: '10px' }}>
                <p className="signup-text">
                    Have an account? <span className="signup-link" onClick={onSwitchToLogin}>Log in</span>
                </p>
            </div>
        </div>
    );
};

export default Signup;
