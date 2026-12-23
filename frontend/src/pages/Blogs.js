import React, { useEffect } from 'react';
import Tilt from 'react-parallax-tilt';
import { ArrowRight, Calendar, Clock } from 'lucide-react';
import { Link } from 'react-router-dom';
import { blogPostsData } from '../data/blogPostsData';
import { hospitalInfo } from '../data/hospitalInfo';
import './Blogs.css';

const blogsList = Object.entries(blogPostsData).map(([slug, post], idx) => ({
  id: idx + 1,
  slug,
  ...post,
}));

const Blogs = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = `Blog & Eye Care Guides - ${hospitalInfo.name}`;
  }, []);

  return (
    <div className="blogs-page">
      <section className="blogs-simple-header">
        <div className="container">
          <h1 className="blogs-simple-title">Blog &amp; Eye Care Guides</h1>
          <p className="blogs-simple-subtitle">Helpful vision care tips and guides from {hospitalInfo.name}, Mysuru.</p>
        </div>
      </section>

      <section className="blogs-grid-section">
        <div className="container">
          <div className="blogs-grid">
            {blogsList.map((blog) => (
              <Tilt key={blog.id} style={{ height: '100%' }} tiltMaxAngleX={8} tiltMaxAngleY={8} scale={1.02} transitionSpeed={1500} glareEnable={true} glareMaxOpacity={0.2} glareBorderRadius="14px">
                <article className="blog-card">
                  <div className="blog-card-image-wrapper">
                    <img
                      src={process.env.PUBLIC_URL + blog.image}
                      alt={blog.title}
                      className="blog-card-img"
                      onError={(e) => {
                        e.target.onerror = null;
                        e.target.style.background = 'linear-gradient(135deg, #1D2A5C, #169DD8)';
                      }}
                    />
                    <div className="blog-category">{blog.category}</div>
                  </div>
                  <div className="blog-card-content">
                    <div className="blog-meta">
                      <span className="meta-item"><Calendar size={14} /> {blog.date}</span>
                      <span className="meta-item"><Clock size={14} /> {blog.readTime}</span>
                    </div>
                    <h3 className="blog-card-title">{blog.title}</h3>
                    <div className="blog-card-footer">
                      <Link to={`/blogs/${blog.slug}`} className="read-more-link" style={{ textDecoration: 'none' }}>
                        Read More <ArrowRight size={14} style={{ marginLeft: '4px' }} />
                      </Link>
                    </div>
                  </div>
                </article>
              </Tilt>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Blogs;
