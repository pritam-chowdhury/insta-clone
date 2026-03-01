import React from 'react';
import { stories } from '../data/dummy';
import './Stories.css';

const Stories = () => {
    return (
        <div className="stories-container">
            <div className="stories-scroll">
                {stories.map((story) => (
                    <div key={story.id} className="story-item">
                        <div className={`story-ring ${story.isSeen ? 'seen' : ''} ${story.isOwn ? 'own' : ''}`}>
                            <div className="story-avatar-wrapper">
                                <img src={story.user.avatar} alt={story.user.username} className="story-avatar" />
                            </div>
                        </div>
                        <span className="story-username">
                            {story.isOwn ? 'Your story' : story.user.username}
                        </span>
                        {story.isOwn && <div className="add-story-icon">+</div>}
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Stories;
