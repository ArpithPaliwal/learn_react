import { Routes, Route } from "react-router-dom";
import About from "../components/About/About";
import Layout from "../Layout";
import Home from '../components/Home/Home'
import User from "../components/User/User";
import Github ,{githubInfoLoader} from "../components/Github/Github";
function AppRoutes() {
  return (
    <Routes>
        <Route  path='/' element={<Layout/>}>
            <Route path='/' element={<Home/>}/>
             <Route path='/about' element={<About/>}/>
             <Route path='/User/:userId' element={<User/>}/>
             <Route loader={githubInfoLoader} path='/Github' element={<Github/>}/>
        </Route>
       
    </Routes>
  )
}

export default AppRoutes