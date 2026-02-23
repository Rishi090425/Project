import React, { useState } from 'react';
import '../pages/Members.css';

function Members({ members, onAddMember }) {
  const [memberName, setMemberName] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (memberName.trim()) {
      onAddMember(memberName.trim());
      setMemberName('');
    }
  };

  return (
    <div className="members">
      <h2> Group Members</h2>

      <div className="members-container">
        {/* Add Member Form */}
        <div className="add-member-section">
          <h3>Add New Member</h3>
          <form onSubmit={handleSubmit} className="add-member-form">
            <input
              type="text"
              placeholder="Enter member name"
              value={memberName}
              onChange={(e) => setMemberName(e.target.value)}
              className="member-input"
            />
            <button type="submit" className="add-btn">
               Add Member
            </button>
          </form>
        </div>

        {/* Members List */}
        <div className="members-list-section">
          <h3>Current Members ({members.length})</h3>
          {members.length === 0 ? (
            <p className="no-members">No members yet. Add your first member!</p>
          ) : (
            <div className="members-list">
              {members.map((member, index) => (
                <div key={index} className="member-item">
                  <span className="member-avatar">{member.charAt(0).toUpperCase()}</span>
                  <span className="member-name">{member}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Members;
