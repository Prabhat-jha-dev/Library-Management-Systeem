import { React, useState } from 'react'
import { Link, useHistory, useLocation } from 'react-router-dom'
import './Header.css'
import { useContext } from 'react';
import { AuthContext } from '../Context/AuthContext';

import MenuIcon from '@material-ui/icons/Menu';
import ClearIcon from '@material-ui/icons/Clear';

function Header() {

    const [menutoggle, setMenutoggle] = useState(false)
    const [searchTerm, setSearchTerm] = useState("")
    const { user } = useContext(AuthContext)
    const history = useHistory()
    const location = useLocation()

    const Toggle = () => {
        setMenutoggle(!menutoggle)
    }

    const closeMenu = () => {
        setMenutoggle(false)
    }

    const searchBooks = (e) => {
        e.preventDefault()
        const q = searchTerm.trim()
        if (location.pathname !== '/books' || q) {
            history.push(q ? `/books?q=${encodeURIComponent(q)}` : '/books')
        }
        closeMenu()
    }

    const logout = () => {
        localStorage.removeItem("user");
        window.location.href = "/auth";
    }

    return (
        <div className="header">
            <div className="logo-nav">
                <Link to='/'>LIBRARY</Link>
            </div>
            <div className='nav-right'>
                <form className='search-form' onSubmit={searchBooks}>
                    <input
                        className='search-input'
                        type='text'
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        placeholder='Search books by title, author, publisher'
                    />
                    <button type='submit' className='btn-ui header-search-btn'>Search</button>
                </form>
                <ul className={menutoggle ? "nav-options active" : "nav-options"}>
                    <li className="option" onClick={() => { closeMenu() }}>
                        <Link to='/'>Home</Link>
                    </li>
                    <li className="option" onClick={() => { closeMenu() }}>
                        <Link to='/books'>Books</Link>
                    </li>
                    {user && (
                        <li className="option" onClick={() => { closeMenu() }}>
                            <Link to={user.isAdmin ? '/dashboard@admin' : '/dashboard@member'}>Dashboard</Link>
                        </li>
                    )}
                    {!user && (
                        <li className="option" onClick={() => { closeMenu() }}>
                            <Link to='/auth'>Sign In / Sign Up</Link>
                        </li>
                    )}
                    {user && (
                        <li className="option" onClick={() => { closeMenu(); logout(); }}>
                            <button type='button' className='btn-ui header-logout-btn'>Log Out</button>
                        </li>
                    )}
                </ul>
            </div>

            <div className="mobile-menu" onClick={() => { Toggle() }}>
                {menutoggle ? (
                    <ClearIcon className="menu-icon" style={{ fontSize: 40 }} />
                ) : (
                    <MenuIcon className="menu-icon" style={{ fontSize: 40 }} />
                )}
            </div>
        </div>
    )
}

export default Header
