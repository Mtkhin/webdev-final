import './App.css'
import { Route, Routes } from 'react-router-dom';

import RequireAuth from './middleware/RequireAuth';

import Login from './components/Login';
import Logout from './components/Logout';

import Books from './components/Books';
import { BookDetail } from './components/BookDetail';
import BookBorrow from './components/BookBorrow';

function App() {

  return(
    <Routes>

      <Route path='/login' element={<Login/>}/>

      <Route path='/logout' element={
        <RequireAuth>
          <Logout/>
        </RequireAuth>
      }/>

      {/* List books */}
      <Route path='/books' element={
        <RequireAuth>
          <Books/>
        </RequireAuth>
      }/>

      {/* Book details */}
      <Route path='/books/:id' element={
        <RequireAuth>
          <BookDetail/>
        </RequireAuth>
      }/>

      {/* Borrow request */}
      <Route path='/borrow' element={
        <RequireAuth>
          <BookBorrow/>
        </RequireAuth>
      }/>

    </Routes>
  );
}

export default App;