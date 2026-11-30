import React from 'react'
import postsData from '../../posts.json'
import '../AllArticles/AllArticles.css'


export default function Light() {
  
  const lightPosts = postsData.posts.filter(function (post) {
    return post.category ==='إضاءة'
   });

  return (
   <>
   <div className="container-fluid">
   <div className="cards row g-4">
    {lightPosts.map(function(post){
      return(
    <div className=" col-md-4" key={post.id}>
      <div className="card h-100 allCard rounded-4">
        <div className="category px-3 py-1 rounded-5 border border-1 border-secondary bg-black position-absolute w-auto  z-1">
        <span className='text-center d-flex justify-content-center align-items-center'>{post.category}</span>
      </div>
  <img src={post.image} className="card-img-top" alt="..."></img>
  <div className="card-body">
    <div className="time-date">
      <span className='ms-3 d-inline-block'>{post.readTime}</span>
      <span>{post.date}</span>
    </div>
    <h5 className="card-title">{post.title}</h5>
    <p className="card-text">{post.excerpt}</p>
  </div>

  <div className="card-footer">
<div className="line w-100"></div>

<div className="footer d-flex justify-content-between align-items-center mt-4">

  <div className="footer-right d-flex justify-content-end align-items-start gap-3">

    <div className="footer-right-img">
    <img src={post.author.avatar} alt="" className='rounded-circle'/>
    </div>

    <div className="footer-right-text">
      <p className='footer-author-name m-0 p-0'>{post.author.name}</p>
      <p className='footer-author-role m-0 p-0'>{post.author.role}</p>
    </div>
  </div>

<div className="footer-left">
  <div className="arrow-circle p-2 rounded-circle">
    <i className="fa-solid fa-angle-left"></i>
  </div>
</div>

</div>

  </div>
</div></div>
  
  );
})}
</div></div>
   </>
  )
}
