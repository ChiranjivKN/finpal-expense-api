function ExpenseCard ({title, amount, category}) {
    return (
        <div className = "expense-card">
            <div className = "expense-details">
                <h3>{title}</h3>
                <p>{category}</p>
            </div>
            
            <h3 className = "expense-amount">
                ₹{amount}
            </h3>
        </div>
    );
}

export default ExpenseCard;