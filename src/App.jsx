import React, { useState, useEffect } from 'react';
import Dashboard from './components/Dashboard';
import TransactionList from './components/TransactionList';
import AddTransaction from './components/AddTransaction';

function App() {
  const [transactions, setTransactions] = useState(() => {
    const savedTransactions = localStorage.getItem('transactions');
    return savedTransactions ? JSON.parse(savedTransactions) : [];
  });

  useEffect(() => {
    localStorage.setItem('transactions', JSON.stringify(transactions));
  }, [transactions]);

  const deleteTransaction = (id) => {
    setTransactions(transactions.filter(transaction => transaction.id !== id));
  };

  const addTransaction = (transaction) => {
    setTransactions([transaction, ...transactions]);
  };

  return (
    <div className="container">
      <header style={{ textAlign: 'center', marginBottom: '1rem' }}>
        <h2 style={{ letterSpacing: '2px', color: 'var(--primary)' }}>EXPENSE TRACKER</h2>
      </header>

      <Dashboard transactions={transactions} />

      <TransactionList
        transactions={transactions}
        deleteTransaction={deleteTransaction}
      />

      <AddTransaction addTransaction={addTransaction} />
    </div>
  );
}

export default App;
