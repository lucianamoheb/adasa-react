import React from 'react'
import './Home.css'
import postsData from "../../posts.json"
import { Outlet, NavLink } from 'react-router-dom';
import Posts from './../Posts/Posts';
import ArticlesPage from '../ArticlesPage/ArticlesPage';
import img1 from '../assets/photo-1472099645785-5658abf4ff4e (1).jpeg'
import img2 from '../assets/photo-1500648767791-00dcc994a43e (1).jpeg'
import img3 from '../assets/photo-1507003211169-0a1dd7228f2d (1).jpeg'


const posts= postsData.posts
export default function Home() {
  return (
    <>
    
   <Outlet />
   <div className='bg-black home-sec1 py-5'>
  
    <h1 className='text-center'>اكتشف <span>فن</span></h1> 
    <h1 className='text-center'>التصوير الفوتوغرافي</h1> 

    <p className='text-center'>انغمس في أسرار المحترفين ونصائح عملية لتطوير مهاراتك في التصوير.</p>

<div className="btns d-flex flex-row justify-content-center align-content-center gap-4">

    <button type="button" className="btn  px-5 py-3  rounded-5  btn-explore">استكشف  المقالات<i className="fa-solid fa-arrow-left-long me-3"></i></button>

    <button type="button" className="btn  px-5 py-2 rounded-5 btn-know-more"><i className="fa-solid fa-circle-info ms-2"></i>اعرف المزيد</button>

</div>


<div className="cards-info justify-content-center align-items-center g-3 row mx-5">

<div className="col-sm-6 col-md-3">
  <div className="card-info  rounded-4   px-3 py-3 my-5">
<i className="fa-solid fa-newspaper d-block mx-auto fs-3 mb-2"></i>
<p className='text-center '>50+</p>
<span className='text-center d-block mx-auto'>مقالة</span>
  </div>
</div>

<div className="col-sm-6 col-md-3">
<div className="card-info  rounded-4  px-5 py-3 my-5">
<i className="fa-solid fa-users d-block mx-auto fs-3 mb-2"></i>
<p className='text-center '>+10ألف</p>
<span className='text-center d-block mx-auto'>قارئ</span>
  </div>
</div>

<div className="col-sm-6 col-md-3">
<div className="card-info  rounded-4  px-5 py-3 my-5">
<i className="fa-solid fa-folder-open d-block mx-auto fs-3 mb-2"></i>
<p className='text-center '>4</p>
<span className='text-center d-block mx-auto'>تصنيفات</span>
  </div>
  </div>


  <div className="col-sm-6 col-md-3">

<div className="card-info  rounded-4  px-5 py-3 my-5">
<i className="fa-solid fa-pen-nib d-block mx-auto fs-3 mb-2"></i>
<p className='text-center '>6</p>
<span className='text-center d-block mx-auto'>كاتب</span>
  </div>
</div>
</div>
</div>
{/* ************************************** */}

<div className="home-sec2 bg-black py-5">
  <div className="container">
<h2 className='pt-5 text-white sec2-title '>مقالات مختارة</h2>
<p className='sec2-subtitle'>محتوى منتقى لبدء رحلة تعلمك</p>


 <NavLink to='/blog/AllArticles'><button type="button" className="btn me-3 btn-show-all py-2 px-4 rounded-3">عرض الكل <i className="fa-solid fa-angle-left" ></i></button></NavLink>

<div className="home-art-cards mt-5 row g-4">

{posts.slice(0,3).map(function(post){
  return(
    
    <NavLink to={`/articlespage/${post.id}`} className='text-decoration-none'><div className="art-card w-100 rounded-4 d-flex flex-row w-100 h-100 mb-5 col-12" >

<div className="img-side w-50">
  <img src={post.image} alt=""  className='w-100 h-100 postimage overflow-hidden'/>
</div>

<div className="text-side mt-3 me-3">
  <span className='category ms-2 px-2 py-1 rounded-5'>{post.category}</span>
  <span className='readtime'>{post.readTime}</span>

  <p className='title mt-4'>{post.title}</p>
  <span className='excerpt'>{post.excerpt}</span>

<div className="card-footer">

  <div className="card-author d-flex justify-content-start align-items-center gap-3">
    <div className="card-author-img ">
      <img src={post.author.avatar} alt="" className='rounded-circle ' />
    </div>
    <div className="card-author-name-date">
      <p className='m-0 p-0'>{post.author.name}</p>
      <span>{post.date}</span>
    </div>
  </div>

</div>

</div>
  </div></NavLink>

  );
})}
  


</div>

</div>
</div>


{/* **************************************** */}

<div className="home-sec3 py-5 ">
<h2 className='text-center'>استكشف حسب الموضوع</h2>
<p className='text-center'>اعثر على محتوى مصمم حسب اهتماماتك</p>


<div className="container">
<div className="home-sec3-cards row g-4">

<div className="col-md-3 col-sm-6">
<div className="card p-3 w-75">
  <div className="icon p-2">
    <i className="fa-solid fa-sun py-3 px-4 d-flex justify-content-center align-items-center rounded-3"></i>
  </div>
  <p>إضاءة</p>
  <span>3 مقالة</span>
</div>


  </div>


<div className="col-md-3 col-sm-6">
<div className="card p-3 w-75">
  <div className="icon p-2">
    <i className="fa-solid fa-user py-3 px-4 d-flex justify-content-center align-items-center rounded-3"></i>
  </div>
  <p>بورتريه</p>
  <span>3 مقالة</span>
</div>


  </div>



<div className="col-md-3 col-sm-6">
<div className="card p-3 w-75">
  <div className="icon p-2">
    <i className="fa-solid fa-mountain-sun py-3 px-4 d-flex justify-content-center align-items-center rounded-3"></i>
  </div>
  <p>مناظر طبيعية</p>
  <span>2 مقالة</span>
</div>


  </div>



<div className="col-md-3 col-sm-6">
<div className="card p-3 w-75">
  <div className="icon p-2">
    <i className="fa-solid fa-sliders py-3 px-4 d-flex justify-content-center align-items-center rounded-3"></i>
  </div>
  <p> 
تقنيات</p>
  <span>5 مقالة</span>
</div>


  </div>



  <div className="col-md-3 col-sm-6">
<div className="card p-3 w-75">
  <div className="icon p-2">
    <i className="fa-solid fa-sun py-3 px-4 d-flex justify-content-center align-items-center rounded-3"></i>
  </div>
  <p>معدات</p>
  <span>3 مقالة</span>
</div>


  </div>


</div>

</div>
</div>



<div className="home-sec4 py-5 bg-black">
  <div className="container">
    <h2>أحدث المقالات</h2>
    <div className="two-sides d-flex justify-content-between align-items-center">
    <p className='subtitle'>محتوى جديد طازج من المطبعة</p>
    <NavLink to='\blog\allarticles' className='to-all-articles text-decoration-none'>عرض جميع المقالات</NavLink>
    </div>

        <Posts articles={posts.slice(3,6)} />
  
  </div>
</div>


<div className="home-sec5 bg-black">

  <div className="container pb-5">
    <div className="sec5-card mx-auto p-5 w-75 rounded-4">
<div className="message ">
  <i className="fa-solid fa-envelope d-flex justify-content-center align-items-center rounded-3 px-4 py-3 mx-auto"></i>
</div>

<h2 className='text-center'>اشترك في نشرتنا الإخبارية</h2>
<p className='text-center subtext'>احصل على نصائح التصوير الحصرية ودروس جديدة مباشرة في بريدك الإلكتروني</p>

<div className="email-input-subscribe d-flex flex-row justify-content-center align-items-center">
  <div class="mb-3">
    <input type="email" className="form-control align-content-end py-3" id="exampleInputEmail1" aria-describedby="emailHelp" placeholder='أدخل بريدك الإلكتروني
'/>
  </div>

  <div className="btn">
    <button className='px-4 py-3 text-white btn-sub rounded-3'>اشترك الآن</button>
  </div>
</div>

<div className="card-footer d-flex justify-content-around align-items-center gap-4">

<div className="imgs d-flex justify-content-start align-items-center">
<img src={img1} alt="" className='rounded-circle'/>
<img src={img2} alt="" className='rounded-circle'/>
<img src={img3} alt="" className='rounded-circle'/>
</div>

<div className="right-middle">
  <p>انضم لـ +<span className='text-white'>10,000</span> مصور
</p>
</div>

<div className="left-middle">
  <p>بدون إزعاج</p>
</div>


<div className="left">
  <p>إلغاء الاشتراك في أي وقت</p>
</div>


</div>

    </div>
  </div>
</div>
  

    </>
  )
}
