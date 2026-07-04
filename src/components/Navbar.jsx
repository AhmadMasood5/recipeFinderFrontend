import React, {useContext}from 'react'
import { AuthContext, useAuth } from '../context/AuthContext'
import { Link } from 'react-router-dom'
import './Navbar.css'

const Navbar = () => {
    const {user, logout} = useAuth();

    const handleLogout = () =>{
        logout();
    }

  return (
    <nav className='navbar'>
        <div className='navbar-brand'>
            <Link to='/' className='navbar-logo'>RecipeFinder</Link>


        </div>
        <ul className='navbar-links'>
            {user ? (
                <>
                <li>Welcome ! {user.name}</li>
                <li>My favorites</li>
                <li>
                    <button onClick={handleLogout}>Logout</button>
                </li>
                </>
            ): (
                <>
                <li>
                    <Link to='/login'>Login</Link>
                    <Link to='/register'>Register</Link>
                </li>
                </>
            )}

        </ul>

    </nav>
  )
}

export default Navbar