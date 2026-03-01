import React from 'react';
import { Link } from 'react-router-dom';
import { users } from '../data/dummy';
import './Notifications.css';

const Notifications = () => {
    // Generate some dummy notifications based on our users
    const notifications = [
        { id: 1, type: 'follow', user: users[0], time: '2m', isFollowing: false },
        { id: 2, type: 'like', user: users[1], time: '15m', postImage: 'https://picsum.photos/600/600?random=1' },
        { id: 3, type: 'comment', user: users[2], time: '1h', text: 'Love this! 🔥', postImage: 'https://picsum.photos/600/600?random=2' },
        { id: 4, type: 'follow', user: users[3], time: '3h', isFollowing: true },
        { id: 5, type: 'like', user: users[4], time: '5h', postImage: 'https://picsum.photos/600/600?random=3' },
        { id: 6, type: 'follow', user: users[1], time: '1d', isFollowing: true },
        { id: 7, type: 'comment', user: users[0], time: '2d', text: 'Nice shot 📸', postImage: 'https://picsum.photos/600/600?random=4' },
    ];

    const today = notifications.filter(n => n.time.includes('m') || n.time.includes('h'));
    const yesterday = notifications.filter(n => n.time.includes('d'));

    const renderNotificationItem = (notification) => (
        <div key={notification.id} className="notification-item">
            <div className="notification-left">
                <Link to={`/profile/${notification.user.username}`}>
                    <img src={notification.user.avatar} alt={notification.user.username} className="notification-avatar" />
                </Link>
                <div className="notification-text">
                    <Link to={`/profile/${notification.user.username}`} className="notification-username">
                        {notification.user.username}
                    </Link>
                    {notification.type === 'follow' && <span className="notification-action">started following you.</span>}
                    {notification.type === 'like' && <span className="notification-action">liked your photo.</span>}
                    {notification.type === 'comment' && (
                        <span className="notification-action">commented: {notification.text}</span>
                    )}
                    <span className="notification-time">{notification.time}</span>
                </div>
            </div>

            <div className="notification-right">
                {notification.type === 'follow' ? (
                    <button className={`notif-follow-btn ${notification.isFollowing ? 'following' : ''}`}>
                        {notification.isFollowing ? 'Following' : 'Follow'}
                    </button>
                ) : (
                    <img src={notification.postImage} alt="Post" className="notification-post-img" />
                )}
            </div>
        </div>
    );

    return (
        <div className="notifications-container">
            <h2 className="notifications-title">Notifications</h2>

            <div className="notification-section">
                <h3 className="section-title">Today</h3>
                {today.map(renderNotificationItem)}
            </div>

            <div className="notification-border"></div>

            <div className="notification-section">
                <h3 className="section-title">Yesterday</h3>
                {yesterday.map(renderNotificationItem)}
            </div>
        </div>
    );
};

export default Notifications;
