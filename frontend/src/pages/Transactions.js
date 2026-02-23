import React from 'react';
import '../pages/Transactions.css';

function Transactions({ transactions }) {
  const sortedTransactions = [...transactions].reverse();

  return (
    <div className="transactions">
      <h2> Transaction History</h2>

      <div className="transactions-container">
        {transactions.length === 0 ? (
          <p className="no-transactions">No transactions yet. Start by adding an expense!</p>
        ) : (
          <div className="transactions-list">
            {sortedTransactions.map((transaction) => (
              <div key={transaction.id} className="transaction-item">
                <div className="transaction-icon">
                  <span></span>
                </div>
                <div className="transaction-info">
                  <div className="transaction-header">
                    <span className="transaction-payer">{transaction.paidBy}</span>
                    <span className="transaction-description">{transaction.description}</span>
                  </div>
                  <div className="transaction-date">
                    {new Date(transaction.date).toLocaleString()}
                  </div>
                </div>
                <div className="transaction-amount">
                  ₹{transaction.amount.toFixed(2)}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="transaction-summary">
        <h3>Summary</h3>
        <div className="summary-stats">
          <div className="summary-stat">
            <span className="stat-label">Total Transactions</span>
            <span className="stat-value">{transactions.length}</span>
          </div>
          <div className="summary-stat">
            <span className="stat-label">Total Amount</span>
            <span className="stat-value">
              ₹{transactions.reduce((sum, t) => sum + t.amount, 0).toFixed(2)}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Transactions;
