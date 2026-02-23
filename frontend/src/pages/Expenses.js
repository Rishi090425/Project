import React, { useState } from 'react';
import '../pages/Expenses.css';

function Expenses({ members, expenses, onAddExpense }) {
  const [paidBy, setPaidBy] = useState('');
  const [amount, setAmount] = useState('');
  const [description, setDescription] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (paidBy && amount && description) {
      onAddExpense(paidBy, parseFloat(amount), description);
      setPaidBy('');
      setAmount('');
      setDescription('');
    }
  };

  const getTotalExpense = () => {
    return expenses.reduce((sum, exp) => sum + exp.amount, 0).toFixed(2);
  };

  return (
    <div className="expenses">
      <h2> Expenses</h2>

      <div className="expenses-container">
        {/* Add Expense Form */}
        <div className="add-expense-section">
          <h3>Add New Expense</h3>
          <form onSubmit={handleSubmit} className="expense-form">
            <div className="form-group">
              <label>Paid By</label>
              <select
                value={paidBy}
                onChange={(e) => setPaidBy(e.target.value)}
                className="form-input"
                required
              >
                <option value="">-- Select member --</option>
                {members.map((member) => (
                  <option key={member} value={member}>
                    {member}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label>Amount (₹)</label>
              <input
                type="number"
                step="0.01"
                min="0"
                placeholder="Enter amount"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                className="form-input"
                required
              />
            </div>

            <div className="form-group">
              <label>Description</label>
              <input
                type="text"
                placeholder="e.g., Dinner, Movie tickets"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="form-input"
                required
              />
            </div>

            <button type="submit" className="submit-btn">
               Add Expense
            </button>
          </form>
        </div>

        {/* Expenses Stats */}
        <div className="expenses-stats">
          <div className="stat-card">
            <h4>Total Expenses</h4>
            <p className="stat-amount">₹{getTotalExpense()}</p>
          </div>
          <div className="stat-card">
            <h4>Number of Expenses</h4>
            <p className="stat-amount">{expenses.length}</p>
          </div>
        </div>
      </div>

      {/* Expenses List */}
      <div className="expenses-list-section">
        <h3>All Expenses</h3>
        {expenses.length === 0 ? (
          <p className="no-expenses">No expenses recorded yet.</p>
        ) : (
          <div className="expenses-list">
            {expenses.map((expense) => (
              <div key={expense.id} className="expense-item">
                <div className="expense-details">
                  <div className="expense-payer">
                    <span className="payer-name">{expense.paidBy}</span>
                    <span className="payer-tag">Paid</span>
                  </div>
                  <div className="expense-description">{expense.description}</div>
                  <div className="expense-date">
                    {new Date(expense.date).toLocaleDateString()} {new Date(expense.date).toLocaleTimeString()}
                  </div>
                </div>
                <div className="expense-amount">₹{expense.amount.toFixed(2)}</div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default Expenses;
