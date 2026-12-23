import React, { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Calendar, User, Clock } from 'lucide-react';
import { blogPostsData } from '../data/blogPostsData';
import { hospitalInfo } from '../data/hospitalInfo';
import './BlogPost.css';

const BlogPost = () => {
  const { slug } = useParams();
  const post = blogPostsData[slug];

  useEffect(() => {
    window.scrollTo(0, 0);
    if (post) {
      document.title = `${post.title} - ${hospitalInfo.name}`;
    }
  }, [post]);

  if (!post) {
    return (
      <div className="blog-post-not-found">
        <div className="container text-center">
          <h2>Article Not Found</h2>
          <p>The blog post you are looking for does not exist.</p>
          <Link to="/blogs" className="back-btn">Back to Blogs</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="blog-post-page">
      <div className="post-hero">
        <div className="container">
          <div className="post-hero-nav">
            <Link to="/blogs" className="back-btn-outline">
              <ArrowLeft size={16} /> Back to all articles
            </Link>
          </div>
          <div className="post-hero-content">
            <div className="post-category">{post.category}</div>
            <h1 className="post-title">{post.title}</h1>
            <div className="post-meta-container">
              <div className="post-meta">
                <span className="meta-item"><User size={16} /> {post.author}</span>
                <span className="meta-item"><Calendar size={16} /> {post.date}</span>
                <span className="meta-item"><Clock size={16} /> {post.readTime}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="post-content-section container">
        <div className="post-layout">
          <main className="post-main">
            <div className="post-featured-image">
              <img
                src={process.env.PUBLIC_URL + post.image}
                alt={post.title}
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.style.background = 'linear-gradient(135deg, #1D2A5C, #169DD8)';
                }}
              />
            </div>

            <article className="post-body" dangerouslySetInnerHTML={{ __html: post.content }} />
          </main>

          <aside className="post-sidebar">
            <div className="sidebar-widget related-widget">
              <h3 className="widget-title">Related Articles</h3>
              {Object.entries(blogPostsData)
                .filter(([key]) => key !== slug)
                .slice(0, 2)
                .map(([key, relatedPost]) => (
                  <div className="related-item" key={key}>
                    <div className="related-thumb" style={{ backgroundImage: `url(${process.env.PUBLIC_URL + relatedPost.image})`, backgroundColor: '#1D2A5C' }}></div>
                    <div className="related-info">
                      <span className="related-cat">{relatedPost.category}</span>
                      <h4><Link to={`/blogs/${key}`}>{relatedPost.title}</Link></h4>
                    </div>
                  </div>
                ))}
            </div>

            <div className="sidebar-widget emergency-widget">
              <h3 className="emergency-title">Need Eye Care?</h3>
              <p>Contact {hospitalInfo.name}, Mysuru for consultations and enquiries.</p>
              <a href={`tel:+91${hospitalInfo.phonePrimary}`} className="emergency-call-btn">
                Call {hospitalInfo.phonePrimaryDisplay}
              </a>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
};

export default BlogPost;
