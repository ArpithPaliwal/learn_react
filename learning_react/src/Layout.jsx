import React from 'react'
import Header from './components/Header/Header'
import Footer from './components/Footer/Footer'
import {Outlet} from 'react-router-dom'
function Layout() {
  return (
    <>
    <Header/>
    <Outlet/>
    {/*<h1>hi</h1>*/}
    <Footer/>

    </>
  )
}

export default Layout