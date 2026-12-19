function ExpenseCard ({title, amount, category, onDelete}) {
    return (
        <div className = "expense-card">
            <div className = "expense-details">
                <h3>{title}</h3>
                <p>{category}</p>
            </div>
            
            <h3 className = "expense-amount">
                ₹{amount}
            </h3>

            <button onClick={onDelete}>
                Delete
            </button>
        </div>
    );
}

export default ExpenseCard;