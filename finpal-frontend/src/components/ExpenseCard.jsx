function ExpenseCard ({title, amount, category}) {
    return (
        <div>
            <h2>{title}</h2>
            <p>{amount}</p>
            <p>{category}</p>
        </div>
    );
}

export default ExpenseCard;