import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useTheme } from '@/hooks/useTheme';
import { BookOpen, ChevronRight, Search } from 'lucide-react';
import { toast } from 'sonner';

// Mock data for categories
const mockCategories = [
  { 
    id: 1, 
    name: '前端开发', 
    count: 24,
    description: '探索最新的前端技术、框架和工具，包括React、Vue、Angular等',
    coverImage: 'https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=Frontend%20development%20coding%20React%20Vue%20JavaScript&sign=192488ada91c681f719e2402128b2280'
  },
  { 
    id: 2, 
    name: '后端开发', 
    count: 18,
    description: '深入学习后端技术、服务器架构和API设计，包括Node.js、Python、Java等',
    coverImage: 'https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=Backend%20development%20server%20code%20API&sign=b397993561212827ae22a6db19f3b363'
  },
  { 
    id: 3, 
    name: 'TypeScript', 
    count: 12,
    description: '掌握TypeScript的类型系统、高级特性和最佳实践',
    coverImage: 'https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=TypeScript%20code%20editor%20dark%20theme%20interface&sign=117901c2cfc8fe8d7fc20004a98ba2c4'
  },
  { 
    id: 4, 
    name: 'React', 
    count: 15,
    description: '深入理解React框架的核心概念、生命周期和最新特性',
    coverImage: 'https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=React%20logo%20code%20development%20interface&sign=90ab96113ccf02111a7c29d6918e78f1'
  },
  { 
    id: 5, 
    name: 'Node.js', 
    count: 9,
    description: '学习Node.js的事件驱动、非阻塞I/O模型和服务端应用开发',
    coverImage: 'https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=Node.js%20server%20terminal%20code%20command%20line&sign=93ec967c175299ee0c63a43ed6630935'
  },
  { 
    id: 6, 
    name: '性能优化', 
    count: 7,
    description: '探索前端和后端性能优化的技术和方法，提升应用速度和用户体验',
    coverImage: 'https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=Performance%20optimization%20dashboard%20charts%20speed&sign=b88c019f6ced960ace0858f46c785b23'
  }
];

const Categories = () => {
  const { theme, isDark } = useTheme();
  const [searchTerm, setSearchTerm] = useState('');
  
  // Filter categories based on search term
  const filteredCategories = mockCategories.filter(category => 
    category.name.toLowerCase().includes(searchTerm.toLowerCase())
  );
  
  // Handle search
  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      toast(`搜索分类: ${searchTerm}`);
    }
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
            <Link to="/" className="hover:text-blue-500 transition-colors">首页</Link>
            <Link to="/categories" className="font-medium text-blue-500">分类</Link>
            <Link to="/tags" className="hover:text-blue-500 transition-colors">标签</Link>
            <Link to="/about" className="hover:text-blue-500 transition-colors">关于</Link>
            <Link to="/contact" className="hover:text-blue-500 transition-colors">联系</Link>
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-grow container mx-auto px-4 py-8">
        {/* Page Title */}
        <section className="mb-12">
          <div className="max-w-3xl mx-auto text-center mb-8">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">文章分类</h2>
            <p className={`text-lg ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
              浏览我们的文章分类，探索您感兴趣的技术领域
            </p>
            
            {/* Search Form */}
            <form 
              onSubmit={handleSearch} 
              className="mt-8 max-w-xl mx-auto relative"
            >
              <input
                type="text"
                placeholder="搜索分类..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className={`w-full pl-10 pr-4 py-3 rounded-lg ${isDark ? 'bg-gray-800 text-white placeholder:text-gray-400' : 'bg-white shadow-sm'} border ${isDark ? 'border-gray-700' : 'border-gray-200'} focus:outline-none focus:ring-2 focus:ring-blue-500`}
              />
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <button 
                type="submit"
                className="absolute right-2 top-1/2 transform -translate-y-1/2 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors font-medium text-sm"
              >
                搜索
              </button>
            </form>
          </div>
        </section>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCategories.map((category) => (
            <Link
              key={category.id}
              to={`/categories/${category.id}`}
              className={`rounded-xl overflow-hidden group ${isDark ? 'bg-gray-800' : 'bg-white'} shadow-sm hover:shadow-md transition-all duration-300`}
            >
              <div className="h-48 relative overflow-hidden">
                <img
                  src={category.coverImage}
                  alt={category.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
                <div className="absolute bottom-0 left-0 p-4">
                  <span className="px-3 py-1 text-xs font-medium rounded-full bg-blue-500 text-white">
                    {category.count} 篇文章
                  </span>
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold mb-2 group-hover:text-blue-500 transition-colors">
                  {category.name}
                </h3>
                <p className={`${isDark ? 'text-gray-400' : 'text-gray-600'} mb-4`}>
                  {category.description}
                </p>
                <div className="flex items-center text-blue-500 font-medium">
                  <span>查看文章</span>
                  <ChevronRight className="ml-1 h-4 w-4 transition-transform group-hover:translate-x-1" />
                </div>
              </div>
            </Link>
          ))}
        </div>
        
        {/* Empty State */}
        {filteredCategories.length === 0 && (
          <div className="mt-16 text-center">
            <div className={`inline-flex items-center justify-center w-20 h-20 rounded-full mb-4 ${isDark ? 'bg-gray-800' : 'bg-gray-100'}`}>
              <Search className={`h-10 w-10 ${isDark ? 'text-gray-600' : 'text-gray-400'}`} />
            </div>
            <h3 className="text-xl font-bold mb-2">未找到分类</h3>
            <p className={`${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
              没有找到与"{searchTerm}"相关的分类，请尝试其他关键词
            </p>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className={`${isDark ? 'bg-gray-800 text-gray-300' : 'bg-gray-100 text-gray-600'} py-12 mt-12`}>
        <div className="container mx-auto px-4">
          <div className="text-center text-sm">
            <p>&copy; {new Date().getFullYear()} DevBlog. 保留所有权利。</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Categories;