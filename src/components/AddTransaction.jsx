import React, { useState } from 'react';

const AddTransaction = ({ addTransaction }) => {
    const [text, setText] = useState('');
    const [amount, setAmount] = useState('');

    const onSubmit = e => {
        e.preventDefault();

        if (!text || !amount) return;

        const newTransaction = {
            id: Math.floor(Math.random() * 100000000),
            text,
            amount: +amount
        };

        addTransaction(newTransaction);
        setText('');
        setAmount('');
    };

    return (
        <div className="glass-card animate-fade" style={{ animationDelay: '0.2s' }}>
            <h3 style={{ marginBottom: '1.25rem' }}>Add New Transaction</h3>
            <form onSubmit={onSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <div>
                    <label htmlFor="text" className="text-muted" style={{ display: 'block', marginBottom: '0.5rem' }}>Description</label>
                    <input
                        type="text"
                        value={text}
                        onChange={(e) => setText(e.target.value)}
                        placeholder="Enter description..."
                        required
                    />
                </div>
                <div>
                    <label htmlFor="amount" className="text-muted" style={{ display: 'block', marginBottom: '0.5rem' }}>
                        Amount (negative - expense, positive - income)
                    </label>
                    <input
                        type="number"
                        step="0.01"
                        value={amount}
                        onChange={(e) => setAmount(e.target.value)}
                        placeholder="Enter amount..."
                        required
                    />
                </div>
                <button type="submit" style={{ marginTop: '0.5rem' }}>Add Transaction</button>
            </form>
        </div>
    );
};

export default AddTransaction;
