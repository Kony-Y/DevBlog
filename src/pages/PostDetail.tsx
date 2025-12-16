import { useState, useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useTheme } from '@/hooks/useTheme';
import { BookOpen, Heart, MessageCircle, Eye, Share2, Bookmark, ArrowLeft, ChevronLeft, ChevronRight, Github, Twitter, Linkedin, Mail } from 'lucide-react';
import { toast } from 'sonner';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

// Mock data for blog posts
const mockBlogPosts = [
  {
    id: 1,
    title: 'React 19新特性详解与实践指南',
    content: `
      <h3>React 19的新变化</h3>
      <p>React 19带来了许多令人兴奋的新特性和改进，让我们的开发体验更加流畅。以下是React 19中最值得关注的新功能：</p>
      
      <h4>1. 自动批处理优化</h4>
      <p>React 19进一步优化了自动批处理机制，现在即使在事件处理函数外部，也能自动批处理状态更新，减少不必要的重新渲染。</p>
      
      <pre><code>// React 18及之前
fetch('/api/data').then(() => {
  setCount(c => c + 1); // 触发重新渲染
  setFlag(f => !f); // 再次触发重新渲染
});

// React 19
fetch('/api/data').then(() => {
  setCount(c => c + 1); // 不会立即重新渲染
  setFlag(f => !f); // 合并更新，只触发一次重新渲染
});</code></pre>
      
      <h4>2. Suspense的增强功能</h4>
      <p>React 19扩展了Suspense的能力，现在它不仅可以用于数据加载，还可以用于处理组件的懒加载和资源预加载。</p>
      
      <h4>3. 全新的Hook API</h4>
      <p>React 19引入了几个新的Hook，使状态管理和副作用处理更加直观：</p>
      <ul>
        <li><code>useActionState</code> - 用于处理表单提交和状态更新</li>
        <li><code>useFormState</code> - 专门用于表单状态管理</li>
        <li><code>useOptimistic</code> - 用于实现乐观更新</li>
      </ul>
      
      <h4>4. 服务器组件集成</h4>
      <p>React 19正式支持服务器组件（Server Components），让我们能够在服务器端渲染组件，减少客户端的JavaScript体积，提高初始加载性能。</p>
      
      <h4>5. 过渡API改进</h4>
      <p>React 19扩展了过渡API，现在我们可以更精细地控制UI的过渡效果，特别是在状态更新和组件切换时。</p>
      
      <h3>性能优化技巧</h3>
      <p>除了利用React 19的新特性，以下是一些实用的性能优化技巧：</p>
      
      <h4>1. 组件代码拆分</h4>
      <p>使用动态导入（dynamic import）和React.lazy()来按需加载组件，减少初始加载时间。</p>
      
      <h4>2. 合理使用Memo和useMemo</h4>
      <p>对于计算密集型的组件或函数，使用React.memo和useMemo来避免不必要的重新计算。</p>
      
      <h4>3. 虚拟列表</h4>
      <p>对于长列表，使用虚拟列表技术（如react-window或react-virtualized）只渲染视口内的元素。</p>
      
      <h3>实践指南</h3>
      <p>在实际项目中采用React 19时，建议遵循以下迁移和使用指南：</p>
      
      <ol>
        <li>先在非核心业务模块试用React 19</li>
        <li>逐步迁移现有的React 18代码</li>
        <li>充分利用自动批处理和Suspense的优势</li>
        <li>考虑在新项目中采用服务器组件架构</li>
        <li>关注React团队发布的官方迁移指南</li>
      </ol><p>React 19代表了前端开发的新趋势，通过采用这些新技术，我们可以构建更快、更响应迅速的Web应用程序。</p>
    `,
    category: '前端开发',
    tags: ['React', 'JavaScript', '前端'],
    date: '2025-12-05',
    readTime: '8分钟',
    views: 1245,
    comments: 23,
    likes: 89,
    author: {
      name: '张开发',
      avatar: 'https://space.coze.cn/api/coze_space/gen_image?image_size=square_hd&prompt=Developer%20avatar%20male%20asian%20smiling&sign=6d534246fe495c16c3f83978e49d1810',
      bio: '资深前端工程师，React专家，热衷于分享前端技术和最佳实践。',
      social: {
        github: 'https://github.com',
        twitter: 'https://twitter.com',
        linkedin: 'https://linkedin.com'
      }
    },
    coverImage: 'https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=React%20development%20coding%20modern%20laptop%20programming&sign=6ad78f97cf7a0043b1ae5c2882891f0f'
  },
  {
    id: 2,
    title: 'TypeScript高级类型技巧与最佳实践',
    content: `
      <h3>TypeScript高级类型系统</h3>
      <p>TypeScript的类型系统非常强大，掌握这些高级类型技巧可以帮助你编写更加安全和可维护的代码。</p>
      
      <h4>1. 条件类型</h4>
      <p>条件类型允许我们基于一个条件表达式来选择类型：</p>
      
      <pre><code>type IsString<T> = T extends string ? true : false;

type A = IsString<string>; // true
type B = IsString<number>; // false</code></pre>
      
      <h4>2. 映射类型</h4>
      <p>映射类型让我们可以从一个类型创建另一个类型：</p>
      
      <pre><code>type Readonly<T> = {
  readonly [P in keyof T]: T[P];
};

interface Person {
  name: string;
  age: number;
}

type ReadonlyPerson = Readonly<Person>;</code></pre>
    `,
    category: 'TypeScript',
    tags: ['TypeScript', '类型系统', '编程技巧'],
    date: '2025-12-01',
    readTime: '12分钟',
    views: 987,
    comments: 18,
    likes: 65,
    author: {
      name: '李技术',
      avatar: 'https://space.coze.cn/api/coze_space/gen_image?image_size=square_hd&prompt=Developer%20avatar%20female%20asian%20smiling&sign=d3e2b07a4901c19f6f2ce1000acfe976',
      bio: '全栈工程师，TypeScript爱好者，专注于类型安全和代码质量。',
      social: {
        github: 'https://github.com',
        twitter: 'https://twitter.com'
      }
    },
    coverImage: 'https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=TypeScript%20code%20editor%20dark%20theme%20programming&sign=df68c375bc9dcd78406db3cfff7d5b69'
  },
  {
    id: 3,
    title: 'Node.js性能优化实战：从理论到实践',
    content: `
      <h3>Node.js性能优化概述</h3>
      <p>Node.js作为一个基于事件驱动、非阻塞I/O的JavaScript运行时，在高并发场景下表现优异，但要充分发挥其性能，还需要掌握一些优化技巧。</p>
      
      <h4>1. 性能瓶颈分析</h4>
      <p>在进行性能优化之前，首先需要找到性能瓶颈。Node.js提供了多种工具来帮助我们分析性能问题：</p>
      <ul>
        <li>Node.js内置的性能钩子（Performance Hooks）</li>
        <li>Chrome DevTools的Node.js集成</li>
        <li>第三方工具如 Clinic.js、0x等</li>
      </ul>
    `,
    category: '后端开发',
    tags: ['Node.js', '性能优化', '后端'],
    date: '2025-11-28',
    readTime: '15分钟',
    views: 1567,
    comments: 31,
    likes: 124,
    author: {
      name: '王架构',
      avatar: 'https://space.coze.cn/api/coze_space/gen_image?image_size=square_hd&prompt=Developer%20avatar%20male%20asian%20smiling&sign=6d534246fe495c16c3f83978e49d1810',
      bio: '资深后端架构师，Node.js专家，专注于高性能服务器开发。',
      social: {
        github: 'https://github.com',
        linkedin: 'https://linkedin.com'
      }
    },
    coverImage: 'https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=Node.js%20server%20performance%20dashboard%20monitoring&sign=fe3b2a29630e32ae66288deebebd2986'
  }
];

