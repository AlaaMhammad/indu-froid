import { Link, useParams } from 'react-router';
import { ArrowRight, ArrowLeft, Building2, Calendar, Clock, User, Share2 } from 'lucide-react';
import { blogPosts } from '../data/blogPosts';
import ReactMarkdown from 'react-markdown';

export function BlogPostPage() {
  const { slug } = useParams<{ slug: string }>();
  const post = blogPosts.find(p => p.slug === slug);

  if (!post) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center" dir="rtl">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">المقال غير موجود</h1>
          <Link to="/blog" className="text-[#630ddb] hover:text-[#db0d44] font-bold">
            العودة للمدونة
          </Link>
        </div>
      </div>
    );
  }

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: post.title,
        text: post.excerpt,
        url: window.location.href,
      });
    } else {
      navigator.clipboard.writeText(window.location.href);
      alert('تم نسخ الرابط!');
    }
  };

  return (
    <div className="min-h-screen bg-white" dir="rtl">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-50 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <Link to="/" className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-[#630ddb] to-[#db0d44] rounded-xl flex items-center justify-center">
                <Building2 className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold bg-gradient-to-r from-[#630ddb] to-[#db0d44] bg-clip-text text-transparent">
                  INDU FROID
                </h1>
                <p className="text-xs text-gray-600">المدونة التقنية</p>
              </div>
            </Link>
            
            <div className="flex items-center gap-4">
              <Link 
                to="/blog"
                className="hidden md:flex items-center gap-2 text-gray-700 hover:text-[#630ddb] transition-colors"
              >
                <ArrowRight className="w-5 h-5" />
                <span>المدونة</span>
              </Link>
              <Link 
                to="/app"
                className="px-6 py-2.5 bg-gradient-to-r from-[#630ddb] to-[#db0d44] text-white font-bold rounded-xl hover:shadow-lg hover:scale-105 transition-all"
              >
                دخول التطبيق
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Article Hero */}
      <section className="bg-gradient-to-br from-purple-50 via-white to-pink-50 py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link 
            to="/blog"
            className="inline-flex items-center gap-2 text-[#630ddb] hover:text-[#db0d44] font-bold mb-8 transition-colors"
          >
            <ArrowRight className="w-5 h-5" />
            <span>العودة للمدونة</span>
          </Link>

          <div className="mb-8 rounded-2xl overflow-hidden shadow-2xl">
            <img 
              src={post.image}
              alt={post.title}
              className="w-full h-auto object-cover"
            />
          </div>

          <div className="flex items-center gap-2 mb-6">
            <span className="px-4 py-2 bg-gradient-to-r from-[#630ddb]/10 to-[#db0d44]/10 text-[#630ddb] text-sm font-bold rounded-full">
              {post.category}
            </span>
          </div>

          <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6 leading-tight">
            {post.title}
          </h1>

          <p className="text-xl text-gray-600 mb-8 leading-relaxed">
            {post.excerpt}
          </p>

          <div className="flex flex-wrap items-center gap-6 text-gray-600 mb-8">
            <div className="flex items-center gap-2">
              <User className="w-5 h-5" />
              <span className="font-bold">{post.author}</span>
            </div>
            <div className="flex items-center gap-2">
              <Calendar className="w-5 h-5" />
              <span>{new Date(post.date).toLocaleDateString('ar-SA', { 
                year: 'numeric', 
                month: 'long', 
                day: 'numeric' 
              })}</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="w-5 h-5" />
              <span>{post.readTime}</span>
            </div>
          </div>

          <button
            onClick={handleShare}
            className="inline-flex items-center gap-2 px-6 py-3 bg-white border-2 border-gray-200 text-gray-900 font-bold rounded-xl hover:border-[#630ddb] hover:shadow-lg transition-all"
          >
            <Share2 className="w-5 h-5" />
            <span>مشاركة المقال</span>
          </button>
        </div>
      </section>

      {/* Article Content */}
      <article className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="prose prose-xl max-w-none">
            <style dangerouslySetInnerHTML={{__html: `
              /* Typography */
              .prose {
                font-family: 'Noto Sans Arabic', 'Cairo', sans-serif;
                color: #1a1a1a;
                line-height: 1.9;
              }
              
              /* Headings */
              .prose h1 {
                font-size: 2.5rem;
                font-weight: 800;
                color: #111827;
                margin-top: 3rem;
                margin-bottom: 1.5rem;
                line-height: 1.3;
                padding-bottom: 1rem;
                border-bottom: 3px solid #630ddb;
              }
              
              .prose h2 {
                font-size: 2rem;
                font-weight: 700;
                color: #1f2937;
                margin-top: 3rem;
                margin-bottom: 1.25rem;
                line-height: 1.4;
                padding-right: 1rem;
                border-right: 4px solid #db0d44;
                background: linear-gradient(to left, transparent, rgba(99, 13, 219, 0.03));
                padding: 0.75rem;
                border-radius: 0.5rem;
              }
              
              .prose h3 {
                font-size: 1.5rem;
                font-weight: 600;
                color: #374151;
                margin-top: 2rem;
                margin-bottom: 1rem;
                line-height: 1.5;
              }
              
              /* Paragraphs */
              .prose p {
                color: #4b5563;
                font-size: 1.125rem;
                line-height: 1.9;
                margin-bottom: 1.5rem;
                text-align: justify;
              }
              
              /* Links */
              .prose a {
                color: #630ddb;
                font-weight: 600;
                text-decoration: none;
                border-bottom: 2px solid transparent;
                transition: all 0.3s ease;
                padding-bottom: 1px;
              }
              
              .prose a:hover {
                color: #db0d44;
                border-bottom-color: #db0d44;
              }
              
              /* Lists */
              .prose ul, .prose ol {
                margin: 1.5rem 0;
                padding-right: 2rem;
              }
              
              .prose li {
                color: #4b5563;
                font-size: 1.125rem;
                line-height: 1.8;
                margin-bottom: 0.75rem;
                padding-right: 0.5rem;
              }
              
              .prose li::marker {
                color: #630ddb;
                font-weight: bold;
              }
              
              /* Strong text */
              .prose strong {
                color: #111827;
                font-weight: 700;
              }
              
              /* Inline code */
              .prose code {
                color: #630ddb;
                background: linear-gradient(135deg, rgba(99, 13, 219, 0.08), rgba(219, 13, 68, 0.08));
                padding: 0.25rem 0.5rem;
                border-radius: 0.375rem;
                font-size: 0.95em;
                font-family: 'Courier New', monospace;
                border: 1px solid rgba(99, 13, 219, 0.2);
                font-weight: 500;
              }
              
              /* Code blocks */
              .prose pre {
                background: linear-gradient(135deg, #1f2937 0%, #111827 100%);
                color: #f3f4f6;
                border-radius: 1rem;
                padding: 2rem;
                margin: 2rem 0;
                overflow-x: auto;
                box-shadow: 0 10px 40px rgba(0, 0, 0, 0.3);
                border: 1px solid rgba(99, 13, 219, 0.3);
                position: relative;
              }
              
              .prose pre::before {
                content: '';
                position: absolute;
                top: 0;
                left: 0;
                right: 0;
                height: 3px;
                background: linear-gradient(90deg, #630ddb, #db0d44);
              }
              
              .prose pre code {
                background: transparent;
                color: #f3f4f6;
                padding: 0;
                border: none;
                font-size: 0.95rem;
                line-height: 1.7;
                text-shadow: 0 1px 2px rgba(0, 0, 0, 0.5);
              }
              
              /* Blockquotes */
              .prose blockquote {
                border-right: 4px solid #db0d44;
                background: linear-gradient(to left, transparent, rgba(219, 13, 68, 0.05));
                padding: 1.5rem;
                margin: 2rem 0;
                border-radius: 0.5rem;
                font-style: italic;
              }
              
              .prose blockquote p {
                color: #374151;
                margin: 0;
              }
              
              /* Horizontal rule */
              .prose hr {
                border: none;
                height: 2px;
                background: linear-gradient(90deg, transparent, #630ddb, #db0d44, transparent);
                margin: 3rem 0;
              }
              
              /* Tables */
              .prose table {
                width: 100%;
                border-collapse: collapse;
                margin: 2rem 0;
                box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
                border-radius: 0.5rem;
                overflow: hidden;
              }
              
              .prose th {
                background: linear-gradient(135deg, #630ddb, #db0d44);
                color: white;
                font-weight: 700;
                padding: 1rem;
                text-align: right;
              }
              
              .prose td {
                padding: 1rem;
                border-bottom: 1px solid #e5e7eb;
              }
              
              .prose tr:hover {
                background: rgba(99, 13, 219, 0.05);
              }
              
              /* Checkmarks */
              .prose p:has(> span:first-child:contains("✅")) {
                display: flex;
                align-items: center;
                gap: 0.75rem;
                padding: 0.75rem;
                background: linear-gradient(to left, transparent, rgba(34, 197, 94, 0.05));
                border-radius: 0.5rem;
                margin: 0.5rem 0;
              }
              
              /* Special formatting for key points */
              .prose p > strong:first-child {
                color: #630ddb;
              }
              
              /* Emoji spacing */
              .prose img[alt*="emoji"] {
                display: inline;
                margin: 0;
                vertical-align: middle;
              }
              
              /* Responsive */
              @media (max-width: 768px) {
                .prose {
                  font-size: 1rem;
                }
                
                .prose h1 {
                  font-size: 2rem;
                }
                
                .prose h2 {
                  font-size: 1.5rem;
                }
                
                .prose h3 {
                  font-size: 1.25rem;
                }
                
                .prose p, .prose li {
                  font-size: 1rem;
                }
                
                .prose pre {
                  padding: 1.25rem;
                  margin: 1.5rem 0;
                }
              }
            `}} />
            <ReactMarkdown>{post.content}</ReactMarkdown>
          </div>
        </div>
      </article>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-[#630ddb] to-[#db0d44]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
          <h2 className="text-3xl lg:text-5xl font-bold mb-6">
            هل أعجبك المقال؟
          </h2>
          <p className="text-xl mb-8 text-white/90">
            تواصل مع فريق{' '}
            <a 
              href="https://hoskadev.com/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="underline hover:text-white transition-colors"
            >
              Hoska Dev
            </a>
            {' '}لتطوير مشروعك القادم
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a
              href="https://hoskadev.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-8 py-4 bg-white text-[#630ddb] font-bold rounded-xl hover:shadow-2xl hover:scale-105 transition-all"
            >
              زيارة موقع Hoska Dev
              <ArrowLeft className="w-5 h-5" />
            </a>
            <Link
              to="/blog"
              className="inline-flex items-center gap-2 px-8 py-4 bg-white/10 backdrop-blur-sm text-white border-2 border-white/20 font-bold rounded-xl hover:bg-white/20 transition-all"
            >
              قراءة المزيد من المقالات
              <ArrowLeft className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Related Posts */}
      <section className="py-20 bg-gradient-to-br from-purple-50 to-pink-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">
            مقالات ذات صلة
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {blogPosts
              .filter(p => p.slug !== slug)
              .slice(0, 3)
              .map((relatedPost) => (
                <Link
                  key={relatedPost.slug}
                  to={`/blog/${relatedPost.slug}`}
                  className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all overflow-hidden border-2 border-gray-100 hover:border-[#630ddb]"
                >
                  <div className="aspect-video overflow-hidden">
                    <img 
                      src={relatedPost.image}
                      alt={relatedPost.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                  </div>
                  
                  <div className="p-6">
                    <h3 className="text-lg font-bold text-gray-900 mb-3 group-hover:text-[#630ddb] transition-colors line-clamp-2">
                      {relatedPost.title}
                    </h3>
                    
                    <p className="text-gray-600 text-sm mb-4 line-clamp-2 leading-relaxed">
                      {relatedPost.excerpt}
                    </p>
                    
                    <div className="flex items-center gap-2 text-[#630ddb] font-bold group-hover:gap-4 transition-all text-sm">
                      <span>اقرأ المزيد</span>
                      <ArrowLeft className="w-4 h-4" />
                    </div>
                  </div>
                </Link>
              ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-gray-400">
              © 2026 INDU FROID. جميع الحقوق محفوظة
            </p>
            <div className="text-sm text-gray-400">
              تطوير بواسطة{' '}
              <a 
                href="https://hoskadev.com/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-[#630ddb] hover:text-[#db0d44] font-bold transition-colors"
              >
                Hoska Dev
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}