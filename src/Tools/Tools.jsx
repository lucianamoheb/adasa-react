import React from 'react'
import '../AllArticles/AllArticles.css'
import postsData from '../../posts.json'
import Posts from '../Posts/Posts'


export default function Tools() {
  const tool = postsData.posts.filter(function(post){
    return post.category==='معدات'
  });
  return (
   <> <Posts articles={tool} /> </> 
  )
}
