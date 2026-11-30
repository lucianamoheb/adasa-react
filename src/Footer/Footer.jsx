import React from 'react'
import './Footer.css'
import { Outlet } from 'react-router-dom'
export default function Footer() {
  return (
    <>
    <Outlet />
    <footer className='bg-black text-white py-4'>
        <div className="container">
            <div className='row g-4  mb-5'>

            <div className="col-md-3 col-sm-6">
                <div className='RightFooterHeader d-flex flex-row gap-2'>
                <div className='FooterLetter d-flex justify-content-center align-items-center rounded-2'>
                    <p>ع</p>
                </div>
                <p className='rightTextHeader'>عدسه </p>
            </div>
            <p className='FooterRightText'>مدونة متخصصة في فن التصوير الفوتوغرافي، نشارك معكم أسرار المحترفين ونصائح عملية لتطوير مهاراتكم.</p>

            <div className="FooterSocialMedia d-flex flex-row align-items-center gap-2">


                <div className="FooterXTwitter px-3 py-2 rounded-3 d-flex justify-content-center align-items-center">
                    <i className="fa-brands fa-x-twitter d-flex justify-content-center align-items-center"></i>
                </div>
                

                <div className="FooterGithub px-3 py-2 rounded-3 d-flex justify-content-center align-items-center">
                    <i className="fa-brands fa-github d-flex justify-content-center align-items-center"></i>
                </div>


                <div className="FooterLinkedin px-3 py-2 rounded-3 d-flex justify-content-center align-items-center">
                    <i className="fa-brands fa-linkedin d-flex justify-content-center align-items-center"></i>
                </div>

                <div className="FooterYoutube px-3 py-2 rounded-3 d-flex justify-content-center align-items-center">
                    <i className="fa-brands fa-youtube d-flex justify-content-center align-items-center"></i>
                </div>


            </div>
            </div>

            <div className="col-md-3 col-sm-6">
            <p className='FooterHeaderRightMiddle d-flex align-items-center gap-2'>استكشاف</p>
            <ul className='FooterRightMiddleList'>

            <li>
            <i className="fa-solid fa-angle-left ms-2"></i>
            الرئيسية
            </li>

            <li>
            <i className="fa-solid fa-angle-left ms-2"></i>
            المدونه
            </li>

            <li>
            <i className="fa-solid fa-angle-left ms-2"></i>
            من نحن
            </li>

            </ul>
            </div>

            <div className="col-md-3 col-sm-6">

                <p className='FooterHeaderLeftMiddle d-flex align-items-center gap-2'>التصنيفات</p>
            <ul className='FooterLeftMiddleList'>

            <li>
            <i className="fa-solid fa-angle-left ms-2"></i>
            إضاءة
            </li>

            <li>
            <i className="fa-solid fa-angle-left ms-2"></i>
            بورتريه
            </li>

            <li>
            <i className="fa-solid fa-angle-left ms-2"></i>
             مناظر طبيعية
            </li>

            <li>
            <i className="fa-solid fa-angle-left ms-2"></i>
            تقنيات
            </li>

            </ul>

            </div>

            <div className="col-md-3 col-sm-6">

            <p className='FooterHeaderLeft d-flex align-items-center gap-2'>ابقى على اطلاع</p>
            <p className='FooterLeftText'>اشترك للحصول على أحدث المقالات والتحديثات.</p>

            <div className="mb-3">
            <label htmlFor="exampleFormControlInput1" className="form-label"></label>
            <input type="email" className="form-control bg-black " id="exampleFormControlInput1" placeholder="ادخل بريدك الالكترونى"/>
            </div>

            <button className='px-3 py-3 rounded-5 FooterBtn w-100 border-0'>اشترك</button>

            </div>
        
        </div>
        </div>

        <div className='emptyBorder w-100'></div>

        <div className="conatiner ">
            <div className='privacy-copyrights d-flex justify-content-around align-items-center mt-4'>

                <div className="copyrights">
                    <p>© 2026 عدسة. صنع بكل <i className="fa-solid fa-heart text-danger"></i> جميع الحقوق محفوظة.</p>
                </div>

                <div className="privacy">
                    <span className='ms-3'>سياسة الخصوصية</span>
                    <span>شروط الخدمة</span>
                </div>

            </div>
        </div>
    </footer>
    </>
  )
}
