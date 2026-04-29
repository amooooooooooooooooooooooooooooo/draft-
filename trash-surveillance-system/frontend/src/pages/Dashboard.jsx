import React, { useState, useEffect } from 'react';
import { analyticsService, flagService } from '../services/api';
import { Line, Bar } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';
import '../styles/Dashboard.css';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend
);

const Dashboard = () => {
  const [summary, setSummary] = useState(null);
  const [trendData, setTrendData] = useState(null);
  const [historicalRecords, setHistoricalRecords] = useState([]);
  const [days, setDays] = useState(30);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchDashboardData();
  }, [days]);

  const fetchDashboardData = async () => {
    setLoading(true);
    try {
      const [summaryRes, trendRes, recordsRes] = await Promise.all([
        analyticsService.getSummary(),
        analyticsService.getTrendData(days),
        flagService.getAll(50, 0),
      ]);

      setSummary(summaryRes.data.today);
      setTrendData(trendRes.data);
      setHistoricalRecords(recordsRes.data.flags);
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleExport = async () => {
    try {
      const response = await analyticsService.exportReport(null, null);
      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', 'trash-surveillance-report.csv');
      document.body.appendChild(link);
      link.click();
      link.parentElement.removeChild(link);
    } catch (error) {
      console.error('Error exporting report:', error);
      alert('Failed to export report');
    }
  };

  if (loading) return <div className="dashboard"><p>Loading...</p></div>;

  return (
    <div className="dashboard">
      <h1>Manager Dashboard</h1>

      <div className="summary-cards">
        {summary && (
          <>
            <div className="card">
              <h3>Today's Photos</h3>
              <p className="number">{summary.photosCount}</p>
            </div>
            <div className="card">
              <h3>Today's Flags</h3>
              <p className="number">{summary.flagsCount}</p>
            </div>
            <div className="card">
              <h3>Flag Rate</h3>
              <p className="number">{summary.flagRate}%</p>
            </div>
          </>
        )}
      </div>

      <div className="controls">
        <select value={days} onChange={(e) => setDays(parseInt(e.target.value))}>
          <option value={7}>Last 7 Days</option>
          <option value={30}>Last 30 Days</option>
          <option value={90}>Last 90 Days</option>
        </select>
        <button onClick={fetchDashboardData} disabled={loading}>
          {loading ? 'Refreshing...' : 'Refresh Data'}
        </button>
        <button onClick={handleExport}>Export Report</button>
      </div>

      <div className="charts">
        {trendData && (
          <>
            <div className="chart-container">
              <h2>Photos vs Flags Trend</h2>
              <Bar
                data={{
                  labels: trendData.labels,
                  datasets: [
                    {
                      label: 'Total Photos',
                      data: trendData.photos,
                      borderColor: 'rgb(75, 192, 192)',
                      backgroundColor: 'rgba(75, 192, 192, 0.5)',
                    },
                    {
                      label: 'Total Flags',
                      data: trendData.flags,
                      borderColor: 'rgb(255, 99, 132)',
                      backgroundColor: 'rgba(255, 99, 132, 0.5)',
                    },
                  ],
                }}
              />
            </div>

            <div className="chart-container">
              <h2>Flag Rate Trend</h2>
              <Line
                data={{
                  labels: trendData.labels,
                  datasets: [
                    {
                      label: 'Flag Rate (%)',
                      data: trendData.flagRate,
                      borderColor: 'rgb(54, 162, 235)',
                      backgroundColor: 'rgba(54, 162, 235, 0.2)',
                    },
                  ],
                }}
              />
            </div>
          </>
        )}
      </div>

      <div className="historical-records">
        <h2>Recent Flagged Items</h2>
        <table>
          <thead>
            <tr>
              <th>Date</th>
              <th>Reason</th>
              <th>Staff</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {historicalRecords.slice(0, 10).map((record) => (
              <tr key={record.id}>
                <td>{new Date(record.flag_date).toLocaleString()}</td>
                <td>{record.reason}</td>
                <td>{record.username}</td>
                <td>{record.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Dashboard;
