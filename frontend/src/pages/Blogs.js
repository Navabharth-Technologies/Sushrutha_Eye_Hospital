import React, { useEffect } from 'react';
import Tilt from 'react-parallax-tilt';
import { ArrowRight, Calendar, Clock } from 'lucide-react';
import { Link } from 'react-router-dom';
import './Blogs.css';

const blogsData = [
  {
    id: 1,
    slug: 'tips-for-a-healthy-vascular-system',
    title: "Top 10 Tips for a Healthy Vascular System: A Comprehensive Guide",
    excerpt: "Maintaining a healthy vascular system is crucial for overall well-being. Learn the top 10 actionable tips to keep your blood vessels in optimal condition.",
    image: "/images/blog_vascular.jpg",
    category: "Vascular Health",
    date: "August 15, 2026",
    author: "Dr. Samarth S Gowda",
    readTime: "5 min read"
  },
  {
    id: 2,
    slug: 'severe-pancreatitis-symptoms',
    title: "Severe Pancreatitis Symptoms: Warning Signs You Should Never Ignore",
    excerpt: "Pancreatitis can escalate quickly if left untreated. Discover the early warning signs and severe symptoms that require immediate medical attention.",
    image: "/images/blog_pancreatitis.jpg",
    category: "Gastroenterology",
    date: "August 02, 2026",
    author: "Dr. Prasanna B K",
    readTime: "7 min read"
  },
  {
    id: 3,
    slug: 'prevent-gastritis',
    title: "Top 10 Ways to Prevent Gastritis and Protect Stomach Health",
    excerpt: "Gastritis can be uncomfortable and disruptive. Explore effective dietary changes and lifestyle habits to prevent gastritis and maintain a healthy stomach.",
    image: "/images/blog_gastritis.jpg",
    category: "Digestive Health",
    date: "July 28, 2026",
    author: "Dr. Prasanna B K",
    readTime: "6 min read"
  }
];

const Blogs = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = "Blogs & Insights - Northwest Hospital";
  }, []);

  return (
    <div className="blogs-page">
      {/* Simple Header */}
      <section className="blogs-simple-header">
        <div className="container">
          <h1 className="blogs-simple-title">Our Blogs & Insights</h1>
          <p className="blogs-simple-subtitle">Stay informed with the latest medical news and health tips.</p>
        </div>
      </section>

      {/* Blogs Grid */}
      <section className="blogs-grid-section">
        <div className="container">
          <div className="blogs-grid">
            {blogsData.map((blog) => (
              <Tilt key={blog.id} tiltMaxAngleX={8} tiltMaxAngleY={8} scale={1.02} transitionSpeed={1500} glareEnable={true} glareMaxOpacity={0.2} glareBorderRadius="12px">
                <article className="blog-card">
                  <div className="blog-card-image-wrapper">
                    <img src={process.env.PUBLIC_URL + blog.image} alt={blog.title} className="blog-card-img" />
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
