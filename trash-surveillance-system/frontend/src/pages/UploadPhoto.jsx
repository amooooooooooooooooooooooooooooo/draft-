import React, { useState } from 'react';
import { photoService } from '../services/api';
import '../styles/UploadPhoto.css';

const UploadPhoto = () => {
  const [file, setFile] = useState(null);
  const [photoDate, setPhotoDate] = useState(new Date().toISOString().slice(0, 16));
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState(null);

  const handleFileChange = (event) => {
    setFile(event.target.files[0]);
    setMessage(null);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!file) {
      setMessage('Please select an image file to upload.');
      return;
    }

    if (!photoDate) {
      setMessage('Please select the photo date and time.');
      return;
    }

    setLoading(true);
    setMessage(null);

    try {
      await photoService.upload(file, new Date(photoDate).toISOString());
      setMessage('Photo uploaded successfully. You can now view it in the photo browser.');
      setFile(null);
      setPhotoDate(new Date().toISOString().slice(0, 16));
      document.getElementById('photo-file-input').value = null;
    } catch (error) {
      console.error('Upload error:', error);
      setMessage('Upload failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="upload-photo-page">
      <h1>Upload Photo</h1>
      <p>
        Use this page to upload a photo from your computer or phone. On mobile, choose the camera option to take a new photo.
      </p>

      <form className="upload-form" onSubmit={handleSubmit}>
        <label htmlFor="photo-file-input">Select Image</label>
        <input
          id="photo-file-input"
          type="file"
          accept="image/*"
          capture="environment"
          onChange={handleFileChange}
        />

        <label htmlFor="photo-date">Photo Date and Time</label>
        <input
          id="photo-date"
          type="datetime-local"
          value={photoDate}
          onChange={(e) => setPhotoDate(e.target.value)}
        />

        <button type="submit" disabled={loading}>
          {loading ? 'Uploading...' : 'Upload Photo'}
        </button>
      </form>

      {message && <div className="upload-message">{message}</div>}
    </div>
  );
};

export default UploadPhoto;
