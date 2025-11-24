
import { useState } from 'react'
import { Routes, Route } from "react-router-dom";
import Home from "./Pages/Home";
import Navbar from "./Components/Navbar";
import './App.css'

function App() {

  return (
   <div >
      <Navbar />
       <main >
        <Routes>
         <Route path="/" element={<Home />} />
          

           </Routes>

           </main>

       
      
     
    </div>

  )
}

export default App;
