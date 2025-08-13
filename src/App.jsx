import { useState } from 'react'
import './App.css'
import  Header from "./Components/Header"
import  Footer from "./Components/Footer"
import { Route, Routes } from 'react-router-dom'
import LandingPage from "./Pages/LandingPage"
import ResumeGenerator from "./Pages/ResumeGenerator"
import UserForm from "./Pages/UserForm"
import History from "./Pages/History"
import PageNotFound from "./Pages/PageNotFound"
 
function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    
    <Header/>
  <Routes>
    <Route path='/' element={< LandingPage/>}/>
    <Route path='/resume' element={<ResumeGenerator/>}/>
    <Route path='/form' element={<UserForm/>}/>
    <Route path='/history' element={<History/>}/>
    <Route path='/*' element={<PageNotFound/>}/>
  </Routes>
  <Footer/>
    </>
  )
}

export default App