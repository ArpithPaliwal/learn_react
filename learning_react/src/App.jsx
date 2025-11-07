import { useState } from 'react'
import './App.css'

import AppRoutes from './Routes/Routes'
import router from './Routes/Routes.jsx'
import { RouterProvider } from "react-router-dom";
function App() {


  return (
  <>
    
    <RouterProvider router={router}/>
    {/*<AppRoutes/>*/}
  </>
  )
}

export default App
