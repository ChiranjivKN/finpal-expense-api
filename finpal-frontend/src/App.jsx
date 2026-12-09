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
      <Sidebar/>
      <SummaryCard/>
      <ExpenseCard/>
    </>
  );
}

export default App;