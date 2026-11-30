import React from 'react'
import postsData from '../../posts.json'
import Posts from '../Posts/Posts'
import '../AllArticles/AllArticles.css'


export default function NaturalViews() {
const naturalPosts = postsData.posts.filter(function (post){
  return post.category ==='مناظر طبيعية'
});
  return (
    
   <>
   <Posts articles={naturalPosts} />
   </>
  )
}
