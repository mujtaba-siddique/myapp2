import React from 'react'
import Post from './Components/Post'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Get from './Components/Get'
import Update from './Components/update'
function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route exact path='/' element={<Post />} />
        <Route exact path='/Get' element={<Get />} />
        <Route exact path='/Update' element={<Update/>}/>


      </Routes>

    </BrowserRouter>
  )
}

export default App