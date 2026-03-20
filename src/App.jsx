
import { Suspense } from 'react'
import './App.css'
import NavBar from './components/NavBar/NavBar'
import StudentsOption from './components/StudentsOption/StudentsOption'
import axios from 'axios'


const marksPromise = axios.get('marksData.json')

function App() {

  return (
    <>
    <header>
     <NavBar></NavBar>
    </header>

    <main>
      <Suspense fallback={<span className="loading loading-spinner text-success"></span>}>
      <StudentsOption marksPromise={marksPromise}></StudentsOption>
      </Suspense>
    </main>
    </>
  )
}

export default App
