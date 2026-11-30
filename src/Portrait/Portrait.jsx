import React from 'react'
import'../AllArticles/AllArticles.css'
import postsData from '../../posts.json'
import Posts from '../Posts/Posts'


export default function Portrait() {

  const portrait =postsData.posts.filter(function(post){
    return post.category==='بورتريه'
  });
  return (
   <>
   <Posts articles={portrait}/>
   </>
  )
}
