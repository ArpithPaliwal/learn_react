import React from 'react'
import { useDispatch } from 'react-redux'
import authService from '../../appwrite/auth_service'
import { logout } from '../../features/authSlice'

function Logout() {
    const dispatch = useDispatch();
    const logOutHandler = ()=>{
        authService.logout().then(()=>{
            dispatch(logout)
        })
    }
  return (
    <button className='inline-block px-6 py-2 duration-200 hover:bg-blue-200 rounded-full'>
        LogOut
    </button>
  )
}

export default Logout