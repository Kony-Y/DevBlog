import { Link } from 'react-router-dom';
import { useTheme } from '@/hooks/useTheme';
import { BookOpen, ArrowLeft, Shield, Eye, Lock, FileText, AlertTriangle, CheckCircle, Mail } from 'lucide-react';

const Privacy = () => {
  const { theme, isDark } = useTheme();
  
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
            <h2 className="text-3xl md:text-4xl font-bold mb-4">隐私政策</h2>
            <p className={`text-lg ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
              了解我们如何收集、使用和保护您的个人信息
            </p>
          </div>
        </section>
        
        {/* Privacy Policy Content */}
        <div className="max-w-3xl mx-auto">
          <div className={`p-8 rounded-xl ${isDark ? 'bg-gray-800' : 'bg-white'} shadow-sm`}>
            <div className="mb-12">
              <div className="flex items-center mb-6">
                <div className={`p-3 rounded-full mr-4 ${isDark ? 'bg-gray-700' : 'bg-blue-100'}`}>
                  <Shield className={`h-6 w-6 ${isDark ? 'text-blue-400' : 'text-blue-600'}`} />
                </div>
                <h3 className="text-2xl font-bold">隐私承诺</h3>
              </div>
              
              <p className={`mb-4 ${isDark ? 'text-gray-300' : 'text-gray-700'} leading-relaxed`}>
                感谢您访问DevBlog。保护您的隐私对我们至关重要。本隐私政策旨在帮助您了解我们如何收集、使用、存储和保护您提供的信息，以及您对这些信息的控制选项。
              </p>
              
              <p className={`${isDark ? 'text-gray-300' : 'text-gray-700'} leading-relaxed`}>
                请花时间阅读本隐私政策，以便了解我们的隐私实践。如果您有任何问题或疑虑，请随时与我们联系。
              </p>
              
              <div className="mt-8 p-4 rounded-lg bg-blue-50 dark:bg-blue-900/20 border border-blue-100 dark:border-blue-800">
                <div className="flex items-start">
                  <AlertTriangle className="h-5 w-5 text-blue-500 mt-0.5 mr-2 flex-shrink-0" />
                  <p className="text-sm text-blue-700 dark:text-blue-300">
                    本隐私政策自2025年1月1日起生效。我们可能会不时更新本政策，建议您定期查看。
                  </p>
                </div>
              </div>
            </div>
            
            <div className="mb-12">
              <div className="flex items-center mb-6">
                <div className={`p-3 rounded-full mr-4 ${isDark ? 'bg-gray-700' : 'bg-blue-100'}`}>
                  <Eye className={`h-6 w-6 ${isDark ? 'text-blue-400' : 'text-blue-600'}`} />
                </div>
                <h3 className="text-2xl font-bold">我们收集的信息</h3>
              </div>
              
              <div className={`p-6 rounded-lg mb-6 ${isDark ? 'bg-gray-700' : 'bg-gray-50'}`}>
                <h4 className="font-bold text-lg mb-4">个人识别信息</h4>
                <ul className="space-y-3">
                  <li className="flex">
                    <CheckCircle className="h-5 w-5 text-blue-500 mt-0.5 mr-2 flex-shrink-0" />
                    <span>当您注册账户、订阅通讯或联系我们时，我们可能收集您的姓名、电子邮件地址等信息。</span>
                  </li>
                  <li className="flex">
                    <CheckCircle className="h-5 w-5 text-blue-500 mt-0.5 mr-2 flex-shrink-0" />
                    <span>如果您选择提供，我们可能还会收集您的电话号码或其他联系信息。</span>
                  </li>
                </ul>
              </div>
              
              <div className={`p-6 rounded-lg mb-6 ${isDark ? 'bg-gray-700' : 'bg-gray-50'}`}>
                <h4 className="font-bold text-lg mb-4">使用信息</h4>
                <ul className="space-y-3">
                  <li className="flex">
                    <CheckCircle className="h-5 w-5 text-blue-500 mt-0.5 mr-2 flex-shrink-0" />
                    <span>我们收集有关您如何使用我们网站的信息，包括您访问的页面、您点击的链接以及您在我们网站上的停留时间。</span>
                  </li>
                  <li className="flex">
                    <CheckCircle className="h-5 w-5 text-blue-500 mt-0.5 mr-2 flex-shrink-0" />
                    <span>我们可能使用Cookie和类似技术来收集这些信息，以改善您的用户体验。</span>
                  </li>
                </ul>
              </div>
              
              <div className={`p-6 rounded-lg ${isDark ? 'bg-gray-700' : 'bg-gray-50'}`}>
                <h4 className="font-bold text-lg mb-4">设备信息</h4>
                <ul className="space-y-3">
                  <li className="flex">
                    <CheckCircle className="h-5 w-5 text-blue-500 mt-0.5 mr-2 flex-shrink-0" />
                    <span>我们可能收集有关您使用的设备的信息，包括设备类型、操作系统、浏览器类型和版本。</span>
                  </li>
                  <li className="flex">
                    <CheckCircle className="h-5 w-5 text-blue-500 mt-0.5 mr-2 flex-shrink-0" />
                    <span>我们还可能收集您的IP地址，这可以帮助我们识别您的大致位置。</span>
                  </li>
                </ul>
              </div>
            </div>
            
            <div className="mb-12">
              <div className="flex items-center mb-6">
                <div className={`p-3 rounded-full mr-4 ${isDark ? 'bg-gray-700' : 'bg-blue-100'}`}>
                  <Lock className={`h-6 w-6 ${isDark ? 'text-blue-400' : 'text-blue-600'}`} />
                </div>
                <h3 className="text-2xl font-bold">我们如何使用您的信息</h3>
              </div>
              
              <p className={`mb-6 ${isDark ? 'text-gray-300' : 'text-gray-700'} leading-relaxed`}>
                我们使用您提供的信息来：
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                <div className={`p-4 rounded-lg ${isDark ? 'bg-gray-700' : 'bg-gray-50'}`}>
                  <h4 className="font-bold mb-2">提供和维护服务</h4>
                  <p className="text-sm">处理您的请求，提供您需要的服务，并确保我们的网站正常运行。</p>
                </div>
                
                <div className={`p-4 rounded-lg ${isDark ? 'bg-gray-700' : 'bg-gray-50'}`}>
                  <h4 className="font-bold mb-2">改进用户体验</h4>
                  <p className="text-sm">分析用户行为，了解用户需求，以改进我们的内容和服务。</p>
                </div>
                
                <div className={`p-4 rounded-lg ${isDark ? 'bg-gray-700' : 'bg-gray-50'}`}>
                  <h4 className="font-bold mb-2">发送通讯</h4>
                  <p className="text-sm">如果您订阅了我们的通讯，我们会向您发送有关我们最新文章、活动和更新的信息。</p>
                </div>
                
                <div className={`p-4 rounded-lg ${isDark ? 'bg-gray-700' : 'bg-gray-50'}`}>
                  <h4 className="font-bold mb-2">安全性</h4>
                  <p className="text-sm">保护我们的网站和用户免受欺诈和滥用，确保服务的安全性。</p>
                </div>
              </div>
              
              <p className={`${isDark ? 'text-gray-300' : 'text-gray-700'} leading-relaxed`}>
                我们不会在未经您明确许可的情况下，将您的个人信息用于本隐私政策中未提及的目的。
              </p>
            </div>
            
            <div className="mb-12">
              <div className="flex items-center mb-6">
                <div className={`p-3 rounded-full mr-4 ${isDark ? 'bg-gray-700' : 'bg-blue-100'}`}>
                  <FileText className={`h-6 w-6 ${isDark ? 'text-blue-400' : 'text-blue-600'}`} />
                </div>
                <h3 className="text-2xl font-bold">信息共享与披露</h3>
              </div>
              
              <p className={`mb-6 ${isDark ? 'text-gray-300' : 'text-gray-700'} leading-relaxed`}>
                我们重视您的隐私，不会向第三方出售您的个人信息。我们可能在以下情况下共享您的信息：
              </p>
              
              <ul className={`space-y-4 mb-6 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                <li className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-blue-500 mt-0.5 mr-2 flex-shrink-0" />
                  <div>
                    <span className="font-medium">服务提供商：</span>
                    <p className="mt-1">我们可能与帮助我们提供和改进服务的第三方服务提供商共享您的信息，例如托管服务、分析工具和电子邮件服务提供商。</p>
                  </div>
                </li>
                
                <li className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-blue-500 mt-0.5 mr-2 flex-shrink-0" />
                  <div>
                    <span className="font-medium">法律要求：</span>
                    <p className="mt-1">我们可能会在法律要求的情况下披露您的信息，例如遵守法庭命令或法律程序。</p>
                  </div>
                </li>
                
                <li className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-blue-500 mt-0.5 mr-2 flex-shrink-0" />
                  <div>
                    <span className="font-medium">保护权利：</span>
                    <p className="mt-1">我们可能会披露您的信息以保护我们的权利、财产或安全，以及我们用户的权利、财产或安全。</p>
                  </div>
                </li>
              </ul>
              
              <div className={`p-4 rounded-lg bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-100 dark:border-yellow-800`}>
                <div className="flex items-start">
                  <AlertTriangle className="h-5 w-5 text-yellow-500 mt-0.5 mr-2 flex-shrink-0" />
                  <p className="text-sm text-yellow-700 dark:text-yellow-300">
                    请注意，我们的网站可能包含指向第三方网站的链接。这些第三方网站有自己的隐私政策，我们不对其内容或隐私实践负责。
                  </p>
                </div>
              </div>
            </div>
            
            <div className="mb-12">
              <div className="flex items-center mb-6">
                <div className={`p-3 rounded-full mr-4 ${isDark ? 'bg-gray-700' : 'bg-blue-100'}`}>
                  <Lock className={`h-6 w-6 ${isDark ? 'text-blue-400' : 'text-blue-600'}`} />
                </div>
                <h3 className="text-2xl font-bold">信息安全</h3>
              </div>
              
              <p className={`mb-6 ${isDark ? 'text-gray-300' : 'text-gray-700'} leading-relaxed`}>
                我们采取合理的安全措施来保护您的个人信息免受未经授权的访问、使用或披露。这些措施包括：
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className={`p-4 rounded-lg ${isDark ? 'bg-gray-700' : 'bg-gray-50'}`}>
                  <h4 className="font-bold mb-2">加密</h4>
                  <p className="text-sm">我们使用加密技术保护数据的传输和存储。</p>
                </div>
                
                <div className={`p-4 rounded-lg ${isDark ? 'bg-gray-700' : 'bg-gray-50'}`}>
                  <h4 className="font-bold mb-2">访问控制</h4>
                  <p className="text-sm">我们实施严格的访问控制，限制只有经过授权的人员才能访问您的信息。</p>
                </div>
                
                <div className={`p-4 rounded-lg ${isDark ? 'bg-gray-700' : 'bg-gray-50'}`}>
                  <h4 className="font-bold mb-2">定期安全审计</h4>
                  <p className="text-sm">我们定期进行安全审计和漏洞评估，以确保我们的系统安全。</p>
                </div>
                
                <div className={`p-4 rounded-lg ${isDark ? 'bg-gray-700' : 'bg-gray-50'}`}>
                  <h4 className="font-bold mb-2">员工培训</h4>
                  <p className="text-sm">我们的员工接受隐私和安全培训，了解如何正确处理和保护您的信息。</p>
                </div>
              </div>
              
              <p className={`mt-6 ${isDark ? 'text-gray-300' : 'text-gray-700'} leading-relaxed`}>
                虽然我们采取了这些安全措施，但请理解，互联网上的任何传输都不是100%安全的。我们无法保证您传输到我们网站的信息的安全性。
              </p>
            </div>
            
            <div className="mb-12">
              <div className="flex items-center mb-6">
                <div className={`p-3 rounded-full mr-4 ${isDark ? 'bg-gray-700' : 'bg-blue-100'}`}>
                  <Shield className={`h-6 w-6 ${isDark ? 'text-blue-400' : 'text-blue-600'}`} />
                </div>
                <h3 className="text-2xl font-bold">您的权利</h3>
              </div>
              
              <p className={`mb-6 ${isDark ? 'text-gray-300' : 'text-gray-700'} leading-relaxed`}>
                根据适用的隐私法律，您可能享有以下权利：
              </p>
              
              <div className="space-y-4">
                <div className={`p-4 rounded-lg ${isDark ? 'bg-gray-700' : 'bg-gray-50'}`}>
                  <h4 className="font-bold mb-2">访问权</h4>
                  <p className="text-sm">您有权访问我们持有的关于您的个人信息。</p>
                </div>
                
                <div className={`p-4 rounded-lg ${isDark ? 'bg-gray-700' : 'bg-gray-50'}`}>
                  <h4 className="font-bold mb-2">更正权</h4>
                  <p className="text-sm">如果您的个人信息不准确，您有权要求我们更正。</p>
                </div>
                
                <div className={`p-4 rounded-lg ${isDark ? 'bg-gray-700' : 'bg-gray-50'}`}>
                  <h4 className="font-bold mb-2">删除权</h4>
                  <p className="text-sm">在某些情况下，您有权要求我们删除您的个人信息。</p>
                </div>
                
                <div className={`p-4 rounded-lg ${isDark ? 'bg-gray-700' : 'bg-gray-50'}`}>
                  <h4 className="font-bold mb-2">限制处理权</h4>
                  <p className="text-sm">在某些情况下，您有权限制我们对您个人信息的处理。</p>
                </div>
                
                <div className={`p-4 rounded-lg ${isDark ? 'bg-gray-700' : 'bg-gray-50'}`}>
                  <h4 className="font-bold mb-2">数据可携权</h4>
                  <p className="text-sm">您有权以结构化、常用和机器可读的格式接收您的个人信息，并有权将这些数据传输给另一个数据控制者。</p>
                </div>
                
                <div className={`p-4 rounded-lg ${isDark ? 'bg-gray-700' : 'bg-gray-50'}`}>
                  <h4 className="font-bold mb-2">反对权</h4>
                  <p className="text-sm">您有权反对我们处理您的个人信息，特别是基于我们合法利益的处理。</p>
                </div>
              </div>
              
              <p className={`mt-6 ${isDark ? 'text-gray-300' : 'text-gray-700'} leading-relaxed`}>
                如果您想行使这些权利，请通过下面提供的联系方式与我们联系。我们将在一个月内回应您的请求。
              </p>
            </div>
            
            <div className="mb-12">
              <div className="flex items-center mb-6">
                <div className={`p-3 rounded-full mr-4 ${isDark ? 'bg-gray-700' : 'bg-blue-100'}`}>
                  <AlertTriangle className={`h-6 w-6 ${isDark ? 'text-blue-400' : 'text-blue-600'}`} />
                </div>
                <h3 className="text-2xl font-bold">Cookie政策</h3>
              </div>
              
              <p className={`mb-6 ${isDark ? 'text-gray-300' : 'text-gray-700'} leading-relaxed`}>
                我们使用Cookie和类似技术来增强您的用户体验，分析我们网站的使用情况，并提供个性化内容。
              </p>
              
              <div className={`p-6 rounded-lg mb-6 ${isDark ? 'bg-gray-700' : 'bg-gray-50'}`}>
                <h4 className="font-bold text-lg mb-4">我们使用的Cookie类型</h4>
                <ul className="space-y-3">
                  <li className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-blue-500 mt-0.5 mr-2 flex-shrink-0" />
                    <div>
                      <span className="font-medium">必要Cookie：</span>
                      <p className="mt-1 text-sm">这些Cookie对于网站的正常运行是必需的，不能在我们的系统中关闭。</p>
                    </div>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-blue-500 mt-0.5 mr-2 flex-shrink-0" />
                    <div>
                      <span className="font-medium">性能Cookie：</span>
                      <p className="mt-1 text-sm">这些Cookie允许我们计算访问量和流量来源，以便衡量和改进我们网站的性能。</p>
                    </div>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-blue-500 mt-0.5 mr-2 flex-shrink-0" />
                    <div>
                      <span className="font-medium">功能Cookie：</span>
                      <p className="mt-1 text-sm">这些Cookie使网站能够提供增强的功能和个性化。</p>
                    </div>
                  </li>
                </ul>
              </div>
              
              <p className={`${isDark ? 'text-gray-300' : 'text-gray-700'} leading-relaxed`}>
                您可以通过浏览器设置拒绝使用Cookie。请注意，如果您这样做，您可能无法使用我们网站的全部功能。
              </p>
            </div>
            
            <div>
              <div className="flex items-center mb-6">
                <div className={`p-3 rounded-full mr-4 ${isDark ? 'bg-gray-700' : 'bg-blue-100'}`}>
                  <Mail className={`h-6 w-6 ${isDark ? 'text-blue-400' : 'text-blue-600'}`} />
                </div>
                <h3 className="text-2xl font-bold">联系我们</h3>
              </div>
              
              <p className={`mb-6 ${isDark ? 'text-gray-300' : 'text-gray-700'} leading-relaxed`}>
                如果您对本隐私政策有任何问题或疑虑，或者想行使您的数据主体权利，请随时与我们联系：
              </p>
              
              <div className={`p-6 rounded-lg ${isDark ? 'bg-gray-700' : 'bg-gray-50'}`}>
                <div className="space-y-4">
                  <div className="flex items-center">
                    <Mail className="h-5 w-5 text-blue-500 mr-3 flex-shrink-0" />
                    <a 
                      href="mailto:privacy@devblog.com" 
                      className="hover:text-blue-500 transition-colors"
                    >
                      privacy@devblog.com
                    </a>
                  </div>
                </div>
              </div>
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

export default Privacy;