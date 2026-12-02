import React from 'react'
import ThemeSwap from './ThemeSwap'
import { ListCollapse } from 'lucide-react'
import { MessageCircleText} from 'lucide-react'
import { Search} from 'lucide-react'
import { NavLink } from 'react-router'

const Navbar = () => {
  return (
    <div className="navbar bg-base-100 shadow-sm">
  <div className="navbar-start">
    <div className="dropdown">
      <div tabIndex={0} role="button" className="btn btn-ghost btn-circle">
        <ListCollapse />
      </div>
      <ul
        tabIndex={-1}
        className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
        <li><NavLink to ="/">Homepage</NavLink></li>
        <li><NavLink to ="/register">register</NavLink></li>
        <li><NavLink to ="/about">About</NavLink></li>
        <li><NavLink to ="/login">Login</NavLink></li>
      </ul>
    </div>
  </div>
  <div className="navbar-center">
    <a className="btn btn-ghost text-xl">Hello World</a>
  </div>
  <div className="navbar-end">
    <button className="btn btn-ghost btn-circle">
        <Search />
     
    </button>
    <button className="btn btn-ghost btn-circle">
      <div className="indicator">
       <MessageCircleText />
        <span className="badge badge-xs badge-primary indicator-item"></span>
      </div>
    </button>
    <ThemeSwap/>
  </div>
</div>
  )
}

export default Navbar