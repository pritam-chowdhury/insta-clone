import React, { useState, useRef } from 'react';
import { ArrowLeft } from 'lucide-react';
import { currentUser } from '../data/dummy';
import './CreatePostModal.css';

const CreatePostModal = ({ isOpen, onClose, onPostCreate }) => {
    const [file, setFile] = useState(null);
    const [preview, setPreview] = useState(null);
    const [caption, setCaption] = useState('');
    const fileInputRef = useRef(null);

    if (!isOpen) return null;

    const handleOverlayClick = (e) => {
        if (e.target === e.currentTarget) {
            resetAndClose();
        }
    };

    const resetAndClose = () => {
        setFile(null);
        setPreview(null);
        setCaption('');
        onClose();
    };

    const handleFileSelect = (e) => {
        const selectedFile = e.target.files[0];
        if (selectedFile) {
            setFile(selectedFile);
            const objectUrl = URL.createObjectURL(selectedFile);
            setPreview(objectUrl);
        }
    };

    const triggerFileInput = () => {
        fileInputRef.current.click();
    };

    const handleShare = () => {
        if (preview) {
            onPostCreate({
                image: preview,
                caption: caption
            });
            resetAndClose();
        }
    };

    const handleBack = () => {
        setFile(null);
        setPreview(null);
        setCaption('');
    };

    return (
        <div className="modal-overlay" onClick={handleOverlayClick}>
            <div className={`modal-content ${preview ? 'expanded' : ''}`}>
                <div className="modal-header">
                    {preview ? (
                        <button className="header-btn-left" onClick={handleBack}>
                            <ArrowLeft size={24} />
                        </button>
                    ) : <div style={{ width: 24 }}></div>} {/* Spacer */}

                    <span className="modal-title">{preview ? 'Create new post' : 'Create new post'}</span>

                    {preview ? (
                        <button className="header-btn" onClick={handleShare}>Share</button>
                    ) : <div style={{ width: 24 }}></div>}
                </div>

                <div className="modal-body">
                    {!preview ? (
                        <div className="upload-placeholder">
                            <div className="upload-icon-container">
                                <svg aria-label="Icon to represent media such as images or videos" className="x1lliihq x1n2onr6 x5n08af" fill="currentColor" height="77" role="img" viewBox="0 0 97.6 77.3" width="96"><path d="M16.3 24h.3c2.8-.2 4.9-2.6 4.8-5.4-.2-2.8-2.6-4.9-5.4-4.8s-4.9 2.6-4.8 5.4c.1 2.7 2.4 4.8 5.1 4.8zm-2.4-7.2c.5-.6 1.3-1 2.1-1h.2c1.7 0 3.1 1.4 3.1 3.1 0 1.7-1.4 3.1-3.1 3.1-1.7 0-3.1-1.4-3.1-3.1 0-.8.3-1.5.8-2.1z" fill="currentColor"></path><path d="M84.7 18.4 58 16.9l-.2-3c-.3-5.7-5.2-10.1-11-9.8L12.9 6c-5.7.3-10.1 5.3-9.8 11L5 51v.8c.7 5.2 5.1 9.1 10.3 9.1h.6l21.7-1.2v.6c-.3 5.7 4 10.7 9.8 11l34 2h.6c5.5 0 10.1-4.3 10.4-9.8l2-34c.4-5.8-4-10.7-9.7-11.1zM7.2 10.8C8.7 9.1 10.8 8.1 13 8l34-1.9c4.6-.3 8.6 3.3 8.9 7.9l.2 2.8-5.3-.3c-5.7-.3-10.7 4-11 9.8l-.6 9.5-9.5 10.7c-.2.3-.6.4-1 .5-.4 0-.7-.1-1-.4l-7.8-7c-1.4-1.3-3.5-1.1-4.9.3L7 45.5c-1.7-3.5-1.5-7.5.3-11.2zm51.4 39.3c0 3.3-2.6 6-5.9 6.1l-20 .9-8.3-7.5 7.6-6.8c.8-.7 2-1 3-.7s1.7 1.2 2 2.3l4.5 17c.2.7.9 1.2 1.7 1.2l.5-.1c.8-.2 1.4-.9 1.4-1.7l-2.4-18c-.8-6.1 3.5-11.6 9.5-11.9l5.3.3-18.9 33.1zm19.8-19.1-1.4 24.3c-.3 4.6-4.3 8.2-8.9 7.9l-34-2c-4.6-.3-8.2-4.3-7.9-8.9l2-34c.3-4.4 3.9-7.9 8.4-7.9h.5l34 2c4.7.3 8.2 4.3 7.9 8.9z" fill="currentColor"></path><path d="M78.2 41.6 61.3 30.5c-2.1-1.4-4.9-.8-6.2 1.3-.4.7-.7 1.4-.7 2.2l-1.2 20.1c-.1 2.5 1.7 4.6 4.2 4.8h.3c.7 0 1.4-.2 2-.5l18-9c2.2-1.1 3.1-3.8 2-6-.4-.7-.9-1.3-1.5-1.8zm-1.4 6-18 9c-.4.2-.8.3-1.3.3-.4 0-.9-.2-1.2-.4-.7-.5-1.2-1.3-1.1-2.2l1.2-20.1c.1-.9.6-1.7 1.4-2.1.8-.4 1.7-.3 2.5.1L77 43.3c1.2.8 1.5 2.3.7 3.4-.2.4-.5.7-.9.9z" fill="currentColor"></path></svg>
                            </div>
                            <h2 className="drag-drop-text">Drag photos and videos here</h2>
                            <button className="select-btn" onClick={triggerFileInput}>Select from computer</button>
                            <input
                                type="file"
                                ref={fileInputRef}
                                onChange={handleFileSelect}
                                accept="image/*"
                                style={{ display: 'none' }}
                            />
                        </div>
                    ) : (
                        <div className="share-container">
                            <div className="share-image-container">
                                <img src={preview} alt="Preview" className="preview-image" />
                            </div>
                            <div className="share-details">
                                <div className="user-info">
                                    <img src={currentUser.avatar} alt={currentUser.username} className="user-avatar" />
                                    <span className="username">{currentUser.username}</span>
                                </div>
                                <textarea
                                    className="caption-input"
                                    placeholder="Write a caption..."
                                    value={caption}
                                    onChange={(e) => setCaption(e.target.value)}
                                    maxLength="2200"
                                />
                                <div className="caption-footer">
                                    {/* Emoji picker or character count could go here */}
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default CreatePostModal;
