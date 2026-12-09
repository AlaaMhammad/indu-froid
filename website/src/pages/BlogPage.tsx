import { Link } from 'react-router';
import { ArrowLeft, ArrowRight, Building2, Calendar, Clock, User } from 'lucide-react';
import { blogPosts } from '../data/blogPosts';

export function BlogPage() {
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
            
            <Link 
              to="/app"
              className="px-6 py-2.5 bg-gradient-to-r from-[#630ddb] to-[#db0d44] text-white font-bold rounded-xl hover:shadow-lg hover:scale-105 transition-all"
            >
              دخول التطبيق
            </Link>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="bg-gradient-to-br from-purple-50 via-white to-pink-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl lg:text-6xl font-bold text-gray-900 mb-6">
            مدونة INDU FROID
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            مقالات تقنية عن تطوير التطبيقات والويب بالتعاون مع{' '}
            <a 
              href="https://hoskadev.com/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-[#630ddb] hover:text-[#db0d44] font-bold transition-colors"
            >
              Hoska Dev
            </a>
          </p>
        </div>
      </section>

      {/* Blog Posts */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogPosts.map((post) => (
              <Link
                key={post.slug}
                to={`/blog/${post.slug}`}
                className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all overflow-hidden border-2 border-gray-100 hover:border-[#630ddb]"
              >
                <div className="aspect-video overflow-hidden">
                  <img 
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                </div>
                
                <div className="p-8">
                  <div className="flex items-center gap-2 mb-4">
                    <span className="px-3 py-1 bg-gradient-to-r from-[#630ddb]/10 to-[#db0d44]/10 text-[#630ddb] text-xs font-bold rounded-full">
                      {post.category}
                    </span>
                  </div>
                  
                  <h2 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-[#630ddb] transition-colors line-clamp-2">
                    {post.title}
                  </h2>
                  
                  <p className="text-gray-600 mb-6 line-clamp-3 leading-relaxed">
                    {post.excerpt}
                  </p>
                  
                  <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                    <div className="flex items-center gap-2">
                      <User className="w-4 h-4" />
                      <span>{post.author}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="w-4 h-4" />
                      <span>{post.readTime}</span>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-2 text-sm text-gray-500">
                    <Calendar className="w-4 h-4" />
                    <span>{new Date(post.date).toLocaleDateString('ar-SA')}</span>
                  </div>
                  
                  <div className="mt-6 flex items-center gap-2 text-[#630ddb] font-bold group-hover:gap-4 transition-all">
                    <span>اقرأ المزيد</span>
                    <ArrowLeft className="w-5 h-5" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-purple-50 to-pink-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-5xl font-bold text-gray-900 mb-6">
            هل تريد تطوير مشروعك؟
          </h2>
          <p className="text-xl text-gray-600 mb-8">
            تواصل مع فريق{' '}
            <a 
              href="https://hoskadev.com/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-[#630ddb] hover:text-[#db0d44] font-bold transition-colors"
            >
              Hoska Dev
            </a>
            {' '}لبناء تطبيقك القادم
          </p>
          <a
            href="https://hoskadev.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-[#630ddb] to-[#db0d44] text-white font-bold rounded-xl hover:shadow-2xl hover:scale-105 transition-all"
          >
            زيارة موقع Hoska Dev
            <ArrowLeft className="w-5 h-5" />
          </a>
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