import { useState } from 'react'
import './App.css'
import Profile from './profile'
import EducationalBackground from './EducationalBackground'

function App() {
  return (
    <div className="App">
       <Profile 
          firstName="John Paul"
          middleName="Alastre"
          lastName="Fontanilla"
          address="Mamburao, Occidental Mindoro"
          birthdate="March 25, 2004"
        />
      <EducationalBackground
        elementary="Mamburao Elementary School"
        juniorHigh="Mamburao National High School"
        highSchool="Mamburao National High School"
        college="University of the Philippines"
      />
       
      </div>
    
  )
}

export default App
