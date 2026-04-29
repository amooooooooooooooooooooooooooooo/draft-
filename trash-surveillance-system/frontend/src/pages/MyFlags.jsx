import React, { useState, useEffect } from 'react';
import { flagService } from '../services/api';
import '../styles/MyFlags.css';

const MyFlags = () => {
  const [flags, setFlags] = useState([]);
  const [loading, setLoading] = useState(false);
  const [offset, setOffset] = useState(0);
  const [limit] = useState(20);

  useEffect(() => {
    fetchMyFlags();
  }, [offset]);

  const fetchMyFlags = async () => {
    setLoading(true);
    try {
      const response = await flagService.getUserFlags(limit, offset);
      setFlags(response.data.flags);
    } catch (error) {
      console.error('Error fetching flags:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteFlag = async (flagId) => {
    if (!window.confirm('Are you sure you want to delete this flag?')) {
      return;
    }

    try {
      await flagService.delete(flagId);
      setFlags(flags.filter(f => f.id !== flagId));
      alert('Flag deleted successfully');
    } catch (error) {
      console.error('Error deleting flag:', error);
      alert('Failed to delete flag');
    }
  };

  return (
    <div className="my-flags">
      <h1>My Flagged Problems</h1>

      {loading ? (
        <p>Loading flags...</p>
      ) : flags.length === 0 ? (
        <p>You haven't flagged any problems yet</p>
      ) : (
        <div className="flags-list">
          {flags.map((flag) => (
            <div key={flag.id} className="flag-item">
              <img src={flag.image_url} alt="flagged" />
              <div className="flag-details">
                <h3>Reason: {flag.reason}</h3>
                <p>Notes: {flag.notes || 'N/A'}</p>
                <p>Status: {flag.status}</p>
                <p>Date: {new Date(flag.created_at).toLocaleString()}</p>
                <button onClick={() => handleDeleteFlag(flag.id)}>Delete</button>
              </div>
            </div>
          ))}
        </div>
      )}

      <div className="pagination">
        <button onClick={() => setOffset(Math.max(0, offset - limit))} disabled={offset === 0}>
          Previous
        </button>
        <button onClick={() => setOffset(offset + limit)}>
          Next
        </button>
      </div>
    </div>
  );
};

export default MyFlags;
