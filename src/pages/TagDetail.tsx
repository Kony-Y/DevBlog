import { useState, useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useTheme } from '@/hooks/useTheme';
import { BookOpen, Heart, MessageCircle, Eye, ChevronRight, Share2, Bookmark, ArrowLeft } from 'lucide-react';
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
      avatar: 'https://space.coze.cn/api/coze_space/gen_image?image_size=square_hd&prompt=Developer%20avatar%20male%20asian%20smiling&sign=6d534246fe495c16c3f83978e49d1810'
    },
    coverImage: 'https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=Node.js%20server%20performance%20dashboard%20monitoring&sign=fe3b2a29630e32ae66288deebebd2986'
  },
  {
    id: 4,
    title: '现代CSS布局技巧与响应式设计',
    excerpt: '掌握Flexbox、Grid和CSS变量等现代布局技术，创建优雅且响应式的用户界面...',
    category: '前端开发',
    tags: ['CSS', '响应式设计', '前端'],
    date: '2025-11-25',
    readTime: '10分钟',
    views: 876,
    comments: 15,
    likes: 78,
    author: {
      name: '张开发',
      avatar: 'https://space.coze.cn/api/coze_space/gen_image?image_size=square_hd&prompt=Developer%20avatar%20male%20asian%20smiling&sign=6d534246fe495c16c3f83978e49d1810'
    },
    coverImage: 'https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=CSS%20code%20responsive%20design%20layout%20grid&sign=ee33e2f76dc2526fb88c83c1fcceca01'
  },
  {
    id: 5,
    title: 'React Hooks完全指南：从入门到精通',
    excerpt: '全面解析React Hooks的使用方法和最佳实践，包括自定义Hook的创建和优化...',
    category: 'React',
    tags: ['React', 'Hooks', '前端开发'],
    date: '2025-11-20',
    readTime: '14分钟',
    views: 1345,
    comments: 27,
    likes: 98,
    author: {
      name: '李技术',
      avatar: 'https://space.coze.cn/api/coze_space/gen_image?image_size=square_hd&prompt=Developer%20avatar%20female%20asian%20smiling&sign=d3e2b07a4901c19f6f2ce1000acfe976'
    },
    coverImage: 'https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=React%20Hooks%20code%20functional%20components&sign=c01d1f6a6291040ddbd8e636a871cabc'
  }
];

