import './App.css';
import { Routes, Route } from 'react-router-dom';

import List from './list';
import Add from './add';
import Edit from './edit';
import Register from './register';
import Login from './login';

function App() {
  return (
    <Routes>
      <Route path='/books' element={<List />} />
      <Route path='/books/add' element={<Add />} />
      <Route path='/books/edit/:id' element={<Edit />} />
      <Route path='/register' element={<Register />} />
      <Route path='/login' element={<Login />} />
    </Routes>
  );
}

export default App;
