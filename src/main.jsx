import React from 'react'
import ReactDOM from 'react-dom/client'
import Nav from "./Nav"
import AboutUs from "./AboutUs"
import Values from "./Values"
import Team from "./Team"
import Reg from "./Reg"
ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <Nav />
    <AboutUs />
    <Values />
    <Team />
    <Reg />
  </React.StrictMode>,
)
