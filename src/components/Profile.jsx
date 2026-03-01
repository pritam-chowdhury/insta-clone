import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { Settings, Grid3x3, Bookmark, SquareUser, Heart, MessageCircle } from 'lucide-react';
import { currentUser, users } from '../data/dummy';
import './Profile.css';

const Profile = ({ posts }) => {
    const { username } = useParams();
    const [activeTab, setActiveTab] = useState('posts');
    const [profileUser, setProfileUser] = useState(null);

    useEffect(() => {
        // Find user by username
        // Check currentUser first
        if (currentUser.username === username) {
            setProfileUser(currentUser);
        } else {
            // Check other users
            const foundUser = users.find(u => u.username === username);
            if (foundUser) {
                setProfileUser(foundUser);
            } else {
                // Handle user not found (optional: redirect or show error)
                console.log('User not found');
            }
        }
    }, [username]);

    if (!profileUser) {
        return <div className="profile-container">Loading...</div>;
    }

    const isCurrentUser = profileUser.id === currentUser.id;

    // Filter posts for this user from the PASSED props
    const userPosts = posts.filter(post => post.user.id === profileUser.id);
    // If no posts, show empty state or random ones if we want to fake content for others?
    // Let's just show their actual posts from dummy data.
    const displayPosts = userPosts;

    return (
        <div className="profile-container">
            <header className="profile-header">
                <div className="profile-avatar-container">
                    <img src={profileUser.avatar} alt={profileUser.username} className="profile-avatar" />
                </div>

                <div className="profile-info">
                    <div className="profile-username-row">
                        <h2 className="profile-username">{profileUser.username}</h2>
                        {isCurrentUser ? (
                            <>
                                <button className="edit-profile-btn">Edit profile</button>
                                <button className="edit-profile-btn">View archive</button>
                                <button className="settings-btn"><Settings size={24} /></button>
                            </>
                        ) : (
                            <>
                                <button className={`follow-btn ${profileUser.isFollowing ? 'following' : ''}`}>
                                    {profileUser.isFollowing ? 'Following' : 'Follow'}
                                </button>
                                <button className="message-btn">Message</button>
                            </>
                        )}
                    </div>

                    <div className="profile-stats">
                        <div className="stat-item"><span className="stat-value">{displayPosts.length}</span> posts</div>
                        <div className="stat-item"><span className="stat-value">1,234</span> followers</div>
                        <div className="stat-item"><span className="stat-value">567</span> following</div>
                    </div>

                    <div className="profile-bio">
                        <div className="profile-fullname">{profileUser.fullName}</div>
                        <div>Digital Creator 📸</div>
                        <div>Building things with code 💻</div>
                        <div>📍 San Francisco</div>
                    </div>
                </div>
            </header>

            <div className="profile-tabs">
                <div
                    className={`tab-item ${activeTab === 'posts' ? 'active' : ''}`}
                    onClick={() => setActiveTab('posts')}
                >
                    <Grid3x3 size={12} /> POSTS
                </div>
                {isCurrentUser && (
                    <div
                        className={`tab-item ${activeTab === 'saved' ? 'active' : ''}`}
                        onClick={() => setActiveTab('saved')}
                    >
                        <Bookmark size={12} /> SAVED
                    </div>
                )}
                <div
                    className={`tab-item ${activeTab === 'tagged' ? 'active' : ''}`}
                    onClick={() => setActiveTab('tagged')}
                >
                    <SquareUser size={12} /> TAGGED
                </div>
            </div>

            <div className="profile-posts-grid">
                {displayPosts.map((post) => (
                    <div key={post.id} className="grid-post">
                        <img src={post.image} alt="Post" className="grid-post-image" />
                        <div className="grid-post-overlay">
                            <div className="overlay-stat">
                                <Heart size={24} fill="white" /> {post.likes}
                            </div>
                            <div className="overlay-stat">
                                <MessageCircle size={24} fill="white" /> {post.comments}
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Profile;
