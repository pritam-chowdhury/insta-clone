import React from 'react';
import { Link } from 'react-router-dom';
import { currentUser, suggestions } from '../data/dummy';
import './Suggestions.css';

const Suggestions = () => {
    return (
        <div className="suggestions-container">
            {/* Current User Header */}
            <div className="suggestions-header">
                <Link to={`/profile/${currentUser.username}`} className="user-profile-info-link">
                    <div className="user-profile-info">
                        <img src={currentUser.avatar} alt="Me" className="suggestion-avatar big" />
                        <div className="user-text">
                            <span className="username-bold">{currentUser.username}</span>
                            <span className="fullname-gray">{currentUser.fullName}</span>
                        </div>
                    </div>
                </Link>
                <button className="switch-btn">Switch</button>
            </div>

            <div className="suggestions-title-row">
                <span className="suggestions-title">Suggested for you</span>
                <button className="see-all-btn">See All</button>
            </div>

            <div className="suggestions-list">
                {suggestions.map((user) => (
                    <div key={user.id} className="suggestion-item">
                        <div className="suggestion-user-info">
                            <Link to={`/profile/${user.username}`}>
                                <img src={user.avatar} alt={user.username} className="suggestion-avatar" />
                            </Link>
                            <div className="user-text">
                                <Link to={`/profile/${user.username}`} className="username-link">
                                    <span className="username-bold">{user.username}</span>
                                </Link>
                                <span className="suggestion-reason">Suggested for you</span>
                            </div>
                        </div>
                        <button className="follow-btn">Follow</button>
                    </div>
                ))}
            </div>

            <div className="suggestions-footer">
                <p>About · Help · Press · API · Jobs · Privacy · Terms · Locations · Language · Meta Verified</p>
                <p className="copyright">© 2026 INSTAGRAM FROM META</p>
            </div>
        </div>
    );
};

export default Suggestions;
