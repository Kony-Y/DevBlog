import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useTheme } from '@/hooks/useTheme';
import { BookOpen, Search, ChevronRight } from 'lucide-react';
import { toast } from 'sonner';

// Mock data for popular tags
const mockPopularTags = [
  { id: 1, name: 'JavaScript', count: 32, description: 'JavaScript编程语言的相关文章，包括基础语法、高级特性和最佳实践' },
  { id: 2, name: 'React', count: 28, description: 'React框架的使用指南、组件开发和性能优化技巧' },
  { id: 3, name: 'TypeScript', count: 24, description: 'TypeScript类型系统、高级类型和开发实践的深度解析' },
  { id: 4, name: 'Node.js', count: 20, description: 'Node.js服务端开发、异步编程和性能优化的技术文章' },
  { id: 5, name: 'Web开发', count: 18, description: 'Web前端和后端开发的综合技术文章和行业动态' },
  { id: 6, name: '前端', count: 36, description: '前端开发技术、框架、工具和用户界面设计的文章' },
  { id: 7, name: '后端', count: 22, description: '后端开发技术、数据库设计、API开发和服务器管理的文章' },
  { id: 8, name: '编程技巧', count: 16, description: '各种编程语言和开发场景中的实用技巧和经验分享' },
  { id: 9, name: '性能优化', count: 14, description: '前端和后端应用性能优化的方法、工具和最佳实践' },
  { id: 10, name: 'CSS', count: 26, description: 'CSS样式设计、布局技术和动画效果的实现方法' },
  { id: 11, name: 'HTML', count: 12, description: 'HTML语义化、表单处理和无障碍设计的最佳实践' },
  { id: 12, name: '算法', count: 10, description: '算法设计、数据结构和编程面试相关的技术文章' }
];

const Tags = () => {
  const { theme, isDark } = useTheme();
  const [searchTerm, setSearchTerm] = useState('');
  
  // Filter tags based on search term
  const filteredTags = mockPopularTags.filter(tag => 
    tag.name.toLowerCase().includes(searchTerm.toLowerCase())
  );
  
  // Handle search
  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      toast(`搜索标签: ${searchTerm}`);
    }
  };
  
  // Get a color based on tag count for visual variety
  const getTagColor = (count: number) => {
    const colors = ['blue', 'green', 'purple', 'pink', 'orange', 'red', 'indigo', 'teal'];
    return colors[count % colors.length];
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
            <Link to="/categories" className="hover:text-blue-500 transition-colors">分类</Link>
            <Link to="/tags" className="font-medium text-blue-500">标签</Link>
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
            <h2 className="text-3xl md:text-4xl font-bold mb-4">文章标签</h2>
            <p className={`text-lg ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
              通过标签浏览我们的文章，发现相关的技术主题
            </p>
            
            {/* Search Form */}
            <form 
              onSubmit={handleSearch} 
              className="mt-8 max-w-xl mx-auto relative"
            >
              <input
                type="text"
                placeholder="搜索标签..."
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

        {/* Tags Cloud */}
        <section className="mb-12">
          <h3 className="text-xl font-bold mb-6">标签云</h3>
          <div className="flex flex-wrap gap-3">
            {filteredTags.map((tag) => {
              const color = getTagColor(tag.id);
              const size = Math.min(1 + (tag.count / 40), 1.5); // Scale between 1 and 1.5 based on count
              
              return (
                <Link
                  key={tag.id}
                  to={`/tags/${tag.name}`}
                  className={`px-4 py-2 rounded-full font-medium transition-all duration-300 transform hover:scale-105 ${
                    isDark 
                      ? `bg-${color}-900/30 hover:bg-${color}-800/40 text-${color}-400` 
                      : `bg-${color}-100 hover:bg-${color}-200 text-${color}-700`
                  }`}
                  style={{ fontSize: `${size}rem` }}
                >
                  {tag.name}
                </Link>
              );
            })}
          </div>
        </section>

        {/* Tags List */}
        <section>
          <h3 className="text-xl font-bold mb-6">标签列表</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredTags.map((tag) => {
              const color = getTagColor(tag.id);
              
              return (
                <Link
                  key={tag.id}
                  to={`/tags/${tag.name}`}
                  className={`flex items-center justify-between p-4 rounded-xl ${
                    isDark 
                      ? `bg-gray-800 hover:bg-gray-750 border-l-4 border-${color}-500` 
                      : `bg-white hover:bg-gray-50 border-l-4 border-${color}-500 shadow-sm`
                  } transition-all duration-300`}
                >
                  <div>
                    <h4 className="font-bold text-lg mb-1">{tag.name}</h4>
                    <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                      {tag.description}
                    </p>
                  </div>
                  <div className="flex items-center">
                    <span className={`mr-3 px-2 py-1 text-xs rounded-full ${
                      isDark 
                        ? `bg-gray-700 text-${color}-400` 
                        : `bg-gray-100 text-${color}-700`
                    }`}>
                      {tag.count} 篇
                    </span>
                    <ChevronRight className={`h-5 w-5 ${
                      isDark ? 'text-gray-400' : 'text-gray-500'
                    }`} />
                  </div>
                </Link>
              );
            })}
          </div>
        </section>
        
        {/* Empty State */}
        {filteredTags.length === 0 && (
          <div className="mt-16 text-center">
            <div className={`inline-flex items-center justify-center w-20 h-20 rounded-full mb-4 ${isDark ? 'bg-gray-800' : 'bg-gray-100'}`}>
              <Search className={`h-10 w-10 ${isDark ? 'text-gray-600' : 'text-gray-400'}`} />
            </div>
            <h3 className="text-xl font-bold mb-2">未找到标签</h3>
            <p className={`${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
              没有找到与"{searchTerm}"相关的标签，请尝试其他关键词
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

export default Tags;