import React, { useState } from 'react';
import './App.css';
import { signup, login } from './services/api';

function App() {
    const [isLogin, setIsLogin] = useState(true);
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [message, setMessage] = useState('');
    const [error, setError] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setMessage('');
        setError('');
        setIsLoading(true);

        try {
            let response;
            if (isLogin) {
                response = await login(email, password);
                setMessage('Welcome back! 🎉');
            } else {
                response = await signup(email, password);
                setMessage('Account created! Welcome to iMatch 🚀');
            }
            localStorage.setItem('token', response.data.token);
            console.log('Success:', response.data);
        } catch (err) {
            setError(err.response?.data?.message || 'Something went wrong');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="app">
            <div className="background">
                <div className="blob blob-1"></div>
                <div className="blob blob-2"></div>
                <div className="blob blob-3"></div>
            </div>
            
            <div className="container">
                <div className="logo-section">
                    <div className="logo-icon">💬</div>
                    <h1 className="logo-text">iMatch</h1>
                    <p className="tagline">Connect with people who get you</p>
                </div>

                <div className="card">
                    <div className="tabs">
                        <button 
                            className={`tab ${isLogin ? 'active' : ''}`}
                            onClick={() => {
                                setIsLogin(true);
                                setMessage('');
                                setError('');
                            }}
                        >
                            Login
                        </button>
                        <button 
                            className={`tab ${!isLogin ? 'active' : ''}`}
                            onClick={() => {
                                setIsLogin(false);
                                setMessage('');
                                setError('');
                            }}
                        >
                            Sign Up
                        </button>
                    </div>

                    <form onSubmit={handleSubmit}>
                        <div className="input-group">
                            <label>Email Address</label>
                            <div className="input-icon">
                                <span className="icon">📧</span>
                                <input
                                    type="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    placeholder="you@example.com"
                                    required
                                />
                            </div>
                        </div>

                        <div className="input-group">
                            <label>Password</label>
                            <div className="input-icon">
                                <span className="icon">🔒</span>
                                <input
                                    type="password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    placeholder="••••••••"
                                    required
                                />
                            </div>
                        </div>

                        {message && (
                            <div className="message success">
                                {message}
                            </div>
                        )}
                        
                        {error && (
                            <div className="message error">
                                {error}
                            </div>
                        )}

                        <button 
                            type="submit" 
                            className="submit-btn"
                            disabled={isLoading}
                        >
                            {isLoading ? (
                                <span className="spinner"></span>
                            ) : (
                                isLogin ? 'Login →' : 'Create Account →'
                            )}
                        </button>
                    </form>

                    <div className="footer-note">
                        {isLogin ? (
                            <p>Don't have an account? <button className="link-btn" onClick={() => setIsLogin(false)}>Sign up</button></p>
                        ) : (
                            <p>Already have an account? <button className="link-btn" onClick={() => setIsLogin(true)}>Login</button></p>
                        )}
                    </div>
                </div>

                <div className="features">
                    <div className="feature">
                        <span>🎯</span>
                        <span>Smart Matching</span>
                    </div>
                    <div className="feature">
                        <span>🔒</span>
                        <span>Private & Secure</span>
                    </div>
                    <div className="feature">
                        <span>⭐</span>
                        <span>Rate & Connect</span>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default App;