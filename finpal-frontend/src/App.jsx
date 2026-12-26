import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import SummaryCard from './components/SummaryCard';
import ExpenseCard from './components/ExpenseCard';
import Login from './components/Login';
import Card from './components/Card';
import { getExpenses, createExpense, deleteExpense } from './api/expenseApi';
import { getCategories } from './api/categoryApi';
import './App.css';
import { useState, useEffect } from 'react';

function App(){   

  const [token, setToken] = useState(
    () => sessionStorage.getItem("finpal_token")
  );

  const handleLogin = (receivedToken) => {
    sessionStorage.setItem("finpal_token", receivedToken);
    setToken(receivedToken);
  };

  const handleLogout = () => {
    sessionStorage.removeItem("finpal_token");
    setToken(null);
  };

  const [expenses, setExpenses] = useState ([]);

  const [title, setTitle] = useState('');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState('');
  const [loadingExpenses, setLoadingExpenses] = useState(false);
  const [errorExpense, setExpenseError] = useState('');
  const [categories, setCategories] = useState([]);
  const [loadingCategories, setLoadingCategories] = useState(false);

  useEffect(() => {
    const fetchExpenses = async () => {
      setLoadingExpenses(true),
      setExpenseError("");

      try {
        const data = await getExpenses(token);

        const formattedExpenses = data.map(expense => ({
          id: expense.expenseId,
          title: expense.description,
          amount: expense.amount,
          category: expense.categoryName,
          date: expense.expenseDate
        }));

        setExpenses(formattedExpenses);

      } catch (error) {
        setExpenseError(error.message);
      } finally {
        setLoadingExpenses(false);
      }
    };
    
    if (token) {
      fetchExpenses();
    }
  }, [token]);

  useEffect(() => {
    const fetchCategories = async () => {
      setLoadingCategories(true);

      try {
        const data = await getCategories(token);
        setCategories(data);
      } catch (error) {
        console.error("Categories fetch failed.", error);
      } finally {
        setLoadingCategories(false);
      }
    };

    if (token) {
      fetchCategories();
    }
  }, [token]);
  
  if (!token) {
    return <Login onLogin={handleLogin}/>
  }

  const handleAddExpense = async (event) => {
    event.preventDefault();

    if(!title.trim() || !amount || Number(amount) <= 0 || !category){
      alert("Please enter valid expense.");
      return;
    }

    const today = new Date();
    const expenseDate = [
      today.getFullYear(),
      String(today.getMonth() + 1).padStart(2, '0'),
      String(today.getDate()).padStart(2, '0')
    ].join('-');

    const expenseRequest = {
      categoryId: Number(category),
      amount: Number(amount),
      description: title.trim(),
      expenseDate: expenseDate
    };

    try {
      await createExpense(expenseRequest, token);

      const data = await getExpenses(token);

      const formattedExpenses = data.map(expense => ({
        id: expense.expenseId,
        title: expense.description,
        amount: expense.amount,
        category: expense.categoryName,
        date: expense.expenseDate
      }));

      setExpenses(formattedExpenses);

      resetExpenseForm();

      alert ("Expense added successfully.")
    } catch (error) {
      setExpenseError(error.message);
      alert(error.message);
    }
  };

  const resetExpenseForm = () => {
    setTitle('');
    setAmount('');
    setCategory('');
  }

  const handleDeleteExpense = async (id) => {

    const isConfirmed = window.confirm(
      "Are you sure you want to delete this expense?"
    );

    if(!isConfirmed){
      return;
    }

    try {

      await deleteExpense(id, token);

      const data = await getExpenses(token);

      const formattedExpenses = data.map(expense => ({
        id: expense.expenseId,
        title: expense.description,
        amount: expense.amount,
        category: expense.categoryName,
        date: expense.expenseDate
      }));

      setExpenses(formattedExpenses);

      alert("Expense deleted successfully");

    } catch(error) {
      setExpenseError(error.message);
      alert(error.message);
    }
  };
  
  const totalExpenses = expenses.reduce(
    (total, expenses) => expenses.amount + total, 0 
  );  

  return (
    <>
      <Navbar onLogout={handleLogout}/>

      <div className = "app-container">

          <Sidebar/>

          <main className ="main-content">

            <div className = "dashboard-header">
              <h1>Dashboard</h1>
              <p>Here's an overview of your finances.</p>
            </div>

            <section className = "summary-container">
              <Card>
                <SummaryCard
                  title = "Total Balance"
                  amount = {250000}
                />
              </Card>

              <Card>
                <SummaryCard
                  title = "Monthly Income"
                  amount = {30000}
                />
              </Card>

              <Card>
                <SummaryCard
                  title = "Monthly Expenses"
                  amount = {totalExpenses}
                />
              </Card>

              <Card>
                <SummaryCard
                  title = "Savings"
                  amount = {10000}
                />
              </Card>

            </section>

            <section className = "add-expense-section">
              <h2>
                Add New Expense
              </h2>

              <form className = "expense-form" onSubmit={handleAddExpense}>
                <div className="form-group">
                  <label>Expense title</label>
                  <input 
                    type = "text"
                    placeholder = "What was this expense for?"
                    value = {title}
                    onChange = {(event) => setTitle(event.target.value)}
                  />
                </div>

                <div className = "form-group">
                  <label>Amount (₹)</label>
                  <input 
                    type = "number"
                    placeholder = "Enter amount"
                    value = {amount}
                    onChange = {(event) => setAmount(event.target.value)}
                  />
                </div>

                <div className = "form-group">
                  <label>Category</label>
                  <select
                    value = {category}
                    onChange = {(event) => setCategory(event.target.value)}
                  >
                    <option value="">
                      {loadingCategories ? "Loading Categories..." : "Select Category"}
                    </option>
                    {
                      categories.map(category => (
                        <option
                          key = {category.categoryId}
                          value = {category.categoryId}
                        >
                          {category.categoryName}
                        </option>
                      ))
                    }
                  </select>
                </div>

                <div className = "form-actions">
                  <button className = "primary-button" type = "submit">
                    Add Expense
                  </button>           
                </div>              

              </form>
            </section>

            <section className = "transactions-section">

              <h2>Recent Transactions</h2>

              {loadingExpenses && <p>Loading Expenses...</p>}
              {errorExpense && <p>{errorExpense}</p>}

              <Card>
                {[...expenses].map(expense =>(
                  <ExpenseCard
                    key = {expense.id}
                    title = {expense.title}
                    amount = {expense.amount}
                    category = {expense.category}
                    onDelete = {() => handleDeleteExpense(expense.id)}  
                  />
                ))}
              </Card>
              
            </section>

          </main>
      
      </div>
      
    </>
  );
}

export default App;