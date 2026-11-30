import React from 'react';
import { Link } from 'react-router-dom';
import './NotFound.css';
import NavBar from '../NavBar/NavBar';
import Footer from '../Footer/Footer';

export default function NotFound() {
  return (
   <>
   <NavBar />
    <section className="not-found-section d-flex align-items-center justify-content-center py-5" dir="rtl">
      <div className="container text-center position-relative">

       
        <div className="error-code-wrapper d-flex align-items-center justify-content-center gap-2 gap-md-3 mb-4">
          <span className="error-digit">4</span>

          {/* <div className="error-circle-outer d-flex align-items-center justify-content-center rounded-circle">
            <div className="error-circle-inner d-flex align-items-center justify-content-center rounded-circle">
              <i className="fa-regular fa-face-frown text-orange"></i>
            </div>
            <span className="dot dot-1"></span>
            <span className="dot dot-2"></span>
          </div> */}

         <span className="error-digit">0</span>
          <span className="error-digit">4</span>
        </div>

      
        <h1 className="text-white fw-bold mb-3">عفوًا! الصفحة غير موجودة</h1>
        <p className="error-desc mx-auto mb-4">
          الصفحة التي تبحث عنها غير موجودة أو تم نقلها. دعنا نعيدك إلى المسار الصحيح.
        </p>

        
        <div className="d-flex flex-wrap justify-content-center gap-3">
          <Link
            to="/"
            className="btn btn-orange px-4 py-2 rounded-3 fw-bold d-inline-flex align-items-center gap-2"
          >
            <i className="fa-solid fa-house"></i>
            <span>الذهاب للرئيسية</span>
          </Link>

          <Link
            to="/blog/AllArticles"
            className="btn btn-dark-outline px-4 py-2 rounded-3 fw-bold d-inline-flex align-items-center gap-2"
          >
            <i className="fa-regular fa-newspaper"></i>
            <span>تصفح المقالات</span>
          </Link>
        </div>

      </div>
    </section>
    <Footer />
    </>
  );
}