import logo from './logo.svg';
import './App.css';
import { BrowserRouter,Routes,Route } from 'react-router-dom';
import TipInput from "./components/tip";

function App() {
  return (
    
    <div>
<BrowserRouter>
    <Routes>
      <Route path="/tip" element={<TipInput/>}/>
    </Routes>
</BrowserRouter>
    </div>

  );
}

export default App;
