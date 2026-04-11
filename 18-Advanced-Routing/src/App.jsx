import React from 'react'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import About from './pages/About'
import Product from './pages/Product'
import {Route,Routes} from 'react-router-dom'
import Notfoundpage from './pages/Notfoundpage'
import Men from './pages/Men'
import Women from './pages/women'
import Kid from './pages/Kid'
import Courses from './pages/courses'
import Coursedatail from './pages/Coursedatail'
import Nav2 from './components/Nav2'


const App = () => {
  return (
    <div className='h-screen bg-black text-white'>
      <Navbar />
      <Nav2/>
      <Footer />
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/about' element={<About />} />
        <Route path='/courses' element={<Courses />} />
        <Route path='/courses/:id' element={<Coursedatail />} />
        <Route path='/product' element={<Product />}>
          <Route path='men' element={<Men />} />
          <Route path='women' element={<Women />} />
          <Route path='kids' element={<Kid/>} />
        </Route>       
        <Route path='/*' element={<Notfoundpage/>}/>
      </Routes>
    </div>
  )
}

export default App