// Mock data for views chart
const viewsData = [
  { day: '12/1', views: 120 },
  { day: '12/2', views: 180 },
  { day: '12/3', views: 250 },
  { day: '12/4', views: 320 },
  { day: '12/5', views: 410 },
  { day: '12/6', views: 380 },
  { day: '12/7', views: 450 }
];

// Mock data for comments
const mockComments = [
  {
    id: 1,
    author: {
      name: '赵同学',
      avatar: 'https://space.coze.cn/api/coze_space/gen_image?image_size=square_hd&prompt=Student%20avatar%20male%20asian&sign=80138edcc851d4191f2137ce726cf2f4'
    },
    content: '非常棒的文章！我正在学习React 19，这些新特性真的很有用。特别是自动批处理优化，我之前在项目中遇到过类似的性能问题。',
    date: '2025-12-05',
    likes: 5
  },
  {
    id: 2,
    author: {
      name: '钱工程师',
      avatar: 'https://space.coze.cn/api/coze_space/gen_image?image_size=square_hd&prompt=Developer%20avatar%20male%20asian%20glasses&sign=e6b570f02e67dfac4b1e448dc26ac2a0'
    },
    content: '想请教一下，React 19的服务器组件和Next.js的App Router有什么区别吗？在实际项目中应该如何选择？',
    date: '2025-12-06',
    likes: 3,
    replies: [
      {
        id: 1,
        author: {
          name: '张开发',
          avatar: 'https://space.coze.cn/api/coze_space/gen_image?image_size=square_hd&prompt=Developer%20avatar%20male%20asian%20smiling&sign=6d534246fe495c16c3f83978e49d1810'
        },
        content: 'Next.js的App Router实际上是基于React服务器组件构建的，它提供了更丰富的功能和更好的开发者体验。如果你的项目需要SSR或SSG，推荐使用Next.js。',
        date: '2025-12-06',
        likes: 8
      }
    ]
  },
  {
    id: 3,
    author: {
      name: '孙前端',
      avatar: 'https://space.coze.cn/api/coze_space/gen_image?image_size=square_hd&prompt=Frontend%20developer%20avatar%20female%20asian&sign=2491e16b862f268b8383907e94e8c268'
    },
    content: 'Suspense的增强功能看起来很有前景，不知道在复杂的业务场景中表现如何？有没有相关的最佳实践可以分享？',
    date: '2025-12-07',
    likes: 2
  }
];

