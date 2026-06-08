import { useState } from 'react'
import './App.css'
import Header from './components/Header'
import PlantDetail from './components/PlantDetail'

function App() {
  return (
    <div className="app">
      <Header />
      <PlantDetail />
    </div>
  )
}

export default App
