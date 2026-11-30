import React from 'react'
import './NavBarBlog.css'
import { NavLink, Outlet } from 'react-router-dom'
import AllArticles from './../AllArticles/AllArticles';
import Light from '../Light/Light';
import Portrait from './../Portrait/Portrait';
import NaturalViews from '../NaturalViews/NaturalViews';
import Tech from '../Tech/Tech';
import Tools from '../Tools/Tools';


export default function NavBarBlog() {
  return (
    <>
   
<NavLink to='AllArticles' className='NavBarBloglinks text-secondary border border-1 border-secondary rounded-4 px-2 py-1 text-decoration-none text-nowrap'>جميع المقالات</NavLink>
<NavLink to='Light' className='text-secondary border border-1 border-secondary rounded-4 px-2 py-1 text-decoration-none'>إضاءة</NavLink>
<NavLink to='Portrait' className='text-secondary border border-1 border-secondary rounded-4 px-2 py-1 text-decoration-none'>بورتريه</NavLink>
<NavLink to='NaturalViews' className='text-secondary border border-1 border-secondary rounded-4 px-2 py-1 text-decoration-none'>مناظر طبيعية</NavLink>
<NavLink to='Tech' className='text-secondary border border-1 border-secondary rounded-4 px-2 py-1 text-decoration-none'>تقنيات</NavLink>
<NavLink to='Tools' className='text-secondary border border-1 border-secondary rounded-4 px-2 py-1 text-decoration-none'>معدات</NavLink>
 
    </>
  )
}
