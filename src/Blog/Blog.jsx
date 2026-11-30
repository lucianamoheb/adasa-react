import React, { useState } from 'react'
import "./Blog.css"
import NavBarBlog from '../NavBarBlog/NavBarBlog'
import { Outlet } from 'react-router-dom'
import Posts from '../Posts/Posts'
import postsData from '../../posts.json'
import AllArticles from '../AllArticles/AllArticles'



export default function Blog() {

const allposts = postsData.posts

    const [searchQuery , setSearchQuery] = useState('');
    const [viewMode , setViewMode] =useState('grid')

    function handleSearch(event){
        setSearchQuery(event.target.value);
    }

    function showGridView(){
        setViewMode('grid');
    }

    function showListView(){
        setViewMode('list');
    }

    return (
        <>

    <div className="discoverOurArticles py-5 mx-auto">
        <h1 className='text-center'>استكشف <span>مقالاتنا</span></h1>
        <p className='text-center'>اكتشف الدروس والرؤى وأفضل الممارسات للتطوير الحديث</p>

    </div>
    <div className="routes d-flex justify-content-between align-items-center bg-black p-5">
    <div className="search ">
           <input class="form-control searchArticle" type="text" placeholder="ابحث فى القالات... " aria-label="default input example" value={searchQuery} onChange={handleSearch}></input>
        </div>
        <div className="routlinks d-flex align-items-center gap-3">
           <NavBarBlog /> 
        </div>
    
</div>

<div className="container-fluid bg-black py-4">
  <div className="view-toggle d-flex align-items-center justify-content-end mb-5">
          <button
            type="button"
            onClick={showGridView}
            className={
              viewMode === 'grid'
                ? 'btn btn-warning text-white'
                : 'btn btn-dark text-secondary'
            }
            title="عرض شبكة (3 جنب بعض)"
          >
            <i className="fa-solid fa-border-all"></i>
          </button>

          <button
            type="button"
            onClick={showListView}
            className={
              viewMode === 'list'
                ? 'btn btn-warning text-white'
                : 'btn btn-dark text-secondary'
            }
            title="عرض قائمة (تحت بعض)"
          >
            <i className="fa-solid fa-bars"></i>
          </button>
        </div>
      
  
  <Outlet context={{searchQuery: searchQuery , viewMode:viewMode}} />
<AllArticles />
    
</div>


    
        </>
    )
}
