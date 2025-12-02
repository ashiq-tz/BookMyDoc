import React from 'react'
import Login from './pages/login'
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { useContext } from 'react';
import { AdminContext } from './context/AdminContext';
import Navbar from './components/Navbar';


const App = () => {

  const {aToken} = useContext(AdminContext)

  return aToken ? (
    <div className='bg-[#F8F9FD] min-h-screen'>
      <ToastContainer position="top-right" autoClose={3000} />
      <Navbar/>
    </div>
  ) : (
    <>
    <Login/>
    <ToastContainer position="top-right" autoClose={3000} />
    </>
  )
}

export default App