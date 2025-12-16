import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useTheme } from '@/hooks/useTheme';
import { BookOpen, ArrowLeft, Github, Twitter, Linkedin, Mail, MapPin, Phone } from 'lucide-react';
import { toast } from 'sonner';

const Contact = () => {
  const { theme, isDark } = useTheme();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  // Handle form input change
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };
  
  // Handle form submission
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setFormData({
        name: '',
        email: '',
        subject: '',
        message: ''
      });
      toast('消息已发送！感谢您的联系，我会尽快回复您。');
    }, 1500);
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
            <Link to="/tags" className="hover:text-blue-500 transition-colors">标签</Link>
            <Link to="/about" className="hover:text-blue-500 transition-colors">关于</Link>
            <Link to="/contact" className="font-medium text-blue-500">联系</Link>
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
            <h2 className="text-3xl md:text-4xl font-bold mb-4">联系我</h2>
            <p className={`text-lg ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
              有任何问题或合作意向？请随时通过以下方式联系我
            </p>
          </div>
        </section>
        
        {/* Contact Content */}
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Contact Information */}
            <div>
              <div className={`p-6 rounded-xl ${isDark ? 'bg-gray-800' : 'bg-white'} shadow-sm h-full`}>
                <h3 className="text-2xl font-bold mb-6">联系方式</h3>
                
                <div className="space-y-6 mb-8">
                  <div className="flex items-start">
                    <div className={`p-3 rounded-full mr-4 flex-shrink-0 ${isDark ? 'bg-gray-700' : 'bg-blue-100'}`}>
                      <Mail className={`h-5 w-5 ${isDark ? 'text-blue-400' : 'text-blue-600'}`} />
                    </div>
                    <div>
                      <h4 className="font-bold mb-1">电子邮件</h4>
                      <a 
                        href="mailto:contact@devblog.com" 
                        className="hover:text-blue-500 transition-colors break-all"
                      >
                        contact@devblog.com
                      </a>
                    </div>
                  </div>
                  
                  <div className="flex items-start">
                    <div className={`p-3 rounded-full mr-4 flex-shrink-0 ${isDark ? 'bg-gray-700' : 'bg-blue-100'}`}>
                      <Phone className={`h-5 w-5 ${isDark ? 'text-blue-400' : 'text-blue-600'}`} />
                    </div>
                    <div>
                      <h4 className="font-bold mb-1">电话</h4>
                      <a 
                        href="tel:+861234567890" 
                        className="hover:text-blue-500 transition-colors"
                      >
                        +86 123 4567 890
                      </a>
                    </div>
                  </div>
                  
                  <div className="flex items-start">
                    <div className={`p-3 rounded-full mr-4 flex-shrink-0 ${isDark ? 'bg-gray-700' : 'bg-blue-100'}`}>
                      <MapPin className={`h-5 w-5 ${isDark ? 'text-blue-400' : 'text-blue-600'}`} />
                    </div>
                    <div>
                      <h4 className="font-bold mb-1">办公地址</h4>
                      <p className={isDark ? 'text-gray-300' : 'text-gray-700'}>
                        北京市海淀区中关村科技园区
                      </p>
                    </div>
                  </div>
                </div>
                
                <h4 className="font-bold mb-4">社交媒体</h4>
                <div className="flex space-x-4">
                  <a 
                    href="#" 
                    className={`p-3 rounded-full ${isDark ? 'bg-gray-700 hover:bg-gray-600' : 'bg-gray-100 hover:bg-gray-200'} transition-colors`} 
                    aria-label="GitHub"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Github className="h-5 w-5" />
                  </a>
                  <a 
                    href="#" 
                    className={`p-3 rounded-full ${isDark ? 'bg-gray-700 hover:bg-gray-600' : 'bg-gray-100 hover:bg-gray-200'} transition-colors`} 
                    aria-label="Twitter"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Twitter className="h-5 w-5" />
                  </a>
                  <a 
                    href="#" 
                    className={`p-3 rounded-full ${isDark ? 'bg-gray-700 hover:bg-gray-600' : 'bg-gray-100 hover:bg-gray-200'} transition-colors`} 
                    aria-label="LinkedIn"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Linkedin className="h-5 w-5" />
                  </a>
                </div><div className={`mt-8 p-6 rounded-xl ${isDark ? 'bg-gray-700' : 'bg-blue-50'}`}>
                  <h4 className="font-bold mb-4">办公时间</h4>
                  <ul className="space-y-2">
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
            </div>
            
            {/* Contact Form */}
            <div>
              <div className={`p-6 rounded-xl ${isDark ? 'bg-gray-800' : 'bg-white'} shadow-sm h-full`}>
                <h3 className="text-2xl font-bold mb-6">发送消息</h3>
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <label 
                      htmlFor="name" 
                      className={`block text-sm font-medium mb-2 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}
                    >
                      姓名 *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      className={`w-full px-4 py-3 rounded-lg ${isDark ? 'bg-gray-700 border-gray-600' : 'bg-white border-gray-200'} border focus:outline-none focus:ring-2 focus:ring-blue-500`}
                      placeholder="您的姓名"
                      required
                    />
                  </div>
                  
                  <div>
                    <label 
                      htmlFor="email" 
                      className={`block text-sm font-medium mb-2 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}
                    >
                      电子邮件 *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      className={`w-full px-4 py-3 rounded-lg ${isDark ? 'bg-gray-700 border-gray-600' : 'bg-white border-gray-200'} border focus:outline-none focus:ring-2 focus:ring-blue-500`}
                      placeholder="您的电子邮件"
                      required
                    />
                  </div>
                  
                  <div>
                    <label 
                      htmlFor="subject" 
                      className={`block text-sm font-medium mb-2 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}
                    >
                      主题 *
                    </label>
                    <input
                      type="text"
                      id="subject"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      className={`w-full px-4 py-3 rounded-lg ${isDark ? 'bg-gray-700 border-gray-600' : 'bg-white border-gray-200'} border focus:outline-none focus:ring-2 focus:ring-blue-500`}
                      placeholder="消息主题"
                      required
                    />
                  </div>
                  
                  <div>
                    <label 
                      htmlFor="message" 
                      className={`block text-sm font-medium mb-2 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}
                    >
                      消息内容 *
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      rows={6}
                      className={`w-full px-4 py-3 rounded-lg ${isDark ? 'bg-gray-700 border-gray-600' : 'bg-white border-gray-200'} border focus:outline-none focus:ring-2 focus:ring-blue-500`}
                      placeholder="请输入您的消息内容..."
                      required
                    ></textarea>
                  </div>
                  
                  <button 
                    type="submit"
                    disabled={isSubmitting}
                    className={`w-full px-6 py-3 rounded-lg bg-blue-500 text-white font-medium hover:bg-blue-600 transition-colors disabled:opacity-70 disabled:cursor-not-allowed`}
                  >
                    {isSubmitting ? (
                      <div className="flex items-center justify-center">
                        <div className="w-5 h-5 mr-2 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                        发送中...
                      </div>
                    ) : '发送消息'}
                  </button>
                  
                  <p className={`text-xs text-center ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
                    * 必填项
                  </p>
                </form>
              </div>
            </div>
          </div>
          
          {/* FAQ Section */}
          <div className="mt-16">
            <div className="text-center mb-10">
              <h3 className="text-2xl md:text-3xl font-bold mb-4">常见问题</h3>
              <p className={`${isDark ? 'text-gray-400' : 'text-gray-600'} max-w-2xl mx-auto`}>
                以下是一些用户经常问到的问题，如果您有其他问题，请随时联系我
              </p>
            </div>
            
            <div className="max-w-3xl mx-auto space-y-4">
              {[
                {
                  question: "您提供哪些类型的服务？",
                  answer: "我提供前端开发、全栈开发、技术咨询和代码审查等服务。我专注于使用React、TypeScript、Node.js等现代Web技术构建高质量的Web应用程序。"
                },
                {
                  question: "您如何收费？",
                  answer: "我的收费根据项目的复杂性、时间要求和技术难度而定。我可以提供按项目收费或按小时收费的方式，具体请联系我详细讨论。"
                },
                {
                  question: "您的项目交付周期是多久？",
                  answer: "项目交付周期取决于项目的规模和复杂性。小型项目通常需要2-4周，中型项目需要1-3个月，大型项目可能需要更长时间。在开始项目前，我会提供详细的时间估算。"
                },
                {
                  question: "您是否接受远程工作？",
                  answer: "是的，我完全接受远程工作。我有丰富的远程工作经验，可以与世界各地的客户和团队合作。"
                }
              ].map((faq, index) => (
                <div 
                  key={index} 
                  className={`p-6 rounded-xl ${isDark ? 'bg-gray-800' : 'bg-white'} shadow-sm`}
                >
                  <h4 className="text-xl font-bold mb-3">{faq.question}</h4>
                  <p className={isDark ? 'text-gray-300' : 'text-gray-700'}>
                    {faq.answer}
                  </p>
                </div>
              ))}
            </div>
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

export default Contact;