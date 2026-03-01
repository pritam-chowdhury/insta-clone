import React from 'react';
import Stories from './Stories';
import Post from './Post';
import './Feed.css';

import { Virtuoso } from 'react-virtuoso';

const Feed = ({ posts, onLike, onSave, onComment }) => {
    return (
        <div className="feed-container">
            <div className="feed-content">
                <Virtuoso
                    useWindowScroll
                    data={posts}
                    components={{
                        Header: () => <Stories />,
                        Footer: () => <div style={{ padding: '20px', textAlign: 'center' }}>You're all caught up!</div>
                    }}
                    itemContent={(index, post) => (
                        <div style={{ paddingBottom: '20px' }}>
                            <Post
                                key={post.id}
                                post={post}
                                onLike={onLike}
                                onSave={onSave}
                                onComment={onComment}
                            />
                        </div>
                    )}
                />
            </div>
        </div>
    );
};

export default Feed;
