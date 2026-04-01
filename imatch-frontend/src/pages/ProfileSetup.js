import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getProfile, updateProfile, getInterests } from '../services/api';

function ProfileSetup() {
    const navigate = useNavigate();
    const [name, setName] = useState('');
    const [isAnonymous, setIsAnonymous] = useState(false);
    const [selectedInterests, setSelectedInterests] = useState([]);
    const [availableInterests, setAvailableInterests] = useState([]);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState('');

    useEffect(() => {
        loadUserData();
    }, []);

    const loadUserData = async () => {
        try {
            const [profileRes, interestsRes] = await Promise.all([
                getProfile(),
                getInterests()
            ]);
            
            const user = profileRes.data;
            setName(user.name || '');
            setIsAnonymous(user.isAnonymous || false);
            setSelectedInterests(user.interests || []);
            setAvailableInterests(interestsRes.data);
        } catch (error) {
            console.error('Error loading data:', error);
            setError('Failed to load your data');
        } finally {
            setLoading(false);
        }
    };

    const toggleInterest = (interest) => {
        if (selectedInterests.includes(interest)) {
            setSelectedInterests(selectedInterests.filter(i => i !== interest));
        } else {
            setSelectedInterests([...selectedInterests, interest]);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSaving(true);
        setError('');

        try {
            await updateProfile({
                name: name,
                isAnonymous: isAnonymous,
                interests: selectedInterests
            });
            navigate('/dashboard');
        } catch (error) {
            setError('Failed to save profile');
            setSaving(false);
        }
    };

    if (loading) {
        return (
            <div style={styles.loading}>
                <p>Loading profile setup...</p>
            </div>
        );
    }

    return (
        <div style={styles.container}>
            <div style={styles.card}>
                <h1 style={styles.title}>Complete Your Profile</h1>
                <p style={styles.subtitle}>Tell us about yourself to find the best matches</p>

                {error && <div style={styles.error}>{error}</div>}

                <form onSubmit={handleSubmit}>
                    <div style={styles.formGroup}>
                        <label style={styles.label}>Display Name</label>
                        <input
                            type="text"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder="How should people call you?"
                            style={styles.input}
                        />
                    </div>

                    <div style={styles.formGroup}>
                        <label style={styles.label}>
                            <input
                                type="checkbox"
                                checked={isAnonymous}
                                onChange={(e) => setIsAnonymous(e.target.checked)}
                                style={{ marginRight: '8px' }}
                            />
                            Stay Anonymous
                        </label>
                        <p style={styles.hint}>Your real name won't be shown to others</p>
                    </div>

                    <div style={styles.formGroup}>
                        <label style={styles.label}>Select Your Interests</label>
                        <p style={styles.hint}>Choose at least 3 interests to get better matches</p>
                        <div style={styles.interestsGrid}>
                            {availableInterests.map((interest) => (
                                <button
                                    key={interest}
                                    type="button"
                                    onClick={() => toggleInterest(interest)}
                                    style={{
                                        ...styles.interestBtn,
                                        ...(selectedInterests.includes(interest) ? styles.interestActive : {})
                                    }}
                                >
                                    {interest}
                                </button>
                            ))}
                        </div>
                        <p style={styles.selectedCount}>
                            Selected: {selectedInterests.length} interests
                        </p>
                    </div>

                    <button
                        type="submit"
                        disabled={saving || selectedInterests.length < 3}
                        style={{
                            ...styles.submitBtn,
                            ...((saving || selectedInterests.length < 3) ? styles.submitDisabled : {})
                        }}
                    >
                        {saving ? 'Saving...' : 'Continue to Dashboard'}
                    </button>

                    {selectedInterests.length < 3 && (
                        <p style={styles.warning}>Please select at least 3 interests</p>
                    )}
                </form>
            </div>
        </div>
    );
}

const styles = {
    container: {
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '20px'
    },
    card: {
        background: 'white',
        borderRadius: '24px',
        padding: '40px',
        maxWidth: '600px',
        width: '100%',
        boxShadow: '0 20px 60px rgba(0,0,0,0.3)'
    },
    title: {
        fontSize: '28px',
        marginBottom: '8px',
        color: '#333'
    },
    subtitle: {
        color: '#666',
        marginBottom: '32px'
    },
    formGroup: {
        marginBottom: '24px'
    },
    label: {
        display: 'block',
        fontWeight: '600',
        marginBottom: '8px',
        color: '#333'
    },
    input: {
        width: '100%',
        padding: '12px',
        border: '1px solid #ddd',
        borderRadius: '8px',
        fontSize: '16px'
    },
    hint: {
        fontSize: '12px',
        color: '#999',
        marginTop: '4px'
    },
    interestsGrid: {
        display: 'flex',
        flexWrap: 'wrap',
        gap: '10px',
        marginTop: '12px'
    },
    interestBtn: {
        padding: '8px 16px',
        background: '#f0f0f0',
        border: '1px solid #ddd',
        borderRadius: '30px',
        cursor: 'pointer',
        fontSize: '14px',
        transition: 'all 0.2s'
    },
    interestActive: {
        background: '#667eea',
        color: 'white',
        borderColor: '#667eea'
    },
    selectedCount: {
        fontSize: '12px',
        color: '#666',
        marginTop: '12px'
    },
    submitBtn: {
        width: '100%',
        padding: '14px',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        color: 'white',
        border: 'none',
        borderRadius: '8px',
        fontSize: '16px',
        fontWeight: '600',
        cursor: 'pointer',
        marginTop: '16px'
    },
    submitDisabled: {
        opacity: 0.5,
        cursor: 'not-allowed'
    },
    warning: {
        color: '#856404',
        background: '#fff3cd',
        padding: '12px',
        borderRadius: '8px',
        marginTop: '16px',
        fontSize: '14px',
        textAlign: 'center'
    },
    error: {
        color: '#721c24',
        background: '#f8d7da',
        padding: '12px',
        borderRadius: '8px',
        marginBottom: '20px'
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

export default ProfileSetup;