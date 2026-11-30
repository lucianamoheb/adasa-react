import React from 'react'
import '../AllArticles/AllArticles.css'
import postsData from '../../posts.json'
import Posts from '../Posts/Posts'

export default function Tech() {

  const tech = postsData.posts.filter(function(post){
    return post.category==='تقنيات'
  })
  return (
    <> <Posts articles={tech}/> </>
  )
}
