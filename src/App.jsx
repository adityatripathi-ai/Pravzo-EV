import React from 'react'
import Login from './components/Login'
import Signup from "./components/Signup"
import OTPVerification from './components/OTPVerification'
import Dashboard from './components/Dashboard'
import ForgetPassword from './components/ForgetPassword'
import SetNewPassword from './components/SetNewPassword'



function App(){
  return(
    <>
    <Signup/>
    <Login/>
    <OTPVerification/>
    <Dashboard/>
    <ForgetPassword/>
    <SetNewPassword/>
    </>
  )
}

export default App