const TagDetail = () => {
  const { name } = useParams<{ name: string }>();
  const { theme, isDark } = useTheme();
  const [tag, setTag] = useState<any>(null);
  const [posts, setPosts] = useState<any[]>([]);
  
  useEffect(() => {
    // Find the tag by name (case insensitive)
    const foundTag = mockPopularTags.find(t => t.name.toLowerCase() === name.toLowerCase());
    setTag(foundTag);
    
    // Find posts with this tag
    const tagPosts = mockBlogPosts.filter(post => 
      post.tags.some((t: string) => t.toLowerCase() === name.toLowerCase())
    );
    setPosts(tagPosts);
  }, [name]);
  
  // Handle like post
  const handleLikePost = (postId: number) => {
    toast('已点赞文章');
    // In a real app, this would update the like count in the database
  };
  
  // Handle share post
  const handleSharePost = (postId: number) => {
    toast('分享链接已复制到剪贴板');
    // In a real app, this would copy the share link to clipboard
  };
  
  if (!tag) {
    return (
      <div className={`min-h-screen flex flex-col transition-colors duration-300 ${isDark ? 'bg-gray-900 text-gray-100' : 'bg-gray-50 text-gray-900'}`}>
        <header className={`sticky top-0 z-50 ${isDark ? 'bg-gray-800/90' : 'bg-white/90'} backdrop-blur-md shadow-sm`}>
          <div className="container mx-auto px-4 py-4 flex items-center">
            <Link to="/tags" className="flex items-center">
              <ArrowLeft className="h-5 w-5 mr-2" />
              <span>返回标签列表</span>
            </Link>
          </div>
        </header>
        <main className="flex-grow container mx-auto px-4 py-8 flex items-center justify-center">
          <div className="text-center">
            <h2 className="text-2xl font-bold mb-2">标签不存在</h2>
            <p className={`${isDark ? 'text-gray-400' : 'text-gray-600'} mb-4`}>
              您请求的标签不存在或已被删除
            </p>
            <Link to="/tags" className="px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors">
              返回标签列表
            </Link>
          </div>
        </main>
      </div>
    );
  }
  
  // Get a color based on tag id for visual variety
  const getTagColor = () => {
    const colors = ['blue', 'green', 'purple', 'pink', 'orange', 'red', 'indigo', 'teal'];
    return colors[tag.id % colors.length];
  };
  
  const tagColor = getTagColor();
  
  return (
    <div className={`min-h-screen flex flex-col transition-colors duration-300 ${isDark ? 'bg-gray-900 text-gray-100' : 'bg-gray-50 text-gray-900'}`}>
      {/* Header */}
      <header className={`sticky top-0 z-50 ${isDark ? 'bg-gray-800/90' : 'bg-white/90'} backdrop-blur-md shadow-sm`}>
        <div className="container mx-auto px-4 py-4 flex items-center">
          <Link to="/tags" className="flex items-center hover:text-blue-500 transition-colors">
            <ArrowLeft className="h-5 w-5 mr-2" />
            <span>返回标签列表</span>
          </Link>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-grow container mx-auto px-4 py-8">
        {/* Tag Header */}
        <section className="mb-12 text-center">
          <h2 className={`text-3xl md:text-4xl font-bold mb-4 inline-block px-6 py-2 rounded-full ${
            isDark 
              ? `bg-${tagColor}-900/30 text-${tagColor}-400` 
              : `bg-${tagColor}-100 text-${tagColor}-700`
          }`}>
            #{tag.name}
          </h2>
          <p className={`text-lg ${isDark ? 'text-gray-400' : 'text-gray-600'} mb-6`}>
            {tag.description}
          </p>
          <span className={`px-4 py-1 rounded-full ${isDark ? 'bg-gray-800' : 'bg-gray-100'} inline-block`}>
            {tag.count} 篇文章
          </span>
        </section>

        {/* Posts List */}
        {posts.length > 0 ? (
          <div className="space-y-6">
            {posts.map((post) => (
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
                      {post.tags.map((tag: string, index: number) => (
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
        ) : (
          <div className="text-center py-12">
            <div className={`inline-flex items-center justify-center w-20 h-20 rounded-full mb-4 ${isDark ? 'bg-gray-800' : 'bg-gray-100'}`}>
              <BookOpen className={`h-10 w-10 ${isDark ? 'text-gray-600' : 'text-gray-400'}`} />
            </div>
            <h3 className="text-xl font-bold mb-2">暂无文章</h3>
            <p className={`${isDark ? 'text-gray-400' : 'text-gray-600'} mb-4`}>
              该标签下暂无文章，敬请期待
            </p>
          </div>
        )}
        
        {/* Pagination */}
        {posts.length > 0 && (
          <div className="mt-10 flex justify-center">
            <div className={`flex items-center space-x-2 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
              <button className={`px-4 py-2 rounded-lg ${isDark ? 'bg-gray-800 hover:bg-gray-700' : 'bg-white hover:bg-gray-50'} border ${isDark ? 'border-gray-700' : 'border-gray-200'} disabled:opacity-50 disabled:cursor-not-allowed`} disabled>
                上一页
              </button>
              <span className={`px-4 py-2 rounded-lg ${isDark ? 'bg-gray-800' : 'bg-white'} border ${isDark ? 'border-blue-500' : 'border-blue-500'} text-blue-500 font-medium`}>
                1
              </span>
              <button className={`px-4 py-2 rounded-lg ${isDark ? 'bg-gray-800 hover:bg-gray-700' : 'bg-white hover:bg-gray-50'} border ${isDark ? 'border-gray-700' : 'border-gray-200'} disabled:opacity-50 disabled:cursor-not-allowed`} disabled>
                下一页
              </button>
            </div>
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

export default TagDetail;