import React, { useState, useEffect, useContext } from 'react';
import { photoService, flagService } from '../services/api';
import { AuthContext } from '../context/AuthContext';
import '../styles/PhotoBrowser.css';

const PhotoBrowser = () => {
  const [photos, setPhotos] = useState([]);
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [loading, setLoading] = useState(false);
  const [selectedPhoto, setSelectedPhoto] = useState(null);
  const [flagReason, setFlagReason] = useState('');
  const [flagNotes, setFlagNotes] = useState('');
  const [showFlagModal, setShowFlagModal] = useState(false);
  const [offset, setOffset] = useState(0);
  const [limit] = useState(20);
  const [flaggedPhotoIds, setFlaggedPhotoIds] = useState(new Set());

  const { user } = useContext(AuthContext);

  useEffect(() => {
    fetchPhotos();
    fetchFlags();
  }, [selectedDate, offset]);

  const fetchPhotos = async () => {
    setLoading(true);
    try {
      const startDate = new Date(selectedDate);
      const endDate = new Date(selectedDate);
      endDate.setDate(endDate.getDate() + 1);

      const response = await photoService.getByDateRange(
        startDate.toISOString(),
        endDate.toISOString(),
        limit,
        offset
      );

      setPhotos(response.data.photos);
    } catch (error) {
      console.error('Error fetching photos:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchFlags = async () => {
    try {
      const startDate = new Date(selectedDate);
      const endDate = new Date(selectedDate);
      endDate.setDate(endDate.getDate() + 1);

      const response = await flagService.getByDateRange(
        startDate.toISOString(),
        endDate.toISOString()
      );

      const flaggedIds = new Set(response.data.flags.map(f => f.photo_id));
      setFlaggedPhotoIds(flaggedIds);
    } catch (error) {
      console.error('Error fetching flags:', error);
    }
  };

  const handleFlagPhoto = (photo) => {
    if (flaggedPhotoIds.has(photo.id)) {
      alert('This photo has already been flagged.');
      return;
    }
    setSelectedPhoto(photo);
    setShowFlagModal(true);
  };

  const handleSubmitFlag = async () => {
    if (!flagReason) {
      alert('Please enter a reason for flagging');
      return;
    }

    try {
      await flagService.create(selectedPhoto.id, flagReason, flagNotes);
      setShowFlagModal(false);
      setFlagReason('');
      setFlagNotes('');
      setSelectedPhoto(null);
      alert('Photo flagged successfully');
      fetchFlags(); // Refresh flagged status
    } catch (error) {
      console.error('Error flagging photo:', error);
      alert('Failed to flag photo');
    }
  };

  return (
    <div className="photo-browser">
      <h1>Photo Browser</h1>
      
      <div className="controls">
        <div className="date-picker">
          <label htmlFor="date">Select Date:</label>
          <input
            id="date"
            type="date"
            value={selectedDate}
            onChange={(e) => {
              setSelectedDate(e.target.value);
              setOffset(0);
            }}
          />
        </div>
      </div>

      {loading ? (
        <p>Loading photos...</p>
      ) : photos.length === 0 ? (
        <p>No photos found for this date</p>
      ) : (
        <div className="photo-grid">
          {photos.map((photo) => {
            const isFlagged = flaggedPhotoIds.has(photo.id);
            return (
              <div key={photo.id} className={`photo-card ${isFlagged ? 'flagged' : ''}`}>
                <img
                  src={photo.image_url}
                  alt="trash"
                  onClick={() => handleFlagPhoto(photo)}
                />
                <div className="photo-info">
                  <p>
                    {new Date(photo.photo_date).toLocaleString()}
                  </p>
                  <button 
                    onClick={() => handleFlagPhoto(photo)}
                    disabled={isFlagged}
                  >
                    {isFlagged ? 'Already Flagged' : 'Flag as Problem'}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {showFlagModal && (
        <div className="modal-overlay">
          <div className="modal">
            <h2>Flag Photo as Problem</h2>
            <img src={selectedPhoto?.image_url} alt="selected" />
            
            <div className="form-group">
              <label htmlFor="reason">Reason *:</label>
              <select
                id="reason"
                value={flagReason}
                onChange={(e) => setFlagReason(e.target.value)}
              >
                <option value="">Select a reason</option>
                <option value="mixed_waste">Mixed Waste</option>
                <option value="wrong_bin">Wrong Recycling Bin</option>
                <option value="overflowing">Overflowing</option>
                <option value="other">Other</option>
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="notes">Notes:</label>
              <textarea
                id="notes"
                value={flagNotes}
                onChange={(e) => setFlagNotes(e.target.value)}
                rows="3"
              />
            </div>

            <div className="modal-buttons">
              <button onClick={handleSubmitFlag}>Submit</button>
              <button onClick={() => {
                setShowFlagModal(false);
                setFlagReason('');
                setFlagNotes('');
              }}>Cancel</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default PhotoBrowser;
