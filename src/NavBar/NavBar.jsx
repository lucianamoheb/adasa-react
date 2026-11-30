import React from 'react'
import "./NavBar.css"
import logoImg from "../assets/logo-GdqARQRt.png"
import { NavLink } from 'react-router-dom'

export default function NavBar() {
  return (
    <>
    <nav className="navbar navbar-expand-lg bg-black border-bottom border-white  w-100">
  <div className="container">
    <NavLink className="navbar-brand" to="/">
        <div className='logo d-flex align-items-center'>
            <div className='NavIcon'>
                <img src={logoImg} alt="" />
            </div>
        <div className='NavIconText d-flex flex-column g-1'>
          <div className='textTop p-0 m-0'>عدسة</div>
          <div className='textBottom'>عالم التصوير الفوتغرافى</div>
        </div>

        </div>
    </NavLink>
    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
      <span className="navbar-toggler-icon"></span>
    </button>
    <div className="collapse navbar-collapse" id="navbarNav">
      <ul className="navbar-nav mx-auto px-2 py-1 rounded-5 NavBarMiddle">
        <li className="nav-item">
          <NavLink className={({isActive})=>isActive? " nav-link text-white px-2 py-1 rounded-5 bg-danger": "nav-link text-secondary"} to="/" end>الرئيسية</NavLink>
        </li>
        <li className="nav-item">
          <NavLink className={({isActive})=>isActive? "nav-link  text-white px-2 py-1 rounded-5 bg-danger": "nav-link text-secondary"} to="/blog">المدونة</NavLink>
        </li>
        <li className="nav-item">
          <NavLink className={({isActive})=>isActive? " nav-link text-white px-2 py-1 rounded-5 bg-danger": "nav-link text-secondary" }to="/us" >من نحن</NavLink>
        </li>
      </ul>

      <ul className="navbar-nav d-flex justify-content-end">
        <li className="nav-item">
          <NavLink className="nav-link NavBarLink" to="/">
              <i className="fa-solid fa-magnifying-glass NavBarMagnifier "></i>
            </NavLink>
        </li>
        <li className="nav-item">
          <div className='px-3 py-1 rounded-5 NavBarLeft'><NavLink className="nav-link NavBarLink  NavBarLeftText text-white" to="/">ابدأ القراءة
          </NavLink>
          </div>
          
        </li>
      </ul>

    </div>


  </div>
</nav>
    </>
  )
}

