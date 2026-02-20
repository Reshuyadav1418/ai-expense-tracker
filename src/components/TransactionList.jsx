import React from 'react';

const TransactionList = ({ transactions, deleteTransaction }) => {
    return (
        <div className="glass-card animate-fade" style={{ animationDelay: '0.1s' }}>
            <h3 style={{ marginBottom: '1.25rem' }}>History</h3>
            {transactions.length === 0 ? (
                <p className="text-muted" style={{ textAlign: 'center', padding: '1rem' }}>No transactions yet.</p>
            ) : (
                <ul className="transaction-list">
                    {transactions.map(transaction => (
                        <li
                            key={transaction.id}
                            className={`transaction-item ${transaction.amount < 0 ? 'minus' : 'plus'}`}
                        >
                            <span>{transaction.text}</span>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                                <span className={transaction.amount < 0 ? 'expense-text' : 'income-text'}>
                                    {transaction.amount < 0 ? '-' : '+'}${Math.abs(transaction.amount).toFixed(2)}
                                </span>
                                <button
                                    onClick={() => deleteTransaction(transaction.id)}
                                    style={{
                                        padding: '0.25rem 0.6rem',
                                        fontSize: '0.75rem',
                                        backgroundColor: 'rgba(239, 68, 68, 0.1)',
                                        color: 'var(--expense)',
                                        border: '1px solid rgba(239, 68, 68, 0.2)'
                                    }}
                                >
                                    &times;
                                </button>
                            </div>
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
};

export default TransactionList;
