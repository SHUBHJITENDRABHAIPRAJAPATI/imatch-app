import React, { useState, useEffect } from 'react';
import { getProfile, getMatches } from '../services/api';

function Dashboard({ onLogout }) {
    const [user, setUser] = useState(null);
    const [matches, setMatches] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showProfileSetup, setShowProfileSetup] = useState(false);

    useEffect(() => {
        loadUserData();
    }, []);

    const loadUserData = async () => {
        try {
            const [profileRes, matchesRes] = await Promise.all([
                getProfile(),
                getMatches()
            ]);
            setUser(profileRes.data);
            setMatches(matchesRes.data);
            
            if (!profileRes.data.name && profileRes.data.interests.length === 0) {
                setShowProfileSetup(true);
            }
        } catch (error) {
            console.error('Error loading data:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleLogout = () => {
        localStorage.removeItem('token');
        onLogout();
    };

    if (loading) {
        return (
            <div style={styles.loading}>
                <p>Loading your dashboard...</p>
            </div>
        );
    }

    return (
        <div style={styles.container}>
            <div style={styles.header}>
                <div style={styles.logoSection}>
                    <h1 style={styles.logo}>iMatch</h1>
                    <p style={styles.tagline}>Find your people</p>
                </div>
                <button onClick={handleLogout} style={styles.logoutBtn}>
                    Logout
                </button>
            </div>

            <div style={styles.card}>
                <h2>Your Profile</h2>
                {showProfileSetup ? (
                    <div>
                        <p style={styles.warning}>Please complete your profile to start matching</p>
                        <button 
                            onClick={() => window.location.href = '/profile-setup'}
                            style={styles.primaryBtn}
                        >
                            Complete Profile
                        </button>
                    </div>
                ) : (
                    <div>
                        <p><strong>Name:</strong> {user?.isAnonymous ? 'Anonymous User' : user?.name || 'Not set'}</p>
                        <p><strong>Email:</strong> {user?.email}</p>
                        <p><strong>Interests:</strong> {user?.interests?.join(', ') || 'None selected'}</p>
                        <p><strong>Rating:</strong> {user?.averageRating || 0} / 5</p>
                        <button 
                            onClick={() => window.location.href = '/profile-setup'}
                            style={styles.secondaryBtn}
                        >
                            Edit Profile
                        </button>
                    </div>
                )}
            </div>

            <div style={styles.card}>
                <h2>People You Might Like</h2>
                {matches.length === 0 ? (
                    <p>Complete your profile to see matches</p>
                ) : (
                    <div style={styles.matchesGrid}>
                        {matches.map((match) => (
                            <div key={match._id} style={styles.matchCard}>
                                <h3>{match.isAnonymous ? 'Anonymous' : match.name || 'User'}</h3>
                                <p>Match: {match.matchScore}%</p>
                                <p>Common: {match.commonInterests?.join(', ')}</p>
                                <button 
                                    onClick={() => window.location.href = `/chat/${match._id}`}
                                    style={styles.connectBtn}
                                >
                                    Connect
                                </button>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}

const styles = {
    container: {
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        padding: '20px'
    },
    header: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '20px',
        background: 'rgba(255,255,255,0.95)',
        borderRadius: '16px',
        marginBottom: '20px'
    },
    logoSection: {
        textAlign: 'left'
    },
    logo: {
        fontSize: '28px',
        margin: 0,
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        WebkitBackgroundClip: 'text',
        WebkitTextFillColor: 'transparent'
    },
    tagline: {
        fontSize: '12px',
        color: '#666',
        margin: 0
    },
    logoutBtn: {
        padding: '8px 16px',
        background: '#dc3545',
        color: 'white',
        border: 'none',
        borderRadius: '8px',
        cursor: 'pointer'
    },
    card: {
        background: 'white',
        borderRadius: '16px',
        padding: '24px',
        marginBottom: '20px',
        boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
    },
    warning: {
        color: '#856404',
        background: '#fff3cd',
        padding: '12px',
        borderRadius: '8px',
        marginBottom: '16px'
    },
    primaryBtn: {
        padding: '12px 24px',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        color: 'white',
        border: 'none',
        borderRadius: '8px',
        cursor: 'pointer',
        fontSize: '16px'
    },
    secondaryBtn: {
        padding: '8px 16px',
        background: '#6c757d',
        color: 'white',
        border: 'none',
        borderRadius: '8px',
        cursor: 'pointer',
        marginTop: '12px'
    },
    matchesGrid: {
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))',
        gap: '16px',
        marginTop: '16px'
    },
    matchCard: {
        background: '#f8f9fa',
        padding: '16px',
        borderRadius: '12px',
        border: '1px solid #e9ecef'
    },
    connectBtn: {
        width: '100%',
        padding: '10px',
        background: '#28a745',
        color: 'white',
        border: 'none',
        borderRadius: '8px',
        cursor: 'pointer',
        marginTop: '12px'
    },
    loading: {
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        height: '100vh',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        color: 'white'
    }
};

export default Dashboard;