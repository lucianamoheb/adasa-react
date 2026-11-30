import React from 'react'
import { useParams } from 'react-router-dom';
import postData from '../../posts.json'
import Posts from '../Posts/Posts'
import './ArticlesPage.css'

export default function ArticlesPage() {
  const params = useParams();
  const articleId =params.id;

  const allPosts = postData.posts ;
  let article = null;



  for (let i = 0; i < allPosts.length; i++) {
    if (String(allPosts[i].id) === String(articleId)) {
      article = allPosts[i];
      break;
    }
  }

  return (
    <>
<div className="sec1-cover position-relative overflow-hidden ">
  <img src={article.image} alt="" className='object-fit-cover w-100'/>


  <div className="sec1-cover-text z-2 position-absolute  p-3 z-2 ">
    
    <span className='cat text-white border rounded-5 px-3 py-2 d-inline-block w-auto border-0 ms-3'>{article.category}</span>
    <span className='date ms-3 text-white'>{article.date}</span>
    <span className='reading-time ms-3 text-white'>{article.readTime}</span>

    <h1 className='pt-4'>إتقان تصوير الساعة الذهبية: دليل</h1>
    <h1>شامل</h1>

    <div className="article-author px-3 py-3 border border-1  d-flex justify-content-start align-items-center rounded-3 w-25 gap-3 mt-5">
<div className="img">
  <img src={article.author.avatar} alt="" className='rounded-circle '/>
</div>
<div className="name-job">
  <p className='text-white p-0 m-0'>{article.author.name}</p>
  <p className='job'>{article.author.role}</p>
</div>

    </div>
  </div>
</div>



<div className="sec2-articles-page py-5" dir="rtl">
  <div className="container">
    <div className="row g-4 align-items-start">

      
      <div className="col-lg-8">
        <div className="article-body">
          <p className="lead-text mb-4">
            {article.excerpt}
          </p>

          
          <h3 id="sec-1" className="article-heading mt-4 mb-3">لماذا الساعة الذهبية؟</h3>
          <p className="article-paragraph mb-4">
            الضوء خلال هذا الوقت له صفات فريدة تجعله مثالياً للتصوير الفوتوغرافي...
          </p>

          <h3 id="sec-2" className="article-heading mt-4 mb-3">التحضير المسبق</h3>
          <p className="article-paragraph mb-4">
            التخطيط الجيد أساس نجاح أي جلسة تصوير خارجية...
          </p>

          <h3 id="sec-3" className="article-heading mt-4 mb-3">إعدادات الكاميرا</h3>
          <p className="article-paragraph mb-4">
            استخدم ISO منخفض للحصول على أفضل جودة للصورة...
          </p>

          <h3 id="sec-4" className="article-heading mt-4 mb-3">التكوين الفني</h3>
          <p className="article-paragraph mb-4">
            ضع العنصر الأساسي في نقطة قوة داخل الكادر...
          </p>

          <h3 id="sec-5" className="article-heading mt-4 mb-3">الخلاصة</h3>
          <p className="article-paragraph mb-4">
            الساعة الذهبية تمنح صورك عمقاً ودفئاً يصعب تكراره في أوقات أخرى...
          </p>
        </div>

       
        <div className="info-box p-4 rounded-4 mt-4 d-flex flex-wrap justify-content-between align-items-center gap-3">
          <div className="d-flex align-items-center gap-2">
            <i className="fa-solid fa-share-nodes text-orange"></i>
            <span className="fw-bold text-white">شارك المقال</span>
          </div>
          <div className="d-flex gap-2">
            <button type="button" className="share-btn" aria-label="X">
              <i className="fa-brands fa-x-twitter"></i>
            </button>
            <button type="button" className="share-btn" aria-label="LinkedIn">
              <i className="fa-brands fa-linkedin-in"></i>
            </button>
            <button type="button" className="share-btn" aria-label="WhatsApp">
              <i className="fa-brands fa-whatsapp"></i>
            </button>
            <button type="button" className="share-btn" aria-label="Copy link">
              <i className="fa-solid fa-link"></i>
            </button>
          </div>
        </div>

       
        <div className="info-box p-4 rounded-4 mt-4 d-flex flex-column flex-sm-row align-items-center gap-4">
          <img
            src={article.author?.avatar || article.image}
            alt={article.author?.name || "كاتب المقال"}
            className="author-avatar rounded-4 object-fit-cover"
          />
          <div className="text-center text-sm-end">
            <span className="text-orange small d-block mb-1">كاتب المقال</span>
            <h5 className="text-white fw-bold mb-1">{article.author?.name || "سالم أحمد"}</h5>
            <p className="text-secondary small mb-2">{article.author?.role || "مصور محترف"}</p>
            <p className="text-light-muted small mb-0">
              {article.author?.bio || "مصور فوتوغرافي شغوف بمشاركة المعرفة والخبرات في عالم التصوير الفوتوغرافي."}
            </p>
          </div>
        </div>
      </div>

      
      <div className="col-lg-4">
        <div className="sidebar-sticky d-flex flex-column gap-4">

       
          <div className="info-box p-4 rounded-4">
            <div className="d-flex align-items-center gap-2 mb-3">
              <i className="fa-solid fa-list text-orange"></i>
              <h5 className="text-white fw-bold mb-0">محتويات المقال</h5>
            </div>
            <ul className="toc-list list-unstyled m-0 p-0 d-flex flex-column gap-2">
              <li><a href="#sec-1" className="toc-link ">1 لماذا الساعة الذهبية؟</a></li>
              <li><a href="#sec-2" className="toc-link">2 التحضير المسبق</a></li>
              <li><a href="#sec-3" className="toc-link">3 إعدادات الكاميرا</a></li>
              <li><a href="#sec-4" className="toc-link">4 التكوين الفني</a></li>
              <li><a href="#sec-5" className="toc-link">5 الخلاصة</a></li>
            </ul>
          </div>

          
          <div className="info-box p-4 rounded-4">
            <div className="row g-3 text-center">
              <div className="col-6">
                <div className="meta-card p-3 rounded-3">
                  <i className="fa-regular fa-clock text-orange mb-2 d-block"></i>
                  <div className="text-white fw-bold small">{article.readTime}</div>
                  <div className="text-secondary extra-small">وقت القراءة</div>
                </div>
              </div>
              <div className="col-6">
                <div className="meta-card p-3 rounded-3">
                  <i className="fa-regular fa-calendar text-orange mb-2 d-block"></i>
                  <div className="text-white fw-bold small">{article.date}</div>
                  <div className="text-secondary extra-small">تاريخ النشر</div>
                </div>
              </div>
            </div>
          </div>

         
          <div className="newsletter-box p-4 rounded-4 text-center">
            <div className="newsletter-icon mx-auto mb-3 rounded-3 d-flex align-items-center justify-content-center">
              <i className="fa-solid fa-envelope-open-text text-orange fs-5"></i>
            </div>
            <h5 className="text-white fw-bold mb-2">لا تفوّت جديدنا</h5>
            <p className="text-secondary small mb-3">اشترك للحصول على أحدث المقالات</p>
            <button type="button" className="btn btn-orange w-100 py-2 fw-bold rounded-3">
              تصفح المزيد
            </button>
          </div>

        </div>
      </div>

    </div>

   
    <div className="related-posts mt-5 pt-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h3 className="text-white fw-bold mb-1">مقالات قد تعجبك</h3>
          <p className="text-secondary small mb-0">استكشف المزيد من المحتوى المميز</p>
        </div>
        <a href="/blog/AllArticles" className="text-orange text-decoration-none small fw-bold">
          عرض الكل ←
        </a>
      </div>

  
    </div>
  </div>
</div>


<div className="sec3-articles-page bg-black py-5">
  <div className="container">
    <Posts articles={allPosts.slice(6,9)} />
  </div>
  
</div>

    </>

  )
}
