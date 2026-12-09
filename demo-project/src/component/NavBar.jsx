import React from 'react'
import { Link } from 'react-router-dom'

function NavBar() {
  return (
    <nav>
        <Link to={'/home'}>Home</Link>
        <h1> </h1>
        <Link to={'/profile'}>Profile</Link>
        <h1> </h1>
        <Link to={'/login'}>Login</Link>
    </nav>
  )
}

export default NavBar