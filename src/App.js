// import React from "react";

import './App.css';
import { Route, Routes } from 'react-router-dom';
import Login from './Components/Login';
import MainContainer from './Components/MainContainer';
import Welcome from './Components/Welcome';
import Users from './Components/Users';
import Payment from './Components/Payment';

function App() {
  return (
    <div className="App" >
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="app" element={<MainContainer />}>
          <Route path="welcome" element={<Welcome />}></Route>
          <Route path="users" element={<Users />}></Route>
          <Route path="payment" element={<Payment />}></Route>

        </Route>
      </Routes>
    </div>
  );
}

export default App;








