const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Data file path
const dataFile = path.join(__dirname, 'data', 'expenses.json');

// Helper functions to read/write data
function readData() {
  try {
    const data = fs.readFileSync(dataFile, 'utf-8');
    return JSON.parse(data);
  } catch {
    return { members: [], expenses: [], transactions: [] };
  }
}

function writeData(data) {
  fs.writeFileSync(dataFile, JSON.stringify(data, null, 2));
}

// Calculate debts based on expenses
function calculateDebts(expenses, members) {
  const debts = {};
  const memberSet = new Set(members);

  // Initialize debts object
  members.forEach(member => {
    debts[member] = {};
    members.forEach(other => {
      if (member !== other) {
        debts[member][other] = 0;
      }
    });
  });

  // Process each expense
  expenses.forEach(expense => {
    if (!memberSet.has(expense.paidBy)) return;

    const amount = parseFloat(expense.amount);
    const splitAmount = amount / members.length;

    members.forEach(member => {
      if (member !== expense.paidBy) {
        debts[member][expense.paidBy] += splitAmount;
      }
    });
  });

  // Internal cancellation - net off debts
  members.forEach(memberA => {
    members.forEach(memberB => {
      if (memberA !== memberB) {
        const aOwesB = debts[memberA][memberB] || 0;
        const bOwesA = debts[memberB][memberA] || 0;

        if (aOwesB > 0 && bOwesA > 0) {
          const netAmount = aOwesB - bOwesA;
          if (netAmount > 0) {
            debts[memberA][memberB] = netAmount;
            debts[memberB][memberA] = 0;
          } else {
            debts[memberA][memberB] = 0;
            debts[memberB][memberA] = -netAmount;
          }
        }
      }
    });
  });

  return debts;
}

// ============ MEMBERS ROUTES ============

// GET /members - Get all members
app.get('/members', (req, res) => {
  const data = readData();
  res.json(data.members);
});

// POST /members - Add a new member
app.post('/members', (req, res) => {
  const { name } = req.body;

  if (!name || typeof name !== 'string' || name.trim() === '') {
    return res.status(400).json({ error: 'Invalid member name' });
  }

  const data = readData();
  const trimmedName = name.trim();

  // Check for duplicates
  if (data.members.includes(trimmedName)) {
    return res.status(400).json({ error: 'Member already exists' });
  }

  data.members.push(trimmedName);
  writeData(data);

  res.status(201).json({ message: 'Member added', member: trimmedName });
});

// ============ EXPENSES ROUTES ============

// GET /expenses - Get all expenses
app.get('/expenses', (req, res) => {
  const data = readData();
  res.json(data.expenses);
});

// POST /expenses - Add a new expense
app.post('/expenses', (req, res) => {
  const { paidBy, amount, description } = req.body;

  if (!paidBy || !amount || !description) {
    return res.status(400).json({ error: 'Missing required fields' });
  }

  if (isNaN(amount) || parseFloat(amount) <= 0) {
    return res.status(400).json({ error: 'Invalid amount' });
  }

  const data = readData();

  if (!data.members.includes(paidBy)) {
    return res.status(400).json({ error: 'Invalid payer member' });
  }

  const expense = {
    id: Date.now(),
    paidBy: paidBy,
    amount: parseFloat(amount),
    description: description.trim(),
    date: new Date().toISOString()
  };

  data.expenses.push(expense);
  data.transactions.push(expense);
  writeData(data);

  res.status(201).json({ message: 'Expense added', expense });
});

// ============ DEBTS ROUTES ============

// GET /debts - Get all debts with optional member filter
app.get('/debts', (req, res) => {
  const { member } = req.query;
  const data = readData();

  const debts = calculateDebts(data.expenses, data.members);

  if (member) {
    if (!data.members.includes(member)) {
      return res.status(400).json({ error: 'Member not found' });
    }
    return res.json({ member, debts: debts[member] || {} });
  }

  // Return formatted debt list: { from, to, amount, type }
  const debtList = [];
  const processedPairs = new Set();

  Object.entries(debts).forEach(([debtor, creditors]) => {
    Object.entries(creditors).forEach(([creditor, amount]) => {
      if (amount > 0 && !processedPairs.has(`${creditor}-${debtor}`)) {
        debtList.push({
          from: debtor,
          to: creditor,
          amount: amount,
          type: 'owes'
        });
        processedPairs.add(`${debtor}-${creditor}`);
      }
    });
  });

  res.json(debtList);
});

// ============ TRANSACTIONS ROUTES ============

// GET /transactions - Get all transactions (history)
app.get('/transactions', (req, res) => {
  const data = readData();
  res.json(data.transactions);
});

// ============ START SERVER ============

app.listen(PORT, () => {
  console.log(`Backend server running on http://localhost:${PORT}`);
});
