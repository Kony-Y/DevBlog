import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useTheme } from '@/hooks/useTheme';
import { toast } from 'sonner';
import { 
  Moon, Sun, Menu, Search, Heart, MessageCircle, 
  Eye, ChevronRight, Github, Twitter, Linkedin, 
  Mail, BookOpen, Bookmark, Share2
} from 'lucide-react';

// Mock data for blog posts
const mockBlogPosts = [
  {
    id: 1,
    title: 'React 19新特性详解与实践指南',
    excerpt: '探索React 19带来的最新特性，包括自动批处理、Suspense改进以及全新的Hook...',
    category: '前端开发',
    tags: ['React', 'JavaScript', '前端'],
    date: '2025-12-05',
    readTime: '8分钟',
    views: 1245,
    comments: 23,
    likes: 89,
    author: {
      name: '张开发',
      avatar: 'https://space.coze.cn/api/coze_space/gen_image?image_size=square_hd&prompt=Developer%20avatar%20male%20asian%20smiling&sign=6d534246fe495c16c3f83978e49d1810'
    },
    coverImage: 'https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=React%20development%20coding%20modern%20laptop%20programming&sign=6ad78f97cf7a0043b1ae5c2882891f0f'
  },
  {
    id: 2,
    title: 'TypeScript高级类型技巧与最佳实践',
    excerpt: '深入理解TypeScript的高级类型系统，掌握条件类型、映射类型和模板字面量类型的使用...',
    category: 'TypeScript',
    tags: ['TypeScript', '类型系统', '编程技巧'],
    date: '2025-12-01',
    readTime: '12分钟',
    views: 987,
    comments: 18,
    likes: 65,
    author: {
      name: '李技术',
      avatar: 'https://space.coze.cn/api/coze_space/gen_image?image_size=square_hd&prompt=Developer%20avatar%20female%20asian%20smiling&sign=d3e2b07a4901c19f6f2ce1000acfe976'
    },
    coverImage: 'https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=TypeScript%20code%20editor%20dark%20theme%20programming&sign=df68c375bc9dcd78406db3cfff7d5b69'
  },
  {
    id: 3,
    title: 'Node.js性能优化实战：从理论到实践',
    excerpt: '详细介绍Node.js应用性能瓶颈分析方法和优化技巧，包括内存管理、异步编程优化...',
    category: '后端开发',
    tags: ['Node.js', '性能优化', '后端'],
    date: '2025-11-28',
    readTime: '15分钟',
    views: 1567,
    comments: 31,
    likes: 124,
    author: {
      name: '王架构',
      avatar: 'https://space.coze.cn/api/coze_space/gen_image?image_size=square_hd&prompt=Developer%20avatar%20male%20asian%20smiling&sign=6d534246fe495c16c3f83978e49d1810%20glasses'
    },
    coverImage: 'https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=Node.js%20server%20performance%20dashboard%20monitoring&sign=fe3b2a29630e32ae66288deebebd2986'
  }
];

// Mock data for categories
const mockCategories = [
  { id: 1, name: '前端开发', count: 24 },
  { id: 2, name: '后端开发', count: 18 },
  { id: 3, name: 'TypeScript', count: 12 },
  { id: 4, name: 'React', count: 15 },
  { id: 5, name: 'Node.js', count: 9 },
  { id: 6, name: '性能优化', count: 7 }
];

// Mock data for popular tags
const mockPopularTags = [
  { id: 1, name: 'JavaScript', count: 32 },
  { id: 2, name: 'React', count: 28 },
  { id: 3, name: 'TypeScript', count: 24 },
  { id: 4, name: 'Node.js', count: 20 },
  { id: 5, name: 'Web开发', count: 18 },
  { id: 6, name: '前端', count: 36 },
  { id: 7, name: '后端', count: 22 },
  { id: 8, name: '编程技巧', count: 16 }
];

