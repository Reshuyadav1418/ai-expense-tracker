import React from 'react';

const Dashboard = ({ transactions }) => {
    const amounts = transactions.map(transaction => transaction.amount);

    const total = amounts.reduce((acc, item) => (acc += item), 0).toFixed(2);

    const income = amounts
        .filter(item => item > 0)
        .reduce((acc, item) => (acc += item), 0)
        .toFixed(2);

    const expense = (
        amounts.filter(item => item < 0).reduce((acc, item) => (acc += item), 0) *
        -1
    ).toFixed(2);

    return (
        <div className="container animate-fade">
            <div className="glass-card" style={{ textAlign: 'center' }}>
                <p className="text-muted">TOTAL BALANCE</p>
                <h1 style={{ fontSize: '2.5rem', margin: '0.5rem 0' }}>${total}</h1>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div className="glass-card">
                    <p className="text-muted">INCOME</p>
                    <h2 className="income-text">+${income}</h2>
                </div>
                <div className="glass-card">
                    <p className="text-muted">EXPENSE</p>
                    <h2 className="expense-text">-${expense}</h2>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
