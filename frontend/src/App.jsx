import Welcome from './pages/Welcome';
import './App.css';
import Register from './pages/Register';
import { Routes, Route} from 'react-router-dom';
import Token from './pages/Token';
import Admin from './pages/Admin';

function App() {
  return(
      <Routes>
        <Route path="/" element={<Welcome />} />
        <Route path="/register" element={<Register />}/>
        <Route path="/token" element={<Token />}/>
        <Route path="/admin" element={<Admin />} />
      </Routes>

     );
}
export default App;