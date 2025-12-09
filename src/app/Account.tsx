import React from 'react'
import { IoCloseOutline } from 'react-icons/io5'
import { Link, Outlet } from 'react-router-dom'

const Account = () => {
  return (
    <div>
      <Link className='fixed top-3 left-3 text-4xl' to="/"><IoCloseOutline /></Link>
      <Outlet/>
    </div>
  )
}

export default Account
