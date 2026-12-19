import { formatCurrency } from "../utils/currency";

function ExpenseCard ({title, amount, category, onDelete, onEdit}) {
    return (
        <div className = "expense-card">
            <div className = "expense-details">
                <h3>{title}</h3>
                <p>{category}</p>
            </div>
            
            <h3 className = "expense-amount">
                {formatCurrency(amount)}
            </h3>

            <button onClick={onEdit}>
                Edit
            </button>

            <button onClick={onDelete}>
                Delete
            </button>
        </div>
    );
}

export default ExpenseCard;