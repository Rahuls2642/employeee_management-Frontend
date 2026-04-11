import React from 'react'

import Login from './pages/Login'
import Register from './pages/Register'
import { Route, Routes } from 'react-router-dom'
import Dashboard from './pages/Dashboard'
import Protected from './Protected'
import EmployeeMaster from './pages/EmployeeMaster'
import Attendance from './pages/Attendance'
import Report from './pages/Report'

const App = () => {
    return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/dashboard" element={
        <Protected>
        <Dashboard/> 
        </Protected>}/>
      <Route path='/employee' element={
        <Protected>
        <EmployeeMaster/>
        </Protected>}/>
        <Route path='/attendance' element={
        <Protected>
        <Attendance/>
        </Protected>}/>
          <Route path='/report' element={
        <Protected>
        <Report/>
        </Protected>}/>
        
    </Routes>
  );
}

export default App