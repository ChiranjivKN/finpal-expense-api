import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import SummaryCard from './components/SummaryCard';
import ExpenseCard from './components/ExpenseCard';
import Card from './components/Card';
import './App.css';
import { useState } from 'react';

function App(){   

  const [expenses, setExpenses] = useState ([
    {
      id: 1,
      title:'Sunday dinner',
      amount: 500,
      category: 'Food'
    },
    {
      id: 2,
      title:'Monday lunch',
      amount: 200,
      category: 'Food'
    },
    {
      id: 3,
      title:'Movie tickets',
      amount: 1000,
      category: 'Entertainment'
    },
    {
      id: 4,
      title:'Petrol November',
      amount: 1500,
      category: 'Travelling'
    }
  ]);

  const [title, setTitle] = useState('');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState('');
  const [editingExpenseId, setEditingExpenseId] = useState(null);

  const handleAddExpense = (event) => {
    event.preventDefault();

    if(!title.trim() || !amount || Number(amount) <= 0 || !category){
      alert("Please enter valid expense.");
      return;
    }

    const newExpense = {
      id: editingExpenseId !== null ? editingExpenseId : Date.now(),
      title: title,
      amount: Number(amount),
      category: category
    };

    if (editingExpenseId !== null){
        setExpenses(previousExpenses => 
          previousExpenses.map(expense => 
            expense.id === editingExpenseId
            ? newExpense
            : expense
          )
        );
    } else {
        setExpenses(previousExpenses => [
        ...previousExpenses, newExpense
      ]);
    }

    resetExpenseForm();
  };

  const resetExpenseForm = () => {
    setTitle('');
    setAmount('');
    setCategory('');
    setEditingExpenseId(null);
  }

  const handleDeleteExpense = (id) => {

    const isConfirmed = window.confirm(
      "Are you sure you want to delete this expense?"
    );

    if(!isConfirmed){
      return;
    }

    setExpenses(previousExpenses => 
      previousExpenses.filter(expense => expense.id != id)
    );
  };

  const handleEditExpense = (expense) => {
    setEditingExpenseId(expense.id)
    setTitle(expense.title)
    setAmount(String(expense.amount))
    setCategory(expense.category)
  }
  
  const totalExpenses = expenses.reduce(
    (total, expenses) => expenses.amount + total, 0 
  );  

  return (
    <>
      <Navbar/>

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
                {editingExpenseId !== null ? 'Edit Expense' : 'Add New Expense'}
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
                    <option value = "">Select Category</option>
                    <option value = "Food">Food</option>
                    <option value = "Travelling">Travelling</option>
                    <option value = "Entertainment">Entertainment</option>
                    <option value = "Rent">Rent</option>
                    <option value = "Groceries">Groceries</option>
                    <option value = "Misc">Misc</option>
                  </select>
                </div>

                <div className = "form-actions">
                  <button className = "primary-button" type = "submit">
                    {editingExpenseId !== null ? 'Save Changes' : 'Add Expense'}
                  </button>

                  {editingExpenseId !== null && (
                    <button
                      className = "secondary-button"
                      type = "button"
                      onClick = {resetExpenseForm}
                    >
                      Cancel
                    </button>
                 )}                 

                </div>              

              </form>
            </section>

            <section className = "transactions-section">

              <h2>Recent Transactions</h2>

              <Card>
                {[...expenses].reverse().map(expense =>(
                  <ExpenseCard
                    key = {expense.id}
                    title = {expense.title}
                    amount = {expense.amount}
                    category = {expense.category}
                    onDelete = {() => handleDeleteExpense(expense.id)}
                    onEdit = {() => handleEditExpense(expense)}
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