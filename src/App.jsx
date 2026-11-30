import React from 'react'
import NavBar from './NavBar/NavBar'
import Home from './Home/Home'
import Footer from './Footer/Footer'
import Layout from './Layout/Layout'
import Blog from './Blog/Blog'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Us from './Us/Us'
import AllArticles from './AllArticles/AllArticles'
import Light from './Light/Light'
import Portrait from './Portrait/Portrait'
import NaturalViews from './NaturalViews/NaturalViews';
import Tech from './Tech/Tech';
import Tools from './Tools/Tools';
import ArticlesPage from './ArticlesPage/ArticlesPage'
import NotFound from './NotFound/NotFound'



export default function App() {

  const Router = createBrowserRouter(
    [
      {path:"", element:<Layout />, errorElement:<NotFound />, children:[
          {index:true , element:<Home />},
          {path:"home" , element:<Home />},
          {path:"articlespage/:id" , element:<ArticlesPage />},
        {path:"blog" , element:<Blog /> ,children:[
          {path:"allArticles" , element:<AllArticles />},
          {path:"light" , element:<Light />},
          {path:"portrait" , element:<Portrait/> },
          {path:"naturalviews" , element:<NaturalViews />},
          {path:"tech" , element:<Tech />},
          {path:"tools" , element:<Tools />}
        ]},
        {path:'us' , element:<Us />}
      ]}
    ]
  )
  return (
    <>
      <RouterProvider router ={Router}/>
    </>
  )
}
