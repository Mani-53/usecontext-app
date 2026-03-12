import { useState } from 'react'
import React from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import M from './M'
import Variable from './MyContext'

function App() {
  var [x, setx] = React.useState(0)
  return (
    <Variable.Provider value={x}>
      <div className='box'>
        <h2 style={{ padding: "20px", fontFamily: "Arial", fontSize: "2em", color: "lightblue", backgroundColor: "darkseagreen" }}>Welcome to Usecontext concept:{x}</h2>
        <button onClick={() => {
          setx(() => {
            return x + 1
          })
        }}>Increase</button>
        <M></M>
      </div>
    </Variable.Provider>
  )
}

export default App
