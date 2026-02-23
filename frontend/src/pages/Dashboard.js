import React, { useState, useEffect } from 'react';
import axios from 'axios';
import '../pages/Dashboard.css';

const API_BASE = 'http://localhost:5000';

function Dashboard({ members, onRefresh }) {
  const [debts, setDebts] = useState([]);
  const [selectedMember, setSelectedMember] = useState('');
  const [memberDebts, setMemberDebts] = useState({});
  const [loading, setLoading] = useState(false);

  const fetchDebts = async () => {
    setLoading(true);
    try {
      const response = await axios.get(`${API_BASE}/debts`);
      setDebts(response.data);
    } catch (error) {
      console.error('Error fetching debts:', error);
    }
    setLoading(false);
  };

  const fetchMemberDebts = async (member) => {
    try {
      const response = await axios.get(`${API_BASE}/debts?member=${member}`);
      setMemberDebts(response.data.debts);
    } catch (error) {
      console.error('Error fetching member debts:', error);
    }
  };

  useEffect(() => {
    fetchDebts();
  }, []);

  useEffect(() => {
    if (selectedMember) {
      fetchMemberDebts(selectedMember);
    }
  }, [selectedMember]);

  const getTotalOwed = () => {
    return debts.reduce((sum, debt) => sum + debt.amount, 0).toFixed(2);
  };

  return (
    <div className="dashboard">
      <h2> Dashboard</h2>

      <div className="dashboard-container">
        {/* Summary Widget */}
        <div className="summary-widget">
          <h3>Total Amount Owed</h3>
          <p className="total-amount">₹{getTotalOwed()}</p>
          <p className="subtitle">{debts.length} pending transactions</p>
        </div>

        {/* All Debts */}
        <div className="debts-section">
          <h3> All Debts</h3>
          {loading ? (
            <p>Loading debts...</p>
          ) : debts.length === 0 ? (
            <p className="no-data">No debts to settle! </p>
          ) : (
            <div className="debts-list">
              {debts.map((debt, index) => (
                <div key={index} className="debt-card">
                  <div className="debt-info">
                    <span className="debt-from">{debt.from}</span>
                    <span className="debt-arrow">→</span>
                    <span className="debt-to">{debt.to}</span>
                  </div>
                  <div className="debt-amount">₹{debt.amount.toFixed(2)}</div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Member Filter */}
        <div className="member-filter-section">
          <h3> Filter by Member</h3>
          <select
            value={selectedMember}
            onChange={(e) => setSelectedMember(e.target.value)}
            className="member-select"
          >
            <option value="">-- Select a member --</option>
            {members.map((member) => (
              <option key={member} value={member}>
                {member}
              </option>
            ))}
          </select>

          {selectedMember && (
            <div className="member-debts-widget">
              <h4>{selectedMember}'s Debts</h4>
              {Object.keys(memberDebts).length === 0 ? (
                <p className="no-data">No debts for this member</p>
              ) : (
                <div className="member-debts-list">
                  {Object.entries(memberDebts).map(([other, amount]) => (
                    <div key={other} className={`member-debt-item ${amount > 0 ? 'owes' : 'receives'}`}>
                      <span className="member-name">{other}</span>
                      <span className={`amount ${amount > 0 ? 'owes-amount' : 'receives-amount'}`}>
                        {amount > 0 ? `Owes ₹${Math.abs(amount).toFixed(2)}` : `Receives ₹${Math.abs(amount).toFixed(2)}`}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      <button className="refresh-dashboard-btn" onClick={onRefresh}>
         Refresh All Data
      </button>
    </div>
  );
}

export default Dashboard;
