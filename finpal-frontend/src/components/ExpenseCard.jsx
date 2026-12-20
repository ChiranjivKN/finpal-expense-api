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

            <div className = "expense-actions">
                <button
                    className = "edit-button"
                    onClick = {onEdit}
                >
                    Edit
                </button>

                <button
                    className = "delete-button"
                    onClick = {onDelete}
                >
                    Delete
                </button>
            </div>
        </div>
    );
}

export default ExpenseCard;