import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css'
import { Route, Routes } from 'react-router-dom';
import Home from './pages/Home';
import Add from './pages/Add';
import Edit from './pages/Edit';
import Header from './components/Header';
import Footer from './components/Footer';
import { ToastContainer } from 'react-toastify';


function App() {


  return (
    <>
    <Header/>
    <Routes>
      <Route path='/' element={<Home/>}/>
      <Route path='/add-book' element={<Add/>}/>
      <Route path='/update-book/:id' element={<Edit/>}/>
    </Routes>
    <Footer/>

    <ToastContainer autoClose={2500} position='top-center' theme='colored'/>
      
    </>
  )
}

export default App
