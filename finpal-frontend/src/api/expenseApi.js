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