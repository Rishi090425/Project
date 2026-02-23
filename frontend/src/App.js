import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Dashboard from './pages/Dashboard';
import Members from './pages/Members';
import Expenses from './pages/Expenses';
import Transactions from './pages/Transactions';
import './App.css';

const API_BASE = 'http://localhost:5000';

function App() {
  const [currentPage, setCurrentPage] = useState('dashboard');
  const [members, setMembers] = useState([]);
  const [expenses, setExpenses] = useState([]);
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(false);

  // Fetch members
  const fetchMembers = async () => {
    try {
      const response = await axios.get(`${API_BASE}/members`);
      setMembers(response.data);
    } catch (error) {
      console.error('Error fetching members:', error);
    }
  };

  // Fetch expenses
  const fetchExpenses = async () => {
    try {
      const response = await axios.get(`${API_BASE}/expenses`);
      setExpenses(response.data);
    } catch (error) {
      console.error('Error fetching expenses:', error);
    }
  };

  // Fetch transactions
  const fetchTransactions = async () => {
    try {
      const response = await axios.get(`${API_BASE}/transactions`);
      setTransactions(response.data);
    } catch (error) {
      console.error('Error fetching transactions:', error);
    }
  };

  // Refresh all data
  const refreshData = async () => {
    setLoading(true);
    await Promise.all([fetchMembers(), fetchExpenses(), fetchTransactions()]);
    setLoading(false);
  };

  useEffect(() => {
    refreshData();
  }, []);

  const handleAddMember = async (name) => {
    try {
      await axios.post(`${API_BASE}/members`, { name });
      fetchMembers();
    } catch (error) {
      alert(error.response?.data?.error || 'Error adding member');
    }
  };

  const handleAddExpense = async (paidBy, amount, description) => {
    try {
      await axios.post(`${API_BASE}/expenses`, { paidBy, amount, description });
      fetchExpenses();
      fetchTransactions();
    } catch (error) {
      alert(error.response?.data?.error || 'Error adding expense');
    }
  };

  return (
    <div className="app">
      <header className="header">
        <h1> Expense Sharing System</h1>
        <p>Track shared expenses and settle debts instantly</p>
      </header>

      <nav className="navigation">
        <button
          className={`nav-btn ${currentPage === 'dashboard' ? 'active' : ''}`}
          onClick={() => setCurrentPage('dashboard')}
        >
          Dashboard
        </button>
        <button
          className={`nav-btn ${currentPage === 'members' ? 'active' : ''}`}
          onClick={() => setCurrentPage('members')}
        >
           Members
        </button>
        <button
          className={`nav-btn ${currentPage === 'expenses' ? 'active' : ''}`}
          onClick={() => setCurrentPage('expenses')}
        >
          Expenses
        </button>
        <button
          className={`nav-btn ${currentPage === 'transactions' ? 'active' : ''}`}
          onClick={() => setCurrentPage('transactions')}
        >
          History
        </button>
        <button className="nav-btn refresh-btn" onClick={refreshData}>
          Refresh
        </button>
      </nav>

      <main className="main-content">
        {loading && <p className="loading">Loading...</p>}
        {!loading && currentPage === 'dashboard' && (
          <Dashboard members={members} onRefresh={refreshData} />
        )}
        {!loading && currentPage === 'members' && (
          <Members members={members} onAddMember={handleAddMember} />
        )}
        {!loading && currentPage === 'expenses' && (
          <Expenses members={members} expenses={expenses} onAddExpense={handleAddExpense} />
        )}
        {!loading && currentPage === 'transactions' && (
          <Transactions transactions={transactions} />
        )}
      </main>

      <footer className="footer">
        <p>Expense Sharing System © 2026</p>
      </footer>
    </div>
  );
}

export default App;
