import { Route, Routes } from 'react-router-dom'
import './App.css'
import Header from './components/Header'
import Footer from './components/Footer'
import Home from './pages/Home'
import About from './pages/About'
import AddJob from './pages/AddJob'
import EditJob from './pages/EditJob'
import JobDetail from './pages/JobDetail'
import Pnf from './pages/Pnf'
import 'bootstrap/dist/css/bootstrap.min.css';


function App() {
 

  return (
    <>
      <Header/>
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/about' element={<About></About>}/>
        <Route path='/add-job' element={<AddJob/>}/>
        <Route path='/job-detail' element={<JobDetail/>}/>
        <Route path='/edit-job/:id' element={<EditJob/>}/>
        <Route path='*' element={<Pnf/>}/>
      </Routes>
      
      <Footer/>
     
    </>
  )
}

export default App