const PostDetail = () => {
  const { id } = useParams<{ id: string }>();
  const { theme, isDark } = useTheme();
  const [post, setPost] = useState<any>(null);
  const [comments, setComments] = useState<any[]>([]);
  const [commentText, setCommentText] = useState('');
  const [isLiked, setIsLiked] = useState(false);
  const [isBookmarked, setIsBookmarked] = useState(false);
  
  useEffect(() => {
    // Find the post by id
    const foundPost = mockBlogPosts.find(p => p.id === parseInt(id));
    setPost(foundPost);
    
    // Set comments for this post (in a real app, this would be fetched separately)
    setComments(mockComments);
    
    // Check if user has liked or bookmarked this post (mock functionality)
    const likedPosts = JSON.parse(localStorage.getItem('likedPosts') || '[]');
    const bookmarkedPosts = JSON.parse(localStorage.getItem('bookmarkedPosts') || '[]');
    
    setIsLiked(likedPosts.includes(parseInt(id)));
    setIsBookmarked(bookmarkedPosts.includes(parseInt(id)));
  }, [id]);
  
  // Handle like post
  const handleLikePost = () => {
    setIsLiked(!isLiked);
    toast(isLiked ? '已取消点赞' : '已点赞文章');
    
    // Save to localStorage (mock functionality)
    const likedPosts = JSON.parse(localStorage.getItem('likedPosts') || '[]');
    if (isLiked) {
      localStorage.setItem('likedPosts', JSON.stringify(likedPosts.filter((postId: number) => postId !== parseInt(id))));
    } else {
      localStorage.setItem('likedPosts', JSON.stringify([...likedPosts, parseInt(id)]));
    }
  };
  
  // Handle bookmark post
  const handleBookmarkPost = () => {
    setIsBookmarked(!isBookmarked);
    toast(isBookmarked ? '已取消收藏' : '已收藏文章');
    
    // Save to localStorage (mock functionality)
    const bookmarkedPosts = JSON.parse(localStorage.getItem('bookmarkedPosts') || '[]');
    if (isBookmarked) {
      localStorage.setItem('bookmarkedPosts', JSON.stringify(bookmarkedPosts.filter((postId: number) => postId !== parseInt(id))));
    } else {
      localStorage.setItem('bookmarkedPosts', JSON.stringify([...bookmarkedPosts, parseInt(id)]));
    }
  };
  
  // Handle share post
  const handleSharePost = () => {
    toast('分享链接已复制到剪贴板');
    // In a real app, this would copy the share link to clipboard
  };
  
  // Handle submit comment
  const handleSubmitComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (commentText.trim()) {
      const newComment = {
        id: comments.length + 1,
        author: {
          name: '当前用户',
          avatar: 'https://space.coze.cn/api/coze_space/gen_image?image_size=square_hd&prompt=User%20avatar%20generic&sign=b4ae2b4787fd7ac0787523d697aa2751'
        },
        content: commentText,
        date: new Date().toISOString().split('T')[0],
        likes: 0
      };
      
      setComments([newComment, ...comments]);
      setCommentText('');
      toast('评论已发布');
    }
  };
  
  // Find next and previous posts
  const getNextAndPreviousPosts = () => {
    if (!post) return { next: null, previous: null };
    
    const currentIndex = mockBlogPosts.findIndex(p => p.id === post.id);
    const nextPost = currentIndex < mockBlogPosts.length - 1 ? mockBlogPosts[currentIndex + 1] : null;
    const previousPost = currentIndex > 0 ? mockBlogPosts[currentIndex - 1] : null;
    
    return { next: nextPost, previous: previousPost };
  };
  
  const { next, previous } = getNextAndPreviousPosts();
  
  if (!post) {
    return (
      <div className={`min-h-screen flex flex-col transition-colors duration-300 ${isDark ? 'bg-gray-900 text-gray-100' : 'bg-gray-50 text-gray-900'}`}>
        <header className={`sticky top-0 z-50 ${isDark ? 'bg-gray-800/90' : 'bg-white/90'} backdrop-blur-md shadow-sm`}>
          <div className="container mx-auto px-4 py-4 flex items-center">
            <Link to="/" className="flex items-center">
              <ArrowLeft className="h-5 w-5 mr-2" />
              <span>返回首页</span>
            </Link>
          </div>
        </header>
        <main className="flex-grow container mx-auto px-4 py-8 flex items-center justify-center">
          <div className="text-center">
            <h2 className="text-2xl font-bold mb-2">文章不存在</h2>
            <p className={`${isDark ? 'text-gray-400' : 'text-gray-600'} mb-4`}>
              您请求的文章不存在或已被删除
            </p>
            <Link to="/" className="px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors">
              返回首页
            </Link>
          </div>
        </main>
      </div>
    );
  }
  
  return (
    <div className={`min-h-screen flex flex-col transition-colors duration-300 ${isDark ? 'bg-gray-900 text-gray-100' : 'bg-gray-50 text-gray-900'}`}>
      {/* Header */}
      <header className={`sticky top-0 z-50 ${isDark ? 'bg-gray-800/90' : 'bg-white/90'} backdrop-blur-md shadow-sm`}>
        <div className="container mx-auto px-4 py-4 flex items-center">
          <Link to="/" className="flex items-center hover:text-blue-500 transition-colors">
            <ArrowLeft className="h-5 w-5 mr-2" />
            <span>返回首页</span>
          </Link>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-grow container mx-auto px-4 py-8">
        {/* Post Header */}
        <article className="max-w-3xl mx-auto">
          {/* Category */}
          <div className="mb-4">
            <Link 
              to={`/categories/${post.category.toLowerCase()}`}
              className="inline-block px-3 py-1 text-sm font-medium rounded-full bg-blue-500 text-white mb-4"
            >
              {post.category}
            </Link>
          </div>
          
          {/* Title */}
          <h1 className="text-3xl md:text-4xl font-bold mb-6">{post.title}</h1>
          
          {/* Author Info */}
          <div className="flex items-center mb-8">
            <img 
              src={post.author.avatar} 
              alt={post.author.name}
              className="w-12 h-12 rounded-full mr-3"
            />
            <div>
              <div className="flex items-center">
                <span className="font-medium">{post.author.name}</span>
              </div>
              <div className="flex items-center text-sm text-gray-500 mt-1">
                <span>{post.date}</span>
                <span className="mx-2">•</span>
                <span>{post.readTime}</span>
              </div>
            </div>
          </div>
          
          {/* Cover Image */}
          <div className="mb-8 rounded-xl overflow-hidden">
            <img 
              src={post.coverImage} 
              alt={post.title}
              className="w-full h-auto object-cover"
            />
          </div>
          
          {/* Post Content */}
          <div className={`prose ${isDark ? 'prose-invert' : ''} max-w-none mb-12`}>
            <div dangerouslySetInnerHTML={{ __html: post.content }} />
          </div>
          
          {/* Post Tags */}
          <div className="flex flex-wrap gap-2 mb-8">
            {post.tags.map((tag: string, index: number) => (
              <Link 
                key={index} 
                to={`/tags/${tag}`}
                className={`text-xs px-3 py-1 rounded-full ${isDark ? 'bg-gray-800 hover:bg-gray-700' : 'bg-gray-100 hover:bg-gray-200'} transition-colors`}
              >
                {tag}
              </Link>
            ))}
          </div>
          
          {/* Post Actions */}
          <div className="flex justify-between items-center mb-12 p-4 rounded-xl border border-gray-200 dark:border-gray-800">
            <div className="flex items-center space-x-4">
              <button 
                onClick={handleLikePost}
                className={`flex items-center space-x-1 ${isLiked ? 'text-red-500' : ''} hover:text-blue-500 transition-colors`}
              >
                <Heart className={`h-5 w-5 ${isLiked ? 'fill-red-500' : ''}`} />
                <span>{post.likes + (isLiked ? 1 : 0)}</span>
              </button>
              <button className="flex items-center space-x-1 hover:text-blue-500 transition-colors">
                <MessageCircle className="h-5 w-5" />
                <span>{comments.length}</span>
              </button>
              <button className="flex items-center space-x-1 hover:text-blue-500 transition-colors">
                <Eye className="h-5 w-5" />
                <span>{post.views}</span>
              </button>
            </div>
            <div className="flex items-center space-x-2">
              <button 
                onClick={handleBookmarkPost}
                className={`p-2 rounded-full ${isDark ? 'hover:bg-gray-800' : 'hover:bg-gray-100'} transition-colors ${isBookmarked ? 'text-blue-500' : ''}`}
                aria-label="收藏"
              >
                <Bookmark className={`h-5 w-5 ${isBookmarked ? 'fill-blue-500' : ''}`} />
              </button>
              <button 
                onClick={handleSharePost}
                className={`p-2 rounded-full ${isDark ? 'hover:bg-gray-800' : 'hover:bg-gray-100'} transition-colors`}
                aria-label="分享"
              >
                <Share2 className="h-5 w-5" />
              </button>
            </div>
          </div>
          
          {/* Author Profile */}
          <div className={`p-6 rounded-xl mb-12 ${isDark ? 'bg-gray-800' : 'bg-gray-50'}`}>
            <div className="flex flex-col md:flex-row items-center">
              <img 
                src={post.author.avatar} 
                alt={post.author.name}
                className="w-20 h-20 rounded-full mb-4 md:mb-0 md:mr-6"
              />
              <div className="text-center md:text-left">
                <h3 className="text-xl font-bold mb-2">{post.author.name}</h3>
                <p className={`mb-4 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                  {post.author.bio}
                </p>
                <div className="flex justify-center md:justify-start space-x-3">
                  {post.author.social.github && (
                    <a href={post.author.social.github} className={`p-2 rounded-full ${isDark ? 'bg-gray-700 hover:bg-gray-600' : 'bg-white hover:bg-gray-200'} transition-colors`} aria-label="GitHub">
                      <Github className="h-5 w-5" />
                    </a>
                  )}
                  {post.author.social.twitter && (
                    <a href={post.author.social.twitter} className={`p-2 rounded-full ${isDark ? 'bg-gray-700 hover:bg-gray-600' : 'bg-white hover:bg-gray-200'} transition-colors`} aria-label="Twitter">
                      <Twitter className="h-5 w-5" />
                    </a>
                  )}
                  {post.author.social.linkedin && (
                    <a href={post.author.social.linkedin} className={`p-2 rounded-full ${isDark ? 'bg-gray-700 hover:bg-gray-600' : 'bg-white hover:bg-gray-200'} transition-colors`} aria-label="LinkedIn">
                      <Linkedin className="h-5 w-5" />
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>
          
          {/* Views Chart */}
          <div className={`p-6 rounded-xl mb-12 ${isDark ? 'bg-gray-800' : 'bg-white'} shadow-sm`}>
            <h3 className="text-lg font-bold mb-4">文章浏览统计</h3>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={viewsData}>
                  <CartesianGrid strokeDasharray="3 3" stroke={isDark ? '#374151' : '#e5e7eb'} />
                  <XAxis 
                    dataKey="day" 
                    stroke={isDark ? '#9ca3af' : '#6b7280'} 
                  />
                  <YAxis 
                    stroke={isDark ? '#9ca3af' : '#6b7280'} 
                  />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: isDark ? '#1f2937' : '#ffffff',
                      color: isDark ? '#f9fafb' : '#111827',
                      border: `1px solid ${isDark ? '#374151' : '#e5e7eb'}`
                    }} 
                  />
                  <Line 
                    type="monotone" 
                    dataKey="views" 
                    stroke="#3b82f6" 
                    strokeWidth={2}
                    dot={{ stroke: '#3b82f6', strokeWidth: 2, r: 4, fill: isDark ? '#1f2937' : '#ffffff' }}
                    activeDot={{ r: 6, stroke: '#3b82f6', strokeWidth: 2, fill: '#3b82f6' }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
          
          {/* Related Posts Navigation */}
          <div className="flex flex-col md:flex-row justify-between items-center mb-12">
            {previous && (
              <Link 
                to={`/posts/${previous.id}`}
                className={`flex items-center mb-4 md:mb-0 px-4 py-2 rounded-lg ${isDark ? 'bg-gray-800 hover:bg-gray-700' : 'bg-white hover:bg-gray-50'} border ${isDark ? 'border-gray-700' : 'border-gray-200'} transition-colors`}
              >
                <ChevronLeft className="h-5 w-5 mr-2" />
                <span className="text-sm">上一篇</span>
                <span className="ml-2 hidden md:inline">: {previous.title}</span>
              </Link>
            )}
            {next && (
              <Link 
                to={`/posts/${next.id}`}
                className={`flex items-center px-4 py-2 rounded-lg ${isDark ? 'bg-gray-800 hover:bg-gray-700' : 'bg-white hover:bg-gray-50'} border ${isDark ? 'border-gray-700' : 'border-gray-200'} transition-colors`}
              >
                <span className="text-sm">下一篇</span>
                <span className="ml-2 hidden md:inline">: {next.title}</span>
                <ChevronRight className="h-5 w-5 ml-2" />
              </Link>
            )}
          </div>
          
          {/* Comments Section */}
          <div className="mb-12">
            <h3 className="text-2xl font-bold mb-6">{comments.length} 条评论</h3>
            
            {/* Comment Form */}
            <form onSubmit={handleSubmitComment} className={`p-6 rounded-xl mb-8 ${isDark ? 'bg-gray-800' : 'bg-white'} shadow-sm`}>
              <h4 className="text-lg font-bold mb-4">发表评论</h4>
              <div className="mb-4">
                <textarea
                  placeholder="写下您的评论..."
                  value={commentText}
                  onChange={(e) => setCommentText(e.target.value)}
                  className={`w-full px-4 py-3 rounded-lg ${isDark ? 'bg-gray-700 text-white placeholder:text-gray-400' : 'bg-gray-100 placeholder:text-gray-500'} focus:outline-none focus:ring-2 focus:ring-blue-500 min-h-[120px]`}
                  required
                />
              </div>
              <button 
                type="submit"
                className="px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors font-medium"
              >
                发布评论
              </button>
            </form>
            
            {/* Comments List */}
            <div className="space-y-6">
              {comments.map((comment) => (
                <div key={comment.id} className={`p-6 rounded-xl ${isDark ? 'bg-gray-800' : 'bg-white'} shadow-sm`}>
                  <div className="flex">
                    <img 
                      src={comment.author.avatar} 
                      alt={comment.author.name}
                      className="w-10 h-10 rounded-full mr-3"
                    />
                    <div className="flex-1">
                      <div className="flex justify-between items-start mb-2">
                        <div className="flex items-center">
                          <span className="font-medium">{comment.author.name}</span>
                          {comment.author.name === post.author.name && (
                            <span className="ml-2 px-2 py-0.5 text-xs rounded-full bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400">作者</span>
                          )}
                        </div>
                        <span className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
                          {comment.date}
                        </span>
                      </div>
                      <p className="mb-3">{comment.content}</p>
                      <div className="flex items-center space-x-4">
                        <button className="text-sm hover:text-blue-500 transition-colors flex items-center">
                          <Heart className="h-4 w-4 mr-1" />
                          <span>{comment.likes}</span>
                        </button>
                        <button className="text-sm hover:text-blue-500 transition-colors">回复</button>
                      </div>
                      
                      {/* Replies */}
                      {comment.replies && comment.replies.length > 0 && (
                        <div className="mt-4 pl-4 border-l-2 border-gray-200 dark:border-gray-700 space-y-4">
                          {comment.replies.map((reply) => (
                            <div key={reply.id} className="flex">
                              <img 
                                src={reply.author.avatar} 
                                alt={reply.author.name}
                                className="w-8 h-8 rounded-full mr-2"
                              />
                              <div className="flex-1">
                                <div className="flex justify-between items-start mb-1">
                                  <div className="flex items-center">
                                    <span className="font-medium text-sm">{reply.author.name}</span>
                                    {reply.author.name === post.author.name && (
                                      <span className="ml-2 px-1.5 py-0.5 text-xs rounded-full bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400">作者</span>
                                    )}
                                  </div>
                                  <span className={`text-xs ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
                                    {reply.date}
                                  </span>
                                </div>
                                <p className="text-sm mb-2">{reply.content}</p>
                                <button className="text-xs hover:text-blue-500 transition-colors flex items-center">
                                  <Heart className="h-3 w-3 mr-1" />
                                  <span>{reply.likes}</span>
                                </button>
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </article>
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

export default PostDetail;