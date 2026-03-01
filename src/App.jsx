import React, { useState } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Feed from './components/Feed';
import Suggestions from './components/Suggestions';
import Login from './components/Login';
import CreatePostModal from './components/CreatePostModal';
import Profile from './components/Profile';
import { posts as initialPosts, currentUser } from './data/dummy';
import './App.css';

import Signup from './components/Signup';
import Explore from './components/Explore';
import Messages from './components/Messages';
import Notifications from './components/Notifications';

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(() => {
    return localStorage.getItem('isAuthenticated') === 'true';
  });
  const [isSignup, setIsSignup] = useState(false);
  const [isCreatePostOpen, setIsCreatePostOpen] = useState(false);
  const [posts, setPosts] = useState(initialPosts);

  const handleLogin = () => {
    localStorage.setItem('isAuthenticated', 'true');
    setIsAuthenticated(true);
  };

  const handleCreatePost = (postData) => {
    const newPost = {
      id: Date.now(),
      user: currentUser,
      image: postData.image,
      caption: postData.caption,
      likes: 0,
      timestamp: 'Just now',
      comments: 0,
      commentsList: [],
      isLiked: false,
      isSaved: false,
    };
    setPosts([newPost, ...posts]);
  };

  const handleLogout = () => {
    localStorage.removeItem('isAuthenticated');
    setIsAuthenticated(false);
  };

  const openCreatePostModal = () => {
    setIsCreatePostOpen(true);
  };

  const closeCreatePostModal = () => {
    setIsCreatePostOpen(false);
  };

  const handleLike = (postId) => {
    setPosts(posts.map(post => {
      if (post.id === postId) {
        return {
          ...post,
          isLiked: !post.isLiked,
          likes: post.isLiked ? post.likes - 1 : post.likes + 1
        };
      }
      return post;
    }));
  };

  const handleSave = (postId) => {
    setPosts(posts.map(post => {
      if (post.id === postId) {
        return {
          ...post,
          isSaved: !post.isSaved
        };
      }
      return post;
    }));
  };

  const handleAddComment = (postId, commentText) => {
    setPosts(posts.map(post => {
      if (post.id === postId) {
        const newComment = {
          id: Date.now(),
          user: currentUser,
          text: commentText,
          timestamp: 'Just now'
        };
        return {
          ...post,
          comments: post.comments + 1,
          commentsList: [newComment, ...(post.commentsList || [])]
        };
      }
      return post;
    }));
  };

  if (!isAuthenticated) {
    if (isSignup) {
      return <Signup onSignup={handleLogin} onSwitchToLogin={() => setIsSignup(false)} />;
    }
    return <Login onLogin={handleLogin} onSwitchToSignup={() => setIsSignup(true)} />;
  }

  return (
    <div className="app-layout">
      <Sidebar onLogout={handleLogout} onCreateClick={openCreatePostModal} />
      <main className="main-content">
        <Routes>
          <Route path="/" element={
            <div className="content-container">
              <Feed
                posts={posts}
                onLike={handleLike}
                onSave={handleSave}
                onComment={handleAddComment}
              />
              <Suggestions />
            </div>
          } />
          <Route path="/explore" element={<Explore posts={posts} />} />
          <Route path="/messages" element={<Messages />} />
          <Route path="/notifications" element={<Notifications />} />
          <Route path="/profile/:username" element={<Profile posts={posts} />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <CreatePostModal
        isOpen={isCreatePostOpen}
        onClose={closeCreatePostModal}
        onPostCreate={handleCreatePost}
      />
    </div>
  );
}

export default App;
