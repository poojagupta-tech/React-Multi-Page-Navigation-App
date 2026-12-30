import React from 'react'
import { NavLink } from 'react-router-dom'

function Nav() {
  return (
    <div>
      <nav className='mt-10 flex justify-center gap-10'>
        <NavLink 
        style={(e) => {
            return {
                color: e.isActive ? "tomato" : "",
                fontWeight: e.isActive ? "bold" : "",
            };
        }}
        to="/">
        Home
        </NavLink>
        <NavLink
        style={(e) => {
            return {
                color: e.isActive ? "tomato" : "",
                fontWeight: e.isActive ? "bold" : "",
            };
        }}
        
        to="/user">
            User
            </NavLink>
        <NavLink 
        className={(e) => {
            return [
                e.isActive ? "text-red-400" : "",
                e.isActive ? "text- font-bold" : "",
            ].join(" ");
        }}
        
        to="/about">
            About
            </NavLink>
        
      </nav>
    </div>
  )
}

export default Nav
