import React, { useState, useEffect, useRef, useCallback } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getMessages, sendMessage, createMatch } from '../services/api';

function Chat() {
    const { userId } = useParams();
    const navigate = useNavigate();
    const [messages, setMessages] = useState([]);
    const [newMessage, setNewMessage] = useState('');
    const [otherUser, setOtherUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const [sending, setSending] = useState(false);
    const messagesEndRef = useRef(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    const loadChat = useCallback(async () => {
        try {
            await createMatch(userId);
            
            const messagesRes = await getMessages(userId);
            
            setMessages(messagesRes.data);
            setOtherUser({ _id: userId });
        } catch (error) {
            console.error('Error loading chat:', error);
        } finally {
            setLoading(false);
        }
    }, [userId]);

    useEffect(() => {
        loadChat();
    }, [loadChat]);

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    const handleSend = async (e) => {
        e.preventDefault();
        if (!newMessage.trim() || sending) return;

        setSending(true);
        try {
            const response = await sendMessage(userId, newMessage);
            setMessages([...messages, response.data]);
            setNewMessage('');
        } catch (error) {
            console.error('Error sending message:', error);
            alert('Failed to send message');
        } finally {
            setSending(false);
        }
    };

    const handleEndChat = async () => {
        const rating = prompt('Rate this conversation (1-5 stars):');
        if (rating && rating >= 1 && rating <= 5) {
            try {
                alert('Chat ended. Thank you for rating');
                navigate('/dashboard');
            } catch (error) {
                console.error('Error ending chat:', error);
            }
        } else if (rating) {
            alert('Please enter a number between 1 and 5');
        }
    };

    if (loading) {
        return (
            <div style={styles.loading}>
                <p>Loading chat...</p>
            </div>
        );
    }

    return (
        <div style={styles.container}>
            <div style={styles.header}>
                <button onClick={() => navigate('/dashboard')} style={styles.backBtn}>
                    Back
                </button>
                <h2 style={styles.headerTitle}>
                    Chat with User
                </h2>
                <button onClick={handleEndChat} style={styles.endBtn}>
                    End Chat
                </button>
            </div>

            <div style={styles.messagesContainer}>
                {messages.length === 0 ? (
                    <div style={styles.emptyState}>
                        <p>No messages yet. Say hello</p>
                    </div>
                ) : (
                    messages.map((msg) => (
                        <div
                            key={msg._id}
                            style={{
                                ...styles.message,
                                ...(msg.senderId === otherUser?._id ? styles.received : styles.sent)
                            }}
                        >
                            <p style={styles.messageText}>{msg.content}</p>
                            <span style={styles.messageTime}>
                                {new Date(msg.createdAt).toLocaleTimeString()}
                            </span>
                        </div>
                    ))
                )}
                <div ref={messagesEndRef} />
            </div>

            <form onSubmit={handleSend} style={styles.inputForm}>
                <input
                    type="text"
                    value={newMessage}
                    onChange={(e) => setNewMessage(e.target.value)}
                    placeholder="Type a message..."
                    style={styles.input}
                    disabled={sending}
                />
                <button type="submit" style={styles.sendBtn} disabled={sending}>
                    {sending ? 'Sending' : 'Send'}
                </button>
            </form>
        </div>
    );
}

const styles = {
    container: {
        display: 'flex',
        flexDirection: 'column',
        height: '100vh',
        background: '#f5f5f5'
    },
    header: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '16px 20px',
        background: 'white',
        borderBottom: '1px solid #e0e0e0'
    },
    backBtn: {
        padding: '8px 16px',
        background: '#6c757d',
        color: 'white',
        border: 'none',
        borderRadius: '8px',
        cursor: 'pointer'
    },
    headerTitle: {
        margin: 0,
        fontSize: '18px'
    },
    endBtn: {
        padding: '8px 16px',
        background: '#dc3545',
        color: 'white',
        border: 'none',
        borderRadius: '8px',
        cursor: 'pointer'
    },
    messagesContainer: {
        flex: 1,
        overflowY: 'auto',
        padding: '20px',
        display: 'flex',
        flexDirection: 'column',
        gap: '12px'
    },
    message: {
        maxWidth: '70%',
        padding: '10px 14px',
        borderRadius: '18px',
        position: 'relative'
    },
    sent: {
        alignSelf: 'flex-end',
        background: '#667eea',
        color: 'white',
        borderBottomRightRadius: '4px'
    },
    received: {
        alignSelf: 'flex-start',
        background: 'white',
        color: '#333',
        borderBottomLeftRadius: '4px',
        boxShadow: '0 1px 2px rgba(0,0,0,0.1)'
    },
    messageText: {
        margin: 0,
        fontSize: '14px'
    },
    messageTime: {
        fontSize: '10px',
        opacity: 0.7,
        display: 'block',
        marginTop: '4px'
    },
    emptyState: {
        textAlign: 'center',
        color: '#999',
        marginTop: '50px'
    },
    inputForm: {
        display: 'flex',
        padding: '16px',
        background: 'white',
        borderTop: '1px solid #e0e0e0',
        gap: '12px'
    },
    input: {
        flex: 1,
        padding: '12px',
        border: '1px solid #ddd',
        borderRadius: '24px',
        fontSize: '14px',
        outline: 'none'
    },
    sendBtn: {
        padding: '12px 24px',
        background: '#667eea',
        color: 'white',
        border: 'none',
        borderRadius: '24px',
        cursor: 'pointer'
    },
    loading: {
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        height: '100vh',
        background: '#f5f5f5',
        color: '#666'
    }
};

export default Chat;