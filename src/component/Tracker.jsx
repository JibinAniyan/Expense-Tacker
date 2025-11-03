import React, { useState } from "react";
import { FaTrash, FaWallet } from "react-icons/fa";

function Tracker() {
    const [expenses, setExpenses] = useState([]);
    const [name, setName] = useState("");
    const [amount, setAmount] = useState("");

    const addExpense = (e) => {
        e.preventDefault();
        if (!name || !amount) {
            alert("Please enter both name and amount!");
            return;
        }

        const newExpense = {
            id: Date.now(),
            name,
            amount: parseFloat(amount),
        };

        setExpenses([...expenses, newExpense]);
        setName("");
        setAmount("");
    };

    const deleteExpense = (id) => {
        setExpenses(expenses.filter((exp) => exp.id !== id));
    };

    const totalExpense = expenses.reduce(
        (total, item) => total + item.amount,
        0
    );

    return (
      <div className="d-flex justify-content-center align-items-center vh-100">
            <div className="border w-50 p-4 rounded shadow" >
    
                <div className="text-center mb-4 d-flex justify-content-center align-items-center">
                    <h3 className="mt-2 fw-bold " style={{ fontFamily: "Archivo Black" }}>Expense Tracker</h3>
                </div>
    
                <form onSubmit={addExpense}>
                    <div className="mb-3  d-flex justify-content-center align-items-center ">
                        <label className="form-label fw-semibold me-3">Expense Name :</label>
                        <input type="text" className="form-control w-50"placeholder="e.g. Groceries"value={name}onChange={(e) => setName(e.target.value)} />
    
                    </div>
                    <div className="mb-3  d-flex justify-content-center align-items-center">
                        <label className="form-label fw-semibold me-5">Amount (₹) :</label>
                        <input type="number" className="form-control w-50" placeholder="e.g. 500" value={amount} onChange={(e) => setAmount(e.target.value)} />
                    </div>
                    <div className="text-center">
                        <button type="submit" className="btn btn-danger  w-25 fw-semibold shadow">
                             Add Expense
                        </button>
                    </div>
    
                </form>
    
    
                {expenses.length === 0 ? (
                    <p className="text-center text-muted mt-5">No expenses added yet</p>
                ) : (
                    <ul className="list-group mb-3">
                        {expenses.map((exp) => (
                            <li
                                key={exp.id}
                                className="list-group-item d-flex justify-content-between align-items-center"
                            >
                                <span>
                                    {exp.name} — <strong>₹{exp.amount}</strong>
                                </span>
                                <button className="btn btn-outline-danger btn-sm" onClick={() => deleteExpense(exp.id)} >
                                    <FaTrash />
                                </button>
                            </li>
                        ))}
                    </ul>
                )}
    
                <div className="text-end">
                    <h5 className="fw-bold">
                        Total: <span className="text-success me-5">₹{totalExpense}</span>
                    </h5>
                </div>
            </div>
      </div>
    );
}

export default Tracker;