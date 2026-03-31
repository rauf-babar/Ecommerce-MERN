import React, { useContext } from 'react'
import { Routes , Route} from 'react-router-dom'
import Home from './pages/Home'
import Login from './pages/Login'
import Add from './pages/Add'
import Lists from './pages/Lists'
import Orders from './pages/Orders'
import { adminDataContext } from './context/AdminContext'

function App() {

  let {adminData} = useContext(adminDataContext)
  return (
    <>
        {!adminData ? <Login/> : <>
          <Routes>
            <Route path = '/' element = {<Home/>} /> 
            <Route path = '/add' element = {<Add/>} /> 
            <Route path = '/login' element = {<Login/>} /> 
            <Route path = '/lists' element = {<Lists/>} /> 
            <Route path = '/orders' element = {<Orders/>} /> 
        </Routes>
        </>
        }
    </>
  )
}

export default App