import logo from './logo.svg';
import './App.css';
import { Mylist } from './components/Mylist/Mylist';
import { Pric } from './components/Pric/Pric';

function App() {
  return (
    <div className="App">
      <Mylist />
      <Pric />
      
    </div>
  );
}

export default App;