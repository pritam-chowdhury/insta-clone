import React, { useState } from 'react';
import { Send, Phone, Video, Info, Smile, Image as ImageIcon, Heart } from 'lucide-react';
import { users, currentUser } from '../data/dummy';
import './Messages.css';

const Messages = () => {
    const [selectedUser, setSelectedUser] = useState(null);
    const [messageText, setMessageText] = useState('');
    const [conversations, setConversations] = useState(
        users.map(user => ({
            user: user,
            messages: [
                {
                    id: 1,
                    text: `Hey ${user.fullName}, how are you?`,
                    sender: 'them',
                    timestamp: '10:00 AM'
                }
            ]
        }))
    );

    const handleSendMessage = (e) => {
        e.preventDefault();
        if (!messageText.trim() || !selectedUser) return;

        const newMessage = {
            id: Date.now(),
            text: messageText,
            sender: 'me',
            timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        };

        setConversations(conversations.map(conv => {
            if (conv.user.id === selectedUser.id) {
                return {
                    ...conv,
                    messages: [...conv.messages, newMessage]
                };
            }
            return conv;
        }));

        setMessageText('');
    };

    const activeConversation = selectedUser
        ? conversations.find(c => c.user.id === selectedUser.id)
        : null;

    return (
        <div className="messages-container">
            {/* Sidebar List */}
            <div className="messages-sidebar">
                <div className="messages-header">
                    <span className="messages-username">{currentUser.username}</span>
                    <i className="fas fa-chevron-down"></i>
                    <div className="messages-new-chat">
                        <Send size={20} style={{ transform: 'rotate(45deg)' }} />
                    </div>
                </div>

                <div className="messages-list">
                    <h4 className="messages-subtitle">Messages</h4>
                    {conversations.map((conv) => (
                        <div
                            key={conv.user.id}
                            className={`message-item ${selectedUser?.id === conv.user.id ? 'active' : ''}`}
                            onClick={() => setSelectedUser(conv.user)}
                        >
                            <img src={conv.user.avatar} alt={conv.user.username} className="message-avatar" />
                            <div className="message-info">
                                <span className="message-name">{conv.user.fullName}</span>
                                <span className="message-preview">
                                    {conv.messages[conv.messages.length - 1].text.substring(0, 25)}
                                    {conv.messages[conv.messages.length - 1].text.length > 25 ? '...' : ''}
                                    {' • ' + conv.messages[conv.messages.length - 1].timestamp}
                                </span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Chat Window */}
            <div className="messages-chat">
                {selectedUser ? (
                    <>
                        {/* Chat Header */}
                        <div className="chat-header">
                            <div className="chat-user-info">
                                <img src={selectedUser.avatar} alt={selectedUser.username} className="chat-avatar" />
                                <span className="chat-username">{selectedUser.fullName}</span>
                            </div>
                            <div className="chat-actions">
                                <Phone size={24} />
                                <Video size={24} />
                                <Info size={24} />
                            </div>
                        </div>

                        {/* Messages Area */}
                        <div className="chat-messages">
                            {activeConversation?.messages.map((msg) => (
                                <div key={msg.id} className={`message-bubble ${msg.sender === 'me' ? 'sent' : 'received'}`}>
                                    {msg.sender === 'received' && (
                                        <img src={selectedUser.avatar} alt="avatar" className="msg-avatar-small" />
                                    )}
                                    <div className="custom-bubble">
                                        {msg.text}
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Input Area */}
                        <form className="chat-input-area" onSubmit={handleSendMessage}>
                            <Smile size={24} className="chat-icon" />
                            <input
                                type="text"
                                placeholder="Message..."
                                value={messageText}
                                onChange={(e) => setMessageText(e.target.value)}
                            />
                            {messageText ? (
                                <button type="submit" className="chat-send-btn">Send</button>
                            ) : (
                                <>
                                    <ImageIcon size={24} className="chat-icon" />
                                    <Heart size={24} className="chat-icon" />
                                </>
                            )}
                        </form>
                    </>
                ) : (
                    <div className="no-chat-selected">
                        <div className="no-chat-icon-circle">
                            <Send size={40} style={{ transform: 'rotate(45deg)', marginLeft: '-4px' }} />
                        </div>
                        <h2>Your Messages</h2>
                        <p>Send private photos and messages to a friend or group.</p>
                        <button className="send-message-btn">Send Message</button>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Messages;
