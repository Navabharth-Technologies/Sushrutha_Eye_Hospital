import React, { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Calendar, User, Clock, Share2 } from 'lucide-react';
import { blogPostsData } from '../data/blogPostsData';
import './BlogPost.css';

const BlogPost = () => {
  const { slug } = useParams();
  const post = blogPostsData[slug];

  useEffect(() => {
    window.scrollTo(0, 0);
    if (post) {
      document.title = `${post.title} - Northwest Hospital`;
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
      {/* Post Hero - Solid Dark Background */}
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

      {/* Post Content */}
      <div className="post-content-section container">
        <div className="post-layout">
          {/* Main Content */}
          <main className="post-main">
            <div className="post-featured-image">
              <img src={process.env.PUBLIC_URL + post.image} alt={post.title} />
            </div>
            
            <article className="post-body" dangerouslySetInnerHTML={{ __html: post.content }} />
            
            <div className="post-share-bottom">
              <h3>Share this article</h3>
              <div className="share-buttons">
                <button className="share-btn fb">F</button>
                <button className="share-btn tw">T</button>
                <button className="share-btn in">in</button>
                <button className="share-btn link"><Share2 size={18} /></button>
              </div>
            </div>
          </main>

          {/* Sidebar */}
          <aside className="post-sidebar">
            
            {/* Related Articles Widget */}
            <div className="sidebar-widget related-widget">
              <h3 className="widget-title">Related Articles</h3>
              {Object.entries(blogPostsData)
                .filter(([key]) => key !== slug)
                .slice(0, 2)
                .map(([key, relatedPost]) => (
                  <div className="related-item" key={key}>
                    <div className="related-thumb" style={{ backgroundImage: `url(${process.env.PUBLIC_URL + relatedPost.image})` }}></div>
                    <div className="related-info">
                      <span className="related-cat">{relatedPost.category}</span>
                      <h4><Link to={`/blogs/${key}`}>{relatedPost.title}</Link></h4>
                    </div>
                  </div>
                ))}
            </div>

            {/* Our Senior Specialists Widget */}
            <div className="sidebar-widget specialists-widget">
              <h3 className="widget-title">Our Senior Specialists</h3>
              <div className="specialist-item">
                <div className="author-avatar">Dr</div>
                <div className="author-details">
                  <h4>{post.author}</h4>
                  <p>Senior Specialist</p>
                </div>
              </div>
              <Link to="/doctors" className="btn-view-doctors">View All Doctors</Link>
            </div>
            
            {/* Emergency Line Card */}
            <div className="sidebar-widget emergency-widget">
              <h3 className="emergency-title">24/7 Emergency</h3>
              <p>For immediate medical assistance, contact our emergency department.</p>
              <a href="tel:+919035515866" className="emergency-call-btn">
                Call Now
              </a>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
};

export default BlogPost;
