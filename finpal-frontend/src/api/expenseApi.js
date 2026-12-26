import API_BASE_URL from "./apiConfig";

export const getExpenses = async(token) => {
    const response = await fetch(
        `${API_BASE_URL}/api/expenses/filter`,
        {
            method: "GET",
            headers: {
                "Authorization": `Bearer ${token}`,
                "Content-Type": "application/json"
            }
        }
    );

    if (!response.ok) {
        throw new Error ("Failed to fetch expenses.");
    }

    const result = await response.json();

    return result.data;
}

export const createExpense = async (expense, token) => {
    const response = await fetch (
        `${API_BASE_URL}/api/Expenses`,
        {
            method: "POST",
            headers: {
                "Authorization": `Bearer ${token}`,
                "Content-Type": "application/json"
            },
            body: JSON.stringify(expense)
        }
    );

    if (!response.ok) {
        throw new Error ("Failed to create expense.");
    }

    const result = await response.json();

    return result.data;
}

export const deleteExpense = async (expenseId, token) => {
    const response = await fetch (
        `${API_BASE_URL}/api/Expenses/${expenseId}`,
        {
            method: "DELETE",
            headers: {
                "Authorization": `Bearer ${token}`,
                "Content-Type": "application/json"
            }
        }
    );

    if (!response.ok) {
        throw new Error ("Failed to delete expense.");
    }

    const result = await response.json();

    return result.data;
}