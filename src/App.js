import './App.css';
import { Mylist } from './components/Mylist/Mylist';
import { UserT } from './components/UserT/UserT';
import { Gallery } from './components/Gallery/Gallery';

function App() {
  return (
    <div className="App">
      <Mylist />
      <UserT />
      <Gallery />
      
    </div>
  );
}

export default App;