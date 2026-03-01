import { Link } from 'react-router-dom';
import React, { useState } from 'react';
import { Heart, MessageCircle, Send, Bookmark, MoreHorizontal, Smile } from 'lucide-react';
import './Post.css';

const Post = ({ post, onLike, onSave, onComment }) => {
    const [commentText, setCommentText] = useState('');
    const [isCommentsExpanded, setIsCommentsExpanded] = useState(false);

    const handleLikeClick = () => {
        onLike(post.id);
    };

    const handleSaveClick = () => {
        onSave(post.id);
    };

    const handlePostComment = (e) => {
        e.preventDefault();
        if (commentText.trim()) {
            onComment(post.id, commentText);
            setCommentText('');
            setIsCommentsExpanded(true); // Auto-expand when adding a comment
        }
    };

    // Determine which comments to show
    const commentsToShow = isCommentsExpanded
        ? post.commentsList
        : (post.commentsList ? post.commentsList.slice(0, 2) : []);

    return (
        <article className="post">
            {/* Header */}
            <div className="post-header">
                <div className="post-user-info">
                    <Link to={`/profile/${post.user.username}`} className="post-avatar-ring">
                        <img src={post.user.avatar} alt={post.user.username} className="post-avatar" />
                    </Link>
                    <div className="post-user-details">
                        <Link to={`/profile/${post.user.username}`} className="post-username-link">
                            <span className="post-username">{post.user.username}</span>
                        </Link>
                        <span className="post-time">• {post.timestamp}</span>
                    </div>
                </div>
                {/* ... */}
            </div>

            {/* Image */}
            <div className="post-image-container" onDoubleClick={handleLikeClick}>
                <img src={post.image} alt="Post content" className="post-image" />
                {/* Could add heart animation overlay here */}
            </div>

            {/* Actions */}
            <div className="post-footer">
                <div className="post-actions">
                    <div className="post-actions-left flex gap-4">
                        <button onClick={handleLikeClick} className={`action-btn ${post.isLiked ? 'liked' : ''}`}>
                            <Heart size={24} fill={post.isLiked ? '#ED4956' : 'none'} stroke={post.isLiked ? '#ED4956' : 'currentColor'} />
                        </button>
                        <button className="action-btn">
                            <MessageCircle size={24} />
                        </button>
                        <button className="action-btn">
                            <Send size={24} />
                        </button>
                    </div>
                    <div className="post-actions-right">
                        <button onClick={handleSaveClick} className="action-btn">
                            <Bookmark size={24} fill={post.isSaved ? 'currentColor' : 'none'} />
                        </button>
                    </div>
                </div>

                {/* Likes */}
                <div className="post-likes">
                    {post.likes.toLocaleString()} likes
                </div>

                {/* Caption */}
                <div className="post-caption">
                    <span className="post-username-caption">{post.user.username}</span>
                    <span className="post-text"> {post.caption}</span>
                </div>

                {/* Comments Link */}
                {post.commentsList && post.commentsList.length > 2 && (
                    <div
                        className="post-comments-link"
                        onClick={() => setIsCommentsExpanded(!isCommentsExpanded)}
                    >
                        {isCommentsExpanded ? 'Hide comments' : `View all ${post.commentsList.length} comments`}
                    </div>
                )}

                {/* Comments List */}
                {commentsToShow.map((comment) => (
                    <div key={comment.id} className="post-caption">
                        <span className="post-username-caption">{comment.user.username}</span>
                        <span className="post-text"> {comment.text}</span>
                    </div>
                ))}

                {/* Input */}
                <form className="post-add-comment" onSubmit={handlePostComment}>
                    <input
                        type="text"
                        placeholder="Add a comment..."
                        value={commentText}
                        onChange={(e) => setCommentText(e.target.value)}
                    />
                    <div className="comment-actions">
                        {commentText && <button type="submit" className="post-btn">Post</button>}
                        <Smile size={14} className="emoji-icon" />
                    </div>
                </form>
            </div>
        </article>
    );
};

export default Post;
