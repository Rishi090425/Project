# Expense Sharing System

A full-stack web application that allows a group of people to track shared expenses and automatically calculate who owes whom.

## 📋 Features

✅ **Add & Manage Group Members** - Add members (no duplicates)
✅ **Track Expenses** - Record who paid and amount
✅ **Automatic Debt Calculation** - Equal split among all members
✅ **Pair-wise Debt Model** - Shows X owes Y → Amount
✅ **Internal Cancellation** - Automatically settles mutual debts
✅ **Dashboard View** - Visual representation of all debts
✅ **Member Filter** - View individual member's debts
✅ **Transaction History** - Complete record of all expenses

## 🏗️ Project Structure

```
PEP MINOR PROJECT 2/
├── backend/                    # Express.js server
│   ├── server.js              # Main server & API routes
│   ├── package.json
│   ├── data/
│   │   └── expenses.json      # JSON data storage
│   └── routes/                # Organized route files (optional)
├── frontend/                   # React application
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── App.js             # Main app component
│   │   ├── App.css
│   │   ├── index.js           # Entry point
│   │   ├── index.css
│   │   ├── components/        # Reusable components
│   │   └── pages/             # Page components
│   │       ├── Dashboard.js
│   │       ├── Members.js
│   │       ├── Expenses.js
│   │       └── Transactions.js
│   └── package.json
└── README.md
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm (comes with Node.js)

### Installation & Setup

#### 1. Backend Setup

```bash
cd backend
npm install
npm start
```

The backend will run on `http://localhost:5000`

#### 2. Frontend Setup (in a new terminal)

```bash
cd frontend
npm install
npm start
```

The frontend will open at `http://localhost:3000`

## 🔌 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/members` | Add a new member |
| GET | `/members` | Get all members |
| POST | `/expenses` | Add a new expense |
| GET | `/expenses` | Get all expenses |
| GET | `/debts` | Get all debts |
| GET | `/debts?member=John` | Get debts for specific member |
| GET | `/transactions` | Get transaction history |

### Example API Usage

**Add a Member:**
```json
POST /members
{
  "name": "John"
}
```

**Add an Expense:**
```json
POST /expenses
{
  "paidBy": "John",
  "amount": 300,
  "description": "Dinner"
}
```

**Get All Debts:**
```json
GET /debts
Response: [
  { "from": "Alice", "to": "John", "amount": 150, "type": "owes" }
]
```

## 💡 How the Debt System Works

1. **Equal Split**: When an expense is added, the amount is split equally among all members
2. **Pair-wise Tracking**: System calculates who owes whom
3. **Automatic Cancellation**: If A owes B and B owes A, only the net difference is shown
4. **Real-time Updates**: Debts recalculate instantly after each expense

### Example Scenario

**Scenario:**
- Members: Alice, Bob, Charlie
- Alice pays ₹300 for dinner (split: ₹100 each)
- Bob pays ₹90 for dessert (split: ₹30 each)

**Debts Calculated:**
- Bob owes Alice: ₹70 (₹100 - ₹30)
- Charlie owes Alice: ₹100
- Charlie owes Bob: ₹30

## 🎨 UI Features

- **Dashboard**: Color-coded debt visualization
  - 🔴 Red = Owes money
  - 🟢 Green = Receives money
- **Responsive Design**: Works on desktop and mobile
- **Real-time Updates**: Click refresh to sync changes
- **Transaction History**: Complete expense log with timestamps

## 🔄 Data Persistence

All data is stored in a JSON file (`backend/data/expenses.json`):
```json
{
  "members": ["Alice", "Bob"],
  "expenses": [
    {
      "id": 1234567890,
      "paidBy": "Alice",
      "amount": 300,
      "description": "Dinner",
      "date": "2026-02-23T10:30:00Z"
    }
  ],
  "transactions": [...]
}
```

## 🛠️ Technical Stack

| Component | Technology |
|-----------|-----------|
| Frontend | React, JavaScript, CSS |
| Backend | Node.js, Express.js |
| Storage | JSON (fs module) |
| API Communication | Axios, Fetch API |
| Styling | CSS3 with Gradients |

## 📝 Usage Example

1. **Open the application** at `http://localhost:3000`

2. **Add Members** (Members page):
   - Enter "Alice" → Click "Add Member"
   - Enter "Bob" → Click "Add Member"
   - Enter "Charlie" → Click "Add Member"

3. **Record Expenses** (Expenses page):
   - Paid By: Alice
   - Amount: 300
   - Description: Dinner
   - Click "Add Expense"

4. **View Debts** (Dashboard):
   - See all pending transactions color-coded
   - Select a member to see their individual debts

5. **Check History** (History page):
   - Review all recorded expenses with timestamps

## 🐛 Troubleshooting

**Backend not starting?**
- Ensure Node.js is installed: `node --version`
- Clear node_modules: `rm -rf node_modules && npm install`
- Check if port 5000 is available

**CORS errors?**
- Ensure backend is running on port 5000
- Check that frontend is calling correct API URLs

**Data not persisting?**
- Check write permissions in `backend/data/` folder
- Ensure `expenses.json` file exists

## 🎓 Learning Outcomes

This project demonstrates:
- ✅ REST API design with Express.js
- ✅ File-based JSON persistence
- ✅ React component architecture
- ✅ API integration from frontend
- ✅ Business logic implementation (debt calculation)
- ✅ State management in React
- ✅ CSS styling & responsive design
- ✅ Asynchronous data handling with Axios

## 📄 License

This is a learning project for educational purposes.

---

**Created**: February 2026
**Status**: Complete & Functional
