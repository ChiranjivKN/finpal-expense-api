import { formatCurrency } from "../utils/currency";


function SummaryCard(
    {title = 'untitled',
     amount = 0
    }) {
    return (
        <div className = "summary-card">
            <h3>{title}</h3>
            <h2>{formatCurrency(amount)}</h2>
        </div>
    );
}

export default SummaryCard;