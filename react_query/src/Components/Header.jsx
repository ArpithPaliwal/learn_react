import React from 'react'
import { NavLink } from 'react-router-dom'

function Header() {
  return (
    <header>
        <div>
             <NavLink to='/'>Arpith Paliwal </NavLink>
            <ul>
                <li>
                    <NavLink to='/'>Home</NavLink>
                </li>
                <li>
                    <NavLink to='/fetchOld'>FetchOld</NavLink>
                </li>
                <li>
                    <NavLink to='/rq'>ReactQuery</NavLink>
                </li>
                <li>
                    <NavLink to='/rq_pagination'>RQ_Pagination</NavLink>
                </li>
                <li>
                    <NavLink to='/infinite'>Infinite Scroll</NavLink>
                </li>
            </ul>
        </div>
    </header>
  )
}

export default Header