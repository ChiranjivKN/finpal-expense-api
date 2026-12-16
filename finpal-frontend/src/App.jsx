import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import SummaryCard from './components/SummaryCard';
import ExpenseCard from './components/ExpenseCard';
import Card from './components/Card';
import './App.css';

function App(){   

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
                  amount = {20000}
                />
              </Card>

              <Card>
                <SummaryCard
                  title = "Savings"
                  amount = {10000}
                />
              </Card>

            </section>

            <section className = "transactions-section">

              <h2>Recent Transactions</h2>

              <Card>
                <ExpenseCard
                  title = "Sunday dinner"
                  amount = {500}
                  category = "Food"
                />

                <ExpenseCard
                  title = "Monday Lunch"
                  amount = {200}
                  category = "Food"
                />

                <ExpenseCard
                  title = "Train tickets to home"
                  amount = {1500}
                  category = "Travel"
                />

                <ExpenseCard
                  title = "Netflix subscription"
                  amount = {999}
                  category = "Entertainment"
                />
              </Card>
              
            </section>

          </main>
      
      </div>
      
    </>
  );
}

export default App;