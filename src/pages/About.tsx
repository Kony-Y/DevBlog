import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useTheme } from '@/hooks/useTheme';
import { BookOpen, ArrowLeft, Github, Twitter, Linkedin, Mail, Code, Server, Database, Globe } from 'lucide-react';

const About = () => {
  const { theme, isDark } = useTheme();
  const [activeTab, setActiveTab] = useState<'about' | 'skills' | 'projects' | 'contact'>('about');
  
  // Skills data
  const skills = [
    { name: 'React', level: 90 },
    { name: 'TypeScript', level: 85 },
    { name: 'JavaScript', level: 95 },
    { name: 'Node.js', level: 80 },
    { name: 'CSS/Tailwind', level: 90 },
    { name: 'HTML', level: 95 },
    { name: 'Next.js', level: 85 },
    { name: 'GraphQL', level: 75 },
    { name: 'MongoDB', level: 80 },
    { name: 'Express', level: 85 }
  ];
  
  // Projects data
  const projects = [
    {
      id: 1,
      title: 'DevBlog系统',
      description: '个人开发者博客平台，支持文章发布、分类、标签和评论功能',
      technologies: ['React', 'TypeScript', 'Node.js', 'MongoDB'],
      image: 'https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=Blog%20website%20dashboard%20modern%20UI&sign=e563e89aedabebf886267d9686dc3563'
    },
    {
      id: 2,
      title: '电商平台',
      description: '全功能电商网站，包括产品展示、购物车、支付和订单管理',
      technologies: ['React', 'Next.js', 'TypeScript', 'Stripe'],
      image: 'https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=Ecommerce%20website%20shopping%20cart%20modern%20design&sign=f90f983a2dcb35f8ad31bc27638b99b4'
    },
    {
      id: 3,
      title: '任务管理应用',
      description: '团队协作工具，支持看板视图、任务分配和进度跟踪',
      technologies: ['React', 'Firebase', 'Chakra UI'],
      image: 'https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=Task%20management%20app%20kanban%20board&sign=7f05bac249214f66c2025ff25fb8c6ca'
    }
  ];
  
  // Timeline data
  const timeline = [
    {
      year: '2025',
      title: '高级前端工程师',
      description: '负责大型React应用架构设计和性能优化，团队技术指导'
    },
    {
      year: '2023-2025',
      title: '全栈开发工程师',
      description: '开发和维护多个企业级Web应用，前后端技术栈全覆盖'
    },
    {
      year: '2021-2023',
      title: '前端开发工程师',
      description: '构建响应式用户界面，实现复杂交互功能和数据可视化'
    },
    {
      year: '2017-2021',
      title: '计算机科学学士',
      description: '主修计算机科学，辅修软件工程，专注于Web技术研究'
    }
  ];
  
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
            <Link to="/tags" className="hover:text-blue-500 transition-colors">标签</Link>
            <Link to="/about" className="font-medium text-blue-500">关于</Link>
            <Link to="/contact" className="hover:text-blue-500 transition-colors">联系</Link>
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-grow container mx-auto px-4 py-8">
        {/* Page Title */}
        <section className="mb-12">
          <div className="max-w-3xl mx-auto">
            <div className="flex items-center mb-6">
              <Link to="/" className="flex items-center hover:text-blue-500 transition-colors mr-4">
                <ArrowLeft className="h-5 w-5 mr-2" />
                <span>返回首页</span>
              </Link>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">关于我</h2>
            <p className={`text-lg ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
              探索我的技术旅程、专业技能和项目经验
            </p>
          </div>
        </section>
        
        {/* About Content */}
        <div className="max-w-5xl mx-auto">
          {/* Tabs Navigation */}
          <div className={`flex flex-wrap mb-8 border-b ${isDark ? 'border-gray-700' : 'border-gray-200'}`}>
            <button 
              onClick={() => setActiveTab('about')}
              className={`px-6 py-3 font-medium transition-colors border-b-2 ${
                activeTab === 'about' 
                  ? 'border-blue-500 text-blue-500' 
                  : isDark ? 'hover:text-gray-300' : 'hover:text-gray-900'
              }`}
            >
              个人简介
            </button>
            <button 
              onClick={() => setActiveTab('skills')}
              className={`px-6 py-3 font-medium transition-colors border-b-2 ${
                activeTab === 'skills' 
                  ? 'border-blue-500 text-blue-500' 
                  : isDark ? 'hover:text-gray-300' : 'hover:text-gray-900'
              }`}
            >
              专业技能
            </button>
            <button 
              onClick={() => setActiveTab('projects')}
              className={`px-6 py-3 font-medium transition-colors border-b-2 ${
                activeTab === 'projects' 
                  ? 'border-blue-500 text-blue-500' 
                  : isDark ? 'hover:text-gray-300' : 'hover:text-gray-900'
              }`}
            >
              项目经验
            </button>
            <button 
              onClick={() => setActiveTab('contact')}
              className={`px-6 py-3 font-medium transition-colors border-b-2 ${
                activeTab === 'contact' 
                  ? 'border-blue-500 text-blue-500' 
                  : isDark ? 'hover:text-gray-300' : 'hover:text-gray-900'
              }`}
            >
              联系方式
            </button>
          </div>
          
          {/* Tab Content */}
          <div className={`p-6 rounded-xl ${isDark ? 'bg-gray-800' : 'bg-white'} shadow-sm`}>
            {/* About Tab */}
            {activeTab === 'about' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <img 
                    src="https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_4_3&prompt=Developer%20working%20laptop%20coding%20modern%20office&sign=e2ea4fe298561d633da3d05560627890" 
                    alt="About me"
                    className="w-full h-auto rounded-xl shadow-sm"
                  />
                  
                  <div className="mt-6">
                    <h3 className="text-xl font-bold mb-4">社交媒体</h3>
                    <div className="flex space-x-3">
                      <a href="#" className={`p-3 rounded-full ${isDark ? 'bg-gray-700 hover:bg-gray-600' : 'bg-gray-100 hover:bg-gray-200'} transition-colors`} aria-label="GitHub">
                        <Github className="h-6 w-6" />
                      </a>
                      <a href="#" className={`p-3 rounded-full ${isDark ? 'bg-gray-700 hover:bg-gray-600' : 'bg-gray-100 hover:bg-gray-200'} transition-colors`} aria-label="Twitter">
                        <Twitter className="h-6 w-6" />
                      </a>
                      <a href="#" className={`p-3 rounded-full ${isDark ? 'bg-gray-700 hover:bg-gray-600' : 'bg-gray-100 hover:bg-gray-200'} transition-colors`} aria-label="LinkedIn">
                        <Linkedin className="h-6 w-6" />
                      </a>
                      <a href="#" className={`p-3 rounded-full ${isDark ? 'bg-gray-700 hover:bg-gray-600' : 'bg-gray-100 hover:bg-gray-200'} transition-colors`} aria-label="Email">
                        <Mail className="h-6 w-6" />
                      </a>
                    </div>
                  </div>
                </div>
                
                <div>
                  <h3 className="text-2xl font-bold mb-4">你好，我是开发者</h3>
                  <p className={`mb-4 ${isDark ? 'text-gray-300' : 'text-gray-700'} leading-relaxed`}>
                    我是一名热衷于技术的全栈开发工程师，拥有超过5年的Web开发经验。我专注于创建高质量、高性能的Web应用程序，热衷于学习和探索新技术。
                  </p>
                  <p className={`mb-4 ${isDark ? 'text-gray-300' : 'text-gray-700'} leading-relaxed`}>
                    我的技术栈主要包括React、TypeScript、Node.js等现代Web技术。我喜欢解决复杂的技术挑战，优化性能，并创建出色的用户体验。
                  </p>
                  <p className={`mb-4 ${isDark ? 'text-gray-300' : 'text-gray-700'} leading-relaxed`}>
                    除了技术开发，我还喜欢分享知识，撰写技术文章，参与开源项目，并帮助其他开发者成长。这个博客就是我分享经验和见解的平台。
                  </p>
                  
                  <div className="mt-8">
                    <h4 className="text-lg font-bold mb-4">我的技术栈</h4>
                    <div className="grid grid-cols-2 gap-3">
                      <div className="flex items-center">
                        <Code className="h-5 w-5 mr-2 text-blue-500" />
                        <span>前端开发</span>
                      </div>
                      <div className="flex items-center">
                        <Server className="h-5 w-5 mr-2 text-green-500" />
                        <span>后端开发</span>
                      </div>
                      <div className="flex items-center">
                        <Database className="h-5 w-5 mr-2 text-purple-500" />
                        <span>数据库</span>
                      </div>
                      <div className="flex items-center">
                        <Globe className="h-5 w-5 mr-2 text-orange-500" />
                        <span>DevOps</span>
                      </div>
                    </div>
                  </div>
                </div>
                
                {/* Timeline */}
                <div className="md:col-span-2 mt-8">
                  <h3 className="text-xl font-bold mb-6">工作经历</h3>
                  <div className="space-y-8">
                    {timeline.map((item, index) => (
                      <div key={index} className="relative pl-8 border-l-2 border-blue-500">
                        <div className="absolute left-[-9px] top-0 w-4 h-4 rounded-full bg-blue-500"></div>
                        <div className={`text-sm font-semibold mb-1 ${isDark ? 'text-blue-400' : 'text-blue-600'}`}>{item.year}</div>
                        <h4 className="text-lg font-bold mb-2">{item.title}</h4>
                        <p className={isDark ? 'text-gray-300' : 'text-gray-700'}>{item.description}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
            
            {/* Skills Tab */}
            {activeTab === 'skills' && (
              <div>
                <h3 className="text-2xl font-bold mb-6">专业技能</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {skills.map((skill, index) => (
                    <div key={index}>
                      <div className="flex justify-between items-center mb-2">
                        <span className="font-medium">{skill.name}</span>
                        <span className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>{skill.level}%</span>
                      </div>
                      <div className={`w-full h-2 rounded-full ${isDark ? 'bg-gray-700' : 'bg-gray-200'}`}>
                        <div 
                          className="h-full rounded-full bg-blue-500 transition-all duration-1000 ease-out" 
                          style={{ width: `${skill.level}%` }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>
                
                <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className={`p-6 rounded-xl ${isDark ? 'bg-gray-700' : 'bg-gray-50'}`}>
                    <h4 className="text-lg font-bold mb-4">前端技术</h4>
                    <ul className={`space-y-2 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                      <li>React & React Hooks</li>
                      <li>TypeScript</li>
                      <li>Next.js</li>
                      <li>Vue.js</li>
                      <li>Angular</li>
                      <li>Redux & Context API</li>
                      <li>Tailwind CSS & SCSS</li>
                      <li>响应式设计</li>
                    </ul>
                  </div>
                  
                  <div className={`p-6 rounded-xl ${isDark ? 'bg-gray-700' : 'bg-gray-50'}`}>
                    <h4 className="text-lg font-bold mb-4">后端技术</h4>
                    <ul className={`space-y-2 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                      <li>Node.js & Express</li>
                      <li>NestJS</li>
                      <li>GraphQL</li>
                      <li>RESTful API设计</li>
                      <li>认证与授权</li>
                      <li>微服务架构</li>
                      <li>WebSocket</li>
                      <li>性能优化</li>
                    </ul>
                  </div>
                  
                  <div className={`p-6 rounded-xl ${isDark ? 'bg-gray-700' : 'bg-gray-50'}`}>
                    <h4 className="text-lg font-bold mb-4">工具与方法论</h4>
                    <ul className={`space-y-2 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                      <li>Git & GitHub</li>
                      <li>Docker & Kubernetes</li>
                      <li>CI/CD</li>
                      <li>测试驱动开发</li>
                      <li>敏捷开发</li>
                      <li>性能监控</li>
                      <li>代码审查</li>
                      <li>文档编写</li>
                    </ul>
                  </div>
                </div>
              </div>
            )}
            
            {/* Projects Tab */}
            {activeTab === 'projects' && (
              <div>
                <h3 className="text-2xl font-bold mb-6">项目经验</h3>
                <div className="space-y-8">
                  {projects.map((project) => (
                    <div key={project.id} className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
                      <div className="order-2 md:order-1">
                        <h4 className="text-xl font-bold mb-2">{project.title}</h4>
                        <p className={`mb-4 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                          {project.description}
                        </p>
                        <div className="flex flex-wrap gap-2 mb-4">
                          {project.technologies.map((tech, index) => (
                            <span 
                              key={index} 
                              className={`px-3 py-1 text-sm rounded-full ${
                                isDark ? 'bg-gray-700' : 'bg-gray-100'
                              }`}
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                        <button className={`px-4 py-2 rounded-lg ${
                          isDark 
                            ? 'bg-blue-600 hover:bg-blue-700 text-white' 
                            : 'bg-blue-500 hover:bg-blue-600 text-white'
                        } transition-colors font-medium`}>
                          查看详情
                        </button>
                      </div>
                      <div className="order-1 md:order-2">
                        <img 
                          src={project.image} 
                          alt={project.title}
                          className="w-full h-64 object-cover rounded-xl shadow-sm"
                        />
                      </div>
                    </div>
                  ))}
                </div>
                
                <div className="mt-12 text-center">
                  <button className={`px-6 py-3 rounded-lg border ${
                    isDark 
                      ? 'border-gray-700 hover:bg-gray-700' 
                      : 'border-gray-200 hover:bg-gray-50'
                  } transition-colors font-medium`}>
                    查看更多项目
                  </button>
                </div>
              </div>
            )}
            
            {/* Contact Tab */}
            {activeTab === 'contact' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <h3 className="text-2xl font-bold mb-6">联系我</h3>
                  <p className={`mb-6 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                    无论您是对我的项目感兴趣，还是想讨论潜在的合作机会，或者只是想打个招呼，都欢迎通过以下方式联系我。
                  </p>
                  
                  <div className="space-y-4 mb-8">
                    <div className="flex items-center">
                      <div className={`p-3 rounded-full mr-4 ${isDark ? 'bg-gray-700' : 'bg-blue-100'}`}>
                        <Mail className={`h-5 w-5 ${isDark ? 'text-blue-400' : 'text-blue-600'}`} />
                      </div>
                      <div>
                        <div className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-500'} mb-1`}>电子邮件</div>
                        <a href="mailto:contact@devblog.com" className="hover:text-blue-500 transition-colors">
                          contact@devblog.com
                        </a>
                      </div>
                    </div>
                    
                    <div className="flex items-center">
                      <div className={`p-3 rounded-full mr-4 ${isDark ? 'bg-gray-700' : 'bg-blue-100'}`}>
                        <Github className={`h-5 w-5 ${isDark ? 'text-blue-400' : 'text-blue-600'}`} />
                      </div>
                      <div>
                        <div className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-500'} mb-1`}>GitHub</div>
                        <a href="#" className="hover:text-blue-500 transition-colors">
                          github.com/developer
                        </a>
                      </div>
                    </div>
                    
                    <div className="flex items-center">
                      <div className={`p-3 rounded-full mr-4 ${isDark ? 'bg-gray-700' : 'bg-blue-100'}`}>
                        <Twitter className={`h-5 w-5 ${isDark ? 'text-blue-400' : 'text-blue-600'}`} />
                      </div>
                      <div>
                        <div className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-500'} mb-1`}>Twitter</div>
                        <a href="#" className="hover:text-blue-500 transition-colors">
                          twitter.com/developer
                        </a>
                      </div>
                    </div>
                    
                    <div className="flex items-center">
                      <div className={`p-3 rounded-full mr-4 ${isDark ? 'bg-gray-700' : 'bg-blue-100'}`}>
                        <Linkedin className={`h-5 w-5 ${isDark ? 'text-blue-400' : 'text-blue-600'}`} />
                      </div>
                      <div>
                        <div className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-500'} mb-1`}>LinkedIn</div>
                        <a href="#" className="hover:text-blue-500 transition-colors">
                          linkedin.com/in/developer
                        </a>
                      </div>
                    </div>
                  </div>
                  
                  <div className={`p-6 rounded-xl ${isDark ? 'bg-gray-700' : 'bg-blue-50'}`}>
                    <h4 className="text-lg font-bold mb-4">办公时间</h4>
                    <ul className={`space-y-2 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                      <li className="flex justify-between">
                        <span>周一至周五:</span>
                        <span>9:00 - 18:00</span>
                      </li>
                      <li className="flex justify-between">
                        <span>周六:</span>
                        <span>10:00 - 15:00</span>
                      </li>
                      <li className="flex justify-between">
                        <span>周日:</span>
                        <span>休息</span>
                      </li>
                    </ul>
                  </div>
                </div>
                
                <div>
                  <div className={`p-6 rounded-xl ${isDark ? 'bg-gray-700' : 'bg-white'} shadow-sm border ${isDark ? 'border-gray-600' : 'border-gray-100'}`}>
                    <h4 className="text-xl font-bold mb-4">发送消息</h4>
                    <form className="space-y-4">
                      <div>
                        <label htmlFor="name" className={`block text-sm font-medium mb-1 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                          姓名
                        </label>
                        <input
                          type="text"
                          id="name"
                          className={`w-full px-4 py-2 rounded-lg ${isDark ? 'bg-gray-600 text-white' : 'bg-white border border-gray-200'} focus:outline-none focus:ring-2 focus:ring-blue-500`}
                          placeholder="您的姓名"
                          required
                        />
                      </div>
                      
                      <div>
                        <label htmlFor="email" className={`block text-sm font-medium mb-1 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                          电子邮件
                        </label>
                        <input
                          type="email"
                          id="email"
                          className={`w-full px-4 py-2 rounded-lg ${isDark ? 'bg-gray-600 text-white' : 'bg-white border border-gray-200'} focus:outline-none focus:ring-2 focus:ring-blue-500`}
                          placeholder="您的电子邮件"
                          required
                        />
                      </div>
                      
                      <div>
                        <label htmlFor="subject" className={`block text-sm font-medium mb-1 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                          主题
                        </label>
                        <input
                          type="text"
                          id="subject"
                          className={`w-full px-4 py-2 rounded-lg ${isDark ? 'bg-gray-600 text-white' : 'bg-white border border-gray-200'} focus:outline-none focus:ring-2 focus:ring-blue-500`}
                          placeholder="消息主题"
                          required
                        />
                      </div>
                      
                      <div>
                        <label htmlFor="message" className={`block text-sm font-medium mb-1 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                          消息内容
                        </label>
                        <textarea
                          id="message"
                          rows={5}
                          className={`w-full px-4 py-2 rounded-lg ${isDark ? 'bg-gray-600 text-white' : 'bg-white border border-gray-200'} focus:outline-none focus:ring-2 focus:ring-blue-500`}
                          placeholder="请输入您的消息内容..."
                          required
                        ></textarea>
                      </div>
                      
                      <button 
                        type="submit"
                        className={`w-full px-6 py-3 rounded-lg ${
                          isDark 
                            ? 'bg-blue-600 hover:bg-blue-700 text-white' 
                            : 'bg-blue-500 hover:bg-blue-600 text-white'
                        } transition-colors font-medium`}
                      >
                        发送消息
                      </button>
                    </form>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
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

export default About;