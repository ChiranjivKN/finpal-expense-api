function SummaryCard(
    {title = 'undefined',
     amount = 0
    }) {
    return (
        <div>
            <h3>{title}</h3>
            <h2>₹{amount}</h2>
        </div>
    );
}

export default SummaryCard;