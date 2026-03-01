import React from 'react';
import './Explore.css';
// posts passed as prop now

const Explore = ({ posts }) => {
    return (
        <div className="explore-container">
            <div className="explore-grid">
                {posts.map((post) => (
                    <div key={post.id} className="explore-item">
                        <img src={post.image} alt="Explore content" className="explore-image" />
                        <div className="explore-overlay">
                            <div className="overlay-stat">
                                <i className="fas fa-heart"></i> {post.likes}
                            </div>
                            <div className="overlay-stat">
                                <i className="fas fa-comment"></i> {post.comments}
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Explore;
