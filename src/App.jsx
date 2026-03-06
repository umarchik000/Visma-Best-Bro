import { useState } from 'react'
import Header from './components/Header'
import Footer from './components/Footer'
import { Route, Routes } from 'react-router-dom'
import Main from './components/Main'
import New from './components/News'
import Report from './components/Reports'

function App() {

  return (
    <>
      <Header />
      <Routes>
        <Route path='/' element={<Main/>} ></Route>
        <Route path='/New' element={<New/>}></Route>
        <Route path='/Report' element={<Report/>}></Route>
      </Routes>
      <Footer />
    </>
  )
}

export default App