export default function Home() {
  const { theme, toggleTheme, isDark } = useTheme();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const navigate = useNavigate();

  // Handle theme toggle
  const handleThemeToggle = () => {
    toggleTheme();
    toast(`已切换到${isDark ? '浅色' : '深色'}模式`);
  };

  // Handle search
  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      toast(`搜索: ${searchTerm}`);
      // In a real app, this would navigate to search results
      // navigate(`/search?q=${encodeURIComponent(searchTerm)}`);
    }
  };

  // Handle like post
  const handleLikePost = (id: number) => {
    toast('已点赞文章');
    // In a real app, this would update the like count in the database
  };

  // Handle share post
  const handleSharePost = (id: number) => {
    toast('分享链接已复制到剪贴板');
    // In a real app, this would copy the share link to clipboard
  };

  return (
    <div className={`min-h-screen flex flex-col transition-colors duration-300 ${isDark ? 'bg-gray-900 text-gray-100' : 'bg-gray-50 text-gray-900'}`}>
      {/* Header */}
      <header className={`sticky top-0 z-50 ${isDark ? 'bg-gray-800/90' : 'bg-white/90'} backdrop-blur-md shadow-sm`}>
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <BookOpen className="h-6 w-6 text-blue-500" />
            <h1 className="text-xl font-bold">DevBlog</h1>
          </div>
          
          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-6">
            <Link to="/" className="font-medium text-blue-500">首页</Link>
            <Link to="/categories" className="hover:text-blue-500 transition-colors">分类</Link>
            <Link to="/tags" className="hover:text-blue-500 transition-colors">标签</Link>
            <Link to="/about" className="hover:text-blue-500 transition-colors">关于</Link>
            <Link to="/contact" className="hover:text-blue-500 transition-colors">联系</Link>
          </nav>
          
          <div className="flex items-center gap-3">
            {/* Search Button */}
            <button className={`p-2 rounded-full ${isDark ? 'hover:bg-gray-700' : 'hover:bg-gray-100'}`}>
              <Search className="h-5 w-5" />
            </button>
            
            {/* Theme Toggle */}
            <button 
              onClick={handleThemeToggle}
              className={`p-2 rounded-full ${isDark ? 'hover:bg-gray-700' : 'hover:bg-gray-100'}`}
              aria-label={isDark ? '切换到浅色模式' : '切换到深色模式'}
            >
              {isDark ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
            </button>
            
            {/* Mobile Menu Button */}
            <button 
              className="md:hidden p-2 rounded-full"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label="打开菜单"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
        
        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className={`md:hidden px-4 py-3 ${isDark ? 'bg-gray-800' : 'bg-white'} border-t ${isDark ? 'border-gray-700' : 'border-gray-200'}`}>
            <nav className="flex flex-col space-y-3">
              <Link to="/" className="py-2 font-medium text-blue-500">首页</Link>
              <Link to="/categories" className="py-2 hover:text-blue-500 transition-colors">分类</Link>
              <Link to="/tags" className="py-2 hover:text-blue-500 transition-colors">标签</Link>
              <Link to="/about" className="py-2 hover:text-blue-500 transition-colors">关于</Link>
              <Link to="/contact" className="py-2 hover:text-blue-500 transition-colors">联系</Link>
              
              {/* Mobile Search Form */}
              <form onSubmit={handleSearch} className="relative mt-2">
                <input
                  type="text"
                  placeholder="搜索文章..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className={`w-full pl-10 pr-4 py-2 rounded-lg ${isDark ? 'bg-gray-700 text-white placeholder:text-gray-400' : 'bg-gray-100 placeholder:text-gray-500'} focus:outline-none focus:ring-2 focus:ring-blue-500`}
                />
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              </form>
            </nav>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-grow container mx-auto px-4 py-8">
        {/* Hero Section */}
        <section className="mb-12">
          <div className="max-w-3xl mx-auto text-center mb-8">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">探索开发者的技术世界</h2>
            <p className={`text-lg ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
              分享前端开发、后端技术、性能优化等方面的知识和经验
            </p>
            
            {/* Desktop Search Form */}
            <form 
              onSubmit={handleSearch} 
              className="mt-8 hidden md:flex max-w-xl mx-auto relative"
            >
              <input
                type="text"
                placeholder="搜索文章、教程或话题..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className={`w-full pl-10 pr-4 py-3 rounded-lg ${isDark ? 'bg-gray-800 text-white placeholder:text-gray-400' : 'bg-white shadow-sm'} border ${isDark ? 'border-gray-700' : 'border-gray-200'} focus:outline-none focus:ring-2 focus:ring-blue-500`}
              />
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <button 
                type="submit"
                className="ml-2 px-6 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors font-medium"
              >
                搜索
              </button>
            </form>
          </div>
        </section>

        {/* Main Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Blog Posts Column */}
          <div className="lg:col-span-8">
            <h3 className="text-2xl font-bold mb-6 flex items-center">
              <span>最新文章</span>
              <span className={`ml-2 px-3 py-1 text-sm rounded-full ${isDark ? 'bg-gray-800' : 'bg-gray-100'}`}>
                {mockBlogPosts.length} 篇
              </span>
            </h3>
            
            {/* Blog Posts List */}
            <div className="space-y-8">
              {mockBlogPosts.map((post) => (
                <article 
                  key={post.id} 
                  className={`rounded-xl overflow-hidden ${isDark ? 'bg-gray-800' : 'bg-white'} shadow-sm hover:shadow-md transition-shadow`}
                >
                  <div className="md:flex">
                    {/* Post Image */}
                    <div className="md:w-1/3 h-48 md:h-auto relative">
                      <img 
                        src={post.coverImage} 
                        alt={post.title}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute top-3 left-3">
                        <span className="px-3 py-1 text-xs font-medium rounded-full bg-blue-500 text-white">
                          {post.category}
                        </span>
                      </div>
                    </div>
                    
                    {/* Post Content */}
                    <div className="p-6 md:w-2/3">
                      {/* Author Info */}
                      <div className="flex items-center mb-3">
                        <img 
                          src={post.author.avatar} 
                          alt={post.author.name}
                          className="w-8 h-8 rounded-full mr-2"
                        />
                        <span className="text-sm">{post.author.name}</span>
                        <span className="mx-2 text-gray-400">•</span>
                        <span className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
                          {post.date} · {post.readTime}
                        </span>
                      </div>
                      
                      {/* Post Title */}
                      <h3 className="text-xl font-bold mb-2 hover:text-blue-500 transition-colors">
                        <Link to={`/posts/${post.id}`}>{post.title}</Link>
                      </h3>
                      
                      {/* Post Excerpt */}
                      <p className={`mb-4 line-clamp-2 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                        {post.excerpt}
                      </p>
                      
                      {/* Post Tags */}
                      <div className="flex flex-wrap gap-2 mb-4">
                        {post.tags.map((tag, index) => (
                          <Link 
                            key={index} 
                            to={`/tags/${tag}`}
                            className={`text-xs px-2 py-1 rounded-full ${isDark ? 'bg-gray-700 hover:bg-gray-600' : 'bg-gray-100 hover:bg-gray-200'} transition-colors`}
                          >
                            {tag}
                          </Link>
                        ))}
                      </div>
                      
                      {/* Post Stats */}
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-4">
                          <button className="flex items-center text-sm hover:text-blue-500 transition-colors">
                            <Eye className="h-4 w-4 mr-1" />
                            <span>{post.views}</span>
                          </button>
                          <button className="flex items-center text-sm hover:text-blue-500 transition-colors">
                            <MessageCircle className="h-4 w-4 mr-1" />
                            <span>{post.comments}</span>
                          </button>
                        </div>
                        
                        <div className="flex items-center space-x-2">
                          <button 
                            onClick={() => handleLikePost(post.id)}
                            className={`p-2 rounded-full ${isDark ? 'hover:bg-gray-700' : 'hover:bg-gray-100'} transition-colors`}
                            aria-label="点赞"
                          >
                            <Heart className="h-4 w-4" />
                          </button>
                          <button 
                            onClick={() => handleSharePost(post.id)}
                            className={`p-2 rounded-full ${isDark ? 'hover:bg-gray-700' : 'hover:bg-gray-100'} transition-colors`}
                            aria-label="分享"
                          >
                            <Share2 className="h-4 w-4" />
                          </button>
                          <button 
                            className={`p-2 rounded-full ${isDark ? 'hover:bg-gray-700' : 'hover:bg-gray-100'} transition-colors`}
                            aria-label="收藏"
                          >
                            <Bookmark className="h-4 w-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
            
            {/* Load More Button */}
            <div className="mt-10 text-center">
              <button className={`px-6 py-3 rounded-lg border ${isDark ? 'border-gray-700 hover:bg-gray-800' : 'border-gray-200 hover:bg-gray-50'} transition-colors font-medium`}>
                加载更多文章
                <ChevronRight className="inline ml-1 h-4 w-4" />
              </button>
            </div>
          </div>
          
          {/* Sidebar */}
          <div className="lg:col-span-4">
            {/* About Widget */}
            <div className={`p-6 rounded-xl mb-8 ${isDark ? 'bg-gray-800' : 'bg-white'} shadow-sm`}>
              <div className="flex flex-col items-center text-center">
                <img 
                  src="https://space.coze.cn/api/coze_space/gen_image?image_size=square_hd&prompt=Developer%20avatar%20asian%20smiling%20confident&sign=7594b38fee9e5bc0bd88b03d0e7c83df" 
                  alt="博主头像"
                  className="w-24 h-24 rounded-full mb-4 object-cover border-4 border-blue-500"
                />
                <h3 className="text-xl font-bold mb-2">开发者博客</h3>
                <p className={`mb-4 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                  热衷于分享前端开发、后端技术和性能优化等方面的知识与经验
                </p>
                <div className="flex space-x-3">
                  <a href="#" className={`p-2 rounded-full ${isDark ? 'bg-gray-700 hover:bg-gray-600' : 'bg-gray-100 hover:bg-gray-200'} transition-colors`} aria-label="GitHub">
                    <Github className="h-5 w-5" />
                  </a>
                  <a href="#" className={`p-2 rounded-full ${isDark ? 'bg-gray-700 hover:bg-gray-600' : 'bg-gray-100 hover:bg-gray-200'} transition-colors`} aria-label="Twitter">
                    <Twitter className="h-5 w-5" />
                  </a>
                  <a href="#" className={`p-2 rounded-full ${isDark ? 'bg-gray-700 hover:bg-gray-600' : 'bg-gray-100 hover:bg-gray-200'} transition-colors`} aria-label="LinkedIn">
                    <Linkedin className="h-5 w-5" />
                  </a>
                  <a href="#" className={`p-2 rounded-full ${isDark ? 'bg-gray-700 hover:bg-gray-600' : 'bg-gray-100 hover:bg-gray-200'} transition-colors`} aria-label="Email">
                    <Mail className="h-5 w-5" />
                  </a>
                </div>
              </div>
            </div>
            
            {/* Categories Widget */}
            <div className={`p-6 rounded-xl mb-8 ${isDark ? 'bg-gray-800' : 'bg-white'} shadow-sm`}>
              <h3 className="text-lg font-bold mb-4">文章分类</h3>
              <ul className="space-y-2">
                {mockCategories.map((category) => (
                  <li key={category.id}>
                    <Link 
                      to={`/categories/${category.id}`}
                      className="flex justify-between items-center py-2 hover:text-blue-500 transition-colors"
                    >
                      <span>{category.name}</span>
                      <span className={`px-2 py-1 text-xs rounded-full ${isDark ? 'bg-gray-700' : 'bg-gray-100'}`}>
                        {category.count}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            
            {/* Tags Widget */}
            <div className={`p-6 rounded-xl mb-8 ${isDark ? 'bg-gray-800' : 'bg-white'} shadow-sm`}>
              <h3 className="text-lg font-bold mb-4">热门标签</h3>
              <div className="flex flex-wrap gap-2">
                {mockPopularTags.map((tag) => (
                  <Link 
                    key={tag.id} 
                    to={`/tags/${tag.name}`}
                    className={`px-3 py-1 text-sm rounded-full ${isDark ? 'bg-gray-700 hover:bg-gray-600' : 'bg-gray-100 hover:bg-gray-200'} transition-colors`}
                  >
                    {tag.name} ({tag.count})
                  </Link>
                ))}
              </div>
            </div>
            
            {/* Newsletter Widget */}
            <div className={`p-6 rounded-xl mb-8 ${isDark ? 'bg-gray-800' : 'bg-white'} shadow-sm`}>
              <h3 className="text-lg font-bold mb-2">订阅更新</h3>
              <p className={`mb-4 ${isDark ? 'text-gray-400' : 'text-gray-600'} text-sm`}>
                获取最新文章和技术资讯，直接发送到您的邮箱
              </p>
              <form className="space-y-3">
                <input
                  type="email"
                  placeholder="您的邮箱地址"
                  className={`w-full px-4 py-2 rounded-lg ${isDark ? 'bg-gray-700 text-white placeholder:text-gray-400' : 'bg-gray-100 placeholder:text-gray-500'} focus:outline-none focus:ring-2 focus:ring-blue-500`}
                  required
                />
                <button 
                  type="submit"
                  className="w-full px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors font-medium"
                >
                  订阅
                </button>
              </form>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className={`${isDark ? 'bg-gray-800 text-gray-300' : 'bg-gray-100 text-gray-600'} py-12`}>
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <BookOpen className="h-6 w-6 text-blue-500" />
                <h2 className="text-xl font-bold">DevBlog</h2>
              </div>
              <p className="mb-4 text-sm">
                分享前端开发、后端技术和性能优化等方面的知识与经验，帮助开发者成长。
              </p>
              <div className="flex space-x-3">
                <a href="#" className={`p-2 rounded-full ${isDark ? 'bg-gray-700 hover:bg-gray-600' : 'bg-white hover:bg-gray-200'} transition-colors`} aria-label="GitHub">
                  <Github className="h-4 w-4" />
                </a>
                <a href="#" className={`p-2 rounded-full ${isDark ? 'bg-gray-700 hover:bg-gray-600' : 'bg-white hover:bg-gray-200'} transition-colors`} aria-label="Twitter">
                  <Twitter className="h-4 w-4" />
                </a>
                <a href="#" className={`p-2 rounded-full ${isDark ? 'bg-gray-700 hover:bg-gray-600' : 'bg-white hover:bg-gray-200'} transition-colors`} aria-label="LinkedIn">
                  <Linkedin className="h-4 w-4" />
                </a>
              </div>
            </div>
            
            <div>
              <h3 className="text-lg font-bold mb-4">快速链接</h3>
              <ul className="space-y-2 text-sm">
                <li><Link to="/" className="hover:text-blue-500 transition-colors">首页</Link></li>
                <li><Link to="/categories" className="hover:text-blue-500 transition-colors">分类</Link></li>
                <li><Link to="/tags" className="hover:text-blue-500 transition-colors">标签</Link></li>
                <li><Link to="/about" className="hover:text-blue-500 transition-colors">关于</Link></li>
                <li><Link to="/contact" className="hover:text-blue-500 transition-colors">联系</Link></li>
                <li><Link to="/privacy" className="hover:text-blue-500 transition-colors">隐私政策</Link></li>
              </ul>
            </div>
            
            <div>
              <h3 className="text-lg font-bold mb-4">联系我们</h3>
              <ul className="space-y-2 text-sm">
                <li className="flex items-start">
                  <Mail className="h-4 w-4 mr-2 mt-1" />
                  <span>contact@devblog.com</span>
                </li>
              </ul>
              <div className="mt-4">
                <form className="flex">
                  <input
                    type="email"
                    placeholder="您的邮箱"
                    className={`flex-grow px-3 py-2 rounded-l-lg text-sm ${isDark ? 'bg-gray-700 text-white placeholder:text-gray-400' : 'bg-white placeholder:text-gray-500'} focus:outline-none`}
                  />
                  <button 
                    type="submit"
                    className="px-3 py-2 bg-blue-500 text-white rounded-r-lg hover:bg-blue-600 transition-colors text-sm"
                  >
                    订阅
                  </button>
                </form>
              </div>
            </div>
          </div>
          
          <div className="border-t mt-8 pt-8 text-center text-sm">
            <p>&copy; {new Date().getFullYear()} DevBlog. 保留所有权利。</p>
          </div>
        </div>
      </footer>
    </div>
  );
}