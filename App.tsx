import React, { useState, useEffect } from 'react';
import { 
  Menu, 
  X, 
  Cpu, 
  Layout, 
  Github, 
  Linkedin, 
  Twitter, 
  Facebook, 
  Instagram, 
  Terminal, 
  Code2,
  Rocket,
  Sun,
  Moon,
  BookOpen,
  Trophy,
  ExternalLink,
  ArrowRight,
  Plus,
  Loader2,
  Clipboard,
  Check
} from 'lucide-react';
import Dashboard from './components/Dashboard';
import AiAgent from './components/AiAgent';
import { generateAiResponse } from './services/gemini';
import { ViewState, ServiceItem } from './types';

const SERVICES: ServiceItem[] = [
  {
    id: 'app-dev',
    title: 'App Development',
    description: 'Custom React Native and IOS/Android solutions built with scalability in mind using Azure Mobile Apps.',
    icon: 'cpu'
  },
  {
    id: 'web-builder',
    title: 'Website Builder',
    description: 'Drag-and-drop interfaces powered by AI to construct professional portfolios in minutes.',
    icon: 'globe'
  },
  {
    id: 'ai-tools',
    title: 'AI Tools Suite',
    description: 'Access generative AI models for text, image, and code generation via our robust API gateway.',
    icon: 'code'
  },
  {
    id: 'azure-deploy',
    title: 'Microsoft App Deploy',
    description: 'Seamless CI/CD pipelines integrated with GitHub Actions and Azure App Service.',
    icon: 'cloud'
  },
  {
    id: 'humanoid-textbook',
    title: 'Physical Humanoid Textbook',
    description: 'Comprehensive technical documentation and educational resources for humanoid robotics integration.',
    icon: 'book'
  }
];

const DEVPOST_PROJECTS = [
  {
    id: 'dp1',
    title: 'AzureGuard AI',
    description: 'An autonomous cloud security agent that monitors Azure resources for compliance violations and auto-remediates them using Logic Apps.',
    tags: ['Azure', 'AI Security', 'Automation'],
    image: 'from-blue-600 to-cyan-500',
    award: '1st Place @ Azure Hack'
  },
  {
    id: 'dp2',
    title: 'HealthLens',
    description: 'Mobile diagnostic tool utilizing Gemini 1.5 Vision to analyze skin conditions and suggest over-the-counter treatments via a React Native interface.',
    tags: ['Gemini', 'Healthcare', 'Mobile'],
    image: 'from-emerald-500 to-teal-500',
    award: 'Best Health Tech'
  },
  {
    id: 'dp3',
    title: 'UrbanFlow',
    description: 'Smart city traffic management system built on Azure IoT Hub and Digital Twins to optimize traffic light timings based on real-time data.',
    tags: ['IoT', 'Smart City', 'Big Data'],
    image: 'from-orange-500 to-red-500',
    award: 'Global Finalist'
  },
  {
    id: 'dp4',
    title: 'VoiceSync Translator',
    description: 'Real-time bidirectional voice translation app powered by Azure Speech Services and Gemini. Features offline mode and accent detection for travelers.',
    tags: ['Azure Speech', 'React Native', 'Accessibility'],
    image: 'from-pink-500 to-rose-500',
    award: 'Community Choice'
  }
];

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<ViewState>(ViewState.HOME);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  // Default to dark mode to match original design, but allow toggling
  const [theme, setTheme] = useState<'light' | 'dark'>('dark');
  
  // Submission Modal State
  const [showSubmissionModal, setShowSubmissionModal] = useState(false);
  const [submissionData, setSubmissionData] = useState({ name: '', techs: '', problem: '' });
  const [isGeneratingSubmission, setIsGeneratingSubmission] = useState(false);
  const [submissionResult, setSubmissionResult] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'dark' ? 'light' : 'dark');
  };

  const navigateTo = (view: ViewState) => {
    setCurrentView(view);
    setIsMobileMenuOpen(false);
  };

  const handleGenerateDescription = async () => {
    if (!submissionData.name || !submissionData.techs) return;
    
    setIsGeneratingSubmission(true);
    setSubmissionResult(null);

    try {
      // Construct a prompt that will trigger the 'generateProjectDescription' tool in services/gemini.ts
      const prompt = `I need to submit a project to Devpost. Please generate a project description for a project called "${submissionData.name}". 
      Technologies used: ${submissionData.techs}. 
      The problem it solves is: ${submissionData.problem || 'Not specified'}.
      Use the generateProjectDescription tool.`;

      const response = await generateAiResponse([], prompt);
      setSubmissionResult(response.text);
    } catch (error: any) {
      console.error("Submission generation failed:", error);
      setSubmissionResult("Failed to generate description. Please check your API key and try again.");
    } finally {
      setIsGeneratingSubmission(false);
    }
  };

  const handleCopyResult = () => {
    if (submissionResult) {
      navigator.clipboard.writeText(submissionResult);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const closeSubmissionModal = () => {
    setShowSubmissionModal(false);
    setSubmissionResult(null);
    setSubmissionData({ name: '', techs: '', problem: '' });
  };

  const renderContent = () => {
    switch (currentView) {
      case ViewState.DASHBOARD:
        return <Dashboard isDarkMode={theme === 'dark'} />;
      case ViewState.AI_AGENT:
        return <AiAgent />;
      case ViewState.LOGIN:
        return (
            <div className="flex items-center justify-center min-h-[60vh]">
                <div className="bg-white dark:bg-slate-800 p-8 rounded-2xl border border-slate-200 dark:border-slate-700 w-full max-w-md text-center shadow-xl dark:shadow-none">
                    <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">Client Login</h2>
                    <p className="text-slate-600 dark:text-slate-400 mb-6">Access your Azure credits and Project Dashboard.</p>
                    <button 
                        onClick={() => navigateTo(ViewState.DASHBOARD)}
                        className="w-full bg-azure-500 hover:bg-azure-600 dark:hover:bg-azure-400 text-white font-bold py-3 px-6 rounded-lg transition-colors"
                    >
                        Sign In with Microsoft
                    </button>
                    <p className="mt-4 text-sm text-slate-500">Don't have an account? <span className="text-azure-500 dark:text-azure-400 cursor-pointer font-medium">Sign Up</span></p>
                </div>
            </div>
        );
      default:
        return (
          <div className="animate-fade-in">
            {/* Hero Section */}
            <section className="relative py-20 px-6 max-w-7xl mx-auto flex flex-col items-center text-center">
              <div className="absolute inset-0 bg-gradient-to-r from-azure-500/10 to-purple-500/10 dark:from-azure-500/20 dark:to-purple-500/20 blur-3xl -z-10 rounded-full opacity-50"></div>
              <span className="inline-block py-1 px-3 rounded-full bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-azure-600 dark:text-azure-400 text-sm font-medium mb-6">
                Now with Gemini 2.5 Support
              </span>
              <h1 className="text-5xl md:text-7xl font-bold text-slate-900 dark:text-white tracking-tight mb-6">
                Build the Future with <span className="text-transparent bg-clip-text bg-gradient-to-r from-azure-500 to-purple-500 dark:from-azure-400 dark:to-purple-400">AI & Cloud</span>
              </h1>
              <p className="text-xl text-slate-600 dark:text-slate-400 max-w-2xl mb-10">
                Leverage your Azure credits to deploy enterprise-grade applications. 
                Our AI agents handle the code, while you focus on the vision.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <button 
                  onClick={() => navigateTo(ViewState.AI_AGENT)}
                  className="bg-azure-500 hover:bg-azure-600 dark:hover:bg-azure-400 text-white text-lg font-semibold py-3 px-8 rounded-lg transition-all shadow-lg shadow-azure-500/25 flex items-center justify-center"
                >
                  <Rocket className="mr-2 w-5 h-5" /> Try AI Agent
                </button>
                <button 
                  onClick={() => navigateTo(ViewState.LOGIN)}
                  className="bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 text-slate-900 dark:text-white text-lg font-semibold py-3 px-8 rounded-lg border border-slate-200 dark:border-slate-700 transition-all flex items-center justify-center"
                >
                  Client Portal
                </button>
              </div>
            </section>

            {/* Services Grid */}
            <section className="py-20 px-6 max-w-7xl mx-auto">
              <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-12 text-center">Our Core Services</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                {SERVICES.map((service) => (
                  <div key={service.id} className="bg-white dark:bg-slate-900/50 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 hover:border-azure-500/50 transition-all group shadow-sm dark:shadow-none">
                    <div className="relative w-12 h-12 bg-slate-100 dark:bg-slate-800 rounded-lg flex items-center justify-center mb-4 group-hover:bg-azure-500/10 transition-colors group/icon">
                      
                      {/* Tooltip */}
                      <div className="absolute -top-10 left-1/2 -translate-x-1/2 bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-xs font-semibold py-1.5 px-3 rounded-md opacity-0 group-hover/icon:opacity-100 transition-opacity duration-200 whitespace-nowrap pointer-events-none z-10 shadow-lg">
                        {service.title}
                        <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-2 h-2 bg-slate-900 dark:bg-white rotate-45"></div>
                      </div>

                      {service.icon === 'code' && <Code2 className="text-azure-500 dark:text-azure-400" />}
                      {service.icon === 'cpu' && <Cpu className="text-azure-500 dark:text-azure-400" />}
                      {service.icon === 'globe' && <Layout className="text-azure-500 dark:text-azure-400" />}
                      {service.icon === 'cloud' && <Terminal className="text-azure-500 dark:text-azure-400" />}
                      {service.icon === 'book' && <BookOpen className="text-azure-500 dark:text-azure-400" />}
                    </div>
                    <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">{service.title}</h3>
                    <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">{service.description}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* Devpost Projects Section */}
            <section className="py-20 px-6 max-w-7xl mx-auto border-t border-slate-200 dark:border-slate-800">
              <div className="flex flex-col md:flex-row justify-between items-end mb-12">
                <div>
                  <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-4">Featured Devpost Projects</h2>
                  <p className="text-slate-600 dark:text-slate-400 max-w-2xl">
                    Explore our award-winning hackathon submissions and open-source contributions.
                  </p>
                </div>
                <div className="flex flex-col md:flex-row gap-4 mt-6 md:mt-0">
                  <button 
                    onClick={() => setShowSubmissionModal(true)}
                    className="flex items-center justify-center gap-2 bg-azure-500 hover:bg-azure-600 dark:hover:bg-azure-400 text-white font-semibold py-2 px-5 rounded-lg transition-all shadow-md shadow-azure-500/20"
                  >
                    <Plus size={18} /> Submit to Devpost
                  </button>
                  <a href="https://devpost.com" target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2 text-slate-600 dark:text-slate-300 font-semibold hover:text-azure-600 dark:hover:text-azure-400 transition-colors py-2 px-3">
                    View All <ExternalLink size={16} />
                  </a>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {DEVPOST_PROJECTS.map((project) => (
                  <div key={project.id} className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden hover:shadow-xl transition-all group hover:-translate-y-1">
                    {/* Project Image/Gradient */}
                    <div className={`h-48 bg-gradient-to-br ${project.image} relative p-6 flex flex-col justify-end`}>
                        <div className="absolute top-4 right-4 bg-white/20 backdrop-blur-md p-2 rounded-lg border border-white/10">
                            <Trophy className="text-white w-5 h-5" />
                        </div>
                        <h3 className="text-white text-2xl font-bold shadow-black/10 drop-shadow-md leading-tight">{project.title}</h3>
                    </div>
                    
                    <div className="p-6">
                        <div className="flex flex-wrap gap-2 mb-4">
                            {project.tags.map(tag => (
                                <span key={tag} className="text-xs font-medium px-2.5 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                                    {tag}
                                </span>
                            ))}
                        </div>
                        <div className="mb-6">
                          <span className="text-xs font-semibold text-azure-600 dark:text-azure-400 uppercase tracking-wide mb-2 block">{project.award}</span>
                          <p className="text-slate-600 dark:text-slate-400 line-clamp-3 text-sm">
                              {project.description}
                          </p>
                        </div>
                        <a href="https://devpost.com" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-sm font-semibold text-slate-900 dark:text-white hover:text-azure-600 dark:hover:text-azure-400 group-hover:gap-3 transition-all">
                            View Project <ArrowRight size={16} />
                        </a>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-200 transition-colors duration-300">
      {/* Navigation */}
      <nav className="border-b border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-950/80 backdrop-blur-md sticky top-0 z-50 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div 
            onClick={() => navigateTo(ViewState.HOME)}
            className="text-2xl font-bold text-slate-900 dark:text-white flex items-center gap-2 cursor-pointer"
          >
            <div className="w-8 h-8 bg-gradient-to-br from-azure-500 to-purple-500 rounded-lg"></div>
            TechNexus
          </div>
          
          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-6">
            <button 
              onClick={() => navigateTo(ViewState.HOME)} 
              className={`text-sm font-medium transition-colors ${currentView === ViewState.HOME ? 'text-azure-600 dark:text-white' : 'text-slate-600 dark:text-slate-400 hover:text-azure-600 dark:hover:text-white'}`}
            >
              Home
            </button>
            <button 
              onClick={() => navigateTo(ViewState.AI_AGENT)} 
              className={`text-sm font-medium transition-colors ${currentView === ViewState.AI_AGENT ? 'text-azure-600 dark:text-white' : 'text-slate-600 dark:text-slate-400 hover:text-azure-600 dark:hover:text-white'}`}
            >
              AI Playground
            </button>
            <button 
              onClick={() => navigateTo(ViewState.DASHBOARD)} 
              className={`text-sm font-medium transition-colors ${currentView === ViewState.DASHBOARD ? 'text-azure-600 dark:text-white' : 'text-slate-600 dark:text-slate-400 hover:text-azure-600 dark:hover:text-white'}`}
            >
              Client Dashboard
            </button>
            
            <div className="h-6 w-px bg-slate-200 dark:bg-slate-800"></div>

            {/* Social Icons */}
            <div className="flex items-center space-x-3">
              <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white transition-colors" aria-label="GitHub">
                <Github size={18} />
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="text-slate-500 hover:text-blue-700 dark:text-slate-400 dark:hover:text-blue-400 transition-colors" aria-label="LinkedIn">
                <Linkedin size={18} />
              </a>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="text-slate-500 hover:text-blue-400 dark:text-slate-400 dark:hover:text-blue-400 transition-colors" aria-label="Twitter">
                <Twitter size={18} />
              </a>
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="text-slate-500 hover:text-blue-600 dark:text-slate-400 dark:hover:text-blue-500 transition-colors" aria-label="Facebook">
                <Facebook size={18} />
              </a>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="text-slate-500 hover:text-pink-600 dark:text-slate-400 dark:hover:text-pink-500 transition-colors" aria-label="Instagram">
                <Instagram size={18} />
              </a>
            </div>

            <div className="h-6 w-px bg-slate-200 dark:bg-slate-800"></div>

            <button 
              onClick={toggleTheme}
              className="p-2 text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full transition-colors"
              aria-label="Toggle Dark Mode"
            >
              {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
            </button>

            <button 
              onClick={() => navigateTo(ViewState.LOGIN)}
              className="bg-slate-900 dark:bg-white text-white dark:text-slate-950 px-4 py-2 rounded-lg font-semibold text-sm hover:bg-slate-800 dark:hover:bg-slate-200 transition-colors"
            >
              Sign In
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex items-center gap-4 md:hidden">
            <button 
                onClick={toggleTheme}
                className="p-2 text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full transition-colors"
            >
                {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
            </button>
            <button 
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors"
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden bg-white dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800 animate-fade-in">
            <div className="px-6 py-4 space-y-4">
              <button 
                onClick={() => navigateTo(ViewState.HOME)} 
                className="block w-full text-left text-sm font-medium text-slate-600 dark:text-slate-400 hover:text-azure-600 dark:hover:text-white"
              >
                Home
              </button>
              <button 
                onClick={() => navigateTo(ViewState.AI_AGENT)} 
                className="block w-full text-left text-sm font-medium text-slate-600 dark:text-slate-400 hover:text-azure-600 dark:hover:text-white"
              >
                AI Playground
              </button>
              <button 
                onClick={() => navigateTo(ViewState.DASHBOARD)} 
                className="block w-full text-left text-sm font-medium text-slate-600 dark:text-slate-400 hover:text-azure-600 dark:hover:text-white"
              >
                Client Dashboard
              </button>
               <button 
                onClick={() => navigateTo(ViewState.LOGIN)} 
                className="block w-full text-left text-sm font-medium text-slate-600 dark:text-slate-400 hover:text-azure-600 dark:hover:text-white"
              >
                Sign In
              </button>
            </div>
          </div>
        )}
      </nav>

      {/* Main Content */}
      <main className="flex-grow pt-6">
        {renderContent()}
      </main>

      {/* Footer */}
      <footer className="bg-white dark:bg-slate-950 border-t border-slate-200 dark:border-slate-800 py-12 px-6 transition-colors duration-300">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-slate-500 dark:text-slate-400 text-sm">
            © {new Date().getFullYear()} TechNexus Solutions. All rights reserved.
          </p>
          <div className="flex space-x-6">
            <a href="#" className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 text-sm transition-colors">Privacy Policy</a>
            <a href="#" className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 text-sm transition-colors">Terms of Service</a>
          </div>
        </div>
      </footer>

      {/* Devpost Submission Modal */}
      {showSubmissionModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-fade-in">
          <div className="bg-white dark:bg-slate-900 w-full max-w-lg rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 flex flex-col overflow-hidden max-h-[90vh]">
            <div className="p-6 border-b border-slate-200 dark:border-slate-800 flex justify-between items-center">
              <div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white">Devpost Project Generator</h3>
                <p className="text-sm text-slate-500 dark:text-slate-400">Generate a professional description for your submission.</p>
              </div>
              <button 
                onClick={closeSubmissionModal}
                className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors text-slate-500 dark:text-slate-400"
              >
                <X size={20} />
              </button>
            </div>

            <div className="p-6 overflow-y-auto">
              {!submissionResult ? (
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Project Name</label>
                    <input 
                      type="text" 
                      className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg px-4 py-2.5 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-azure-500 transition-all"
                      placeholder="e.g. EcoTracker AI"
                      value={submissionData.name}
                      onChange={(e) => setSubmissionData({...submissionData, name: e.target.value})}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Technologies Used</label>
                    <input 
                      type="text" 
                      className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg px-4 py-2.5 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-azure-500 transition-all"
                      placeholder="e.g. React Native, Azure Functions, Gemini API"
                      value={submissionData.techs}
                      onChange={(e) => setSubmissionData({...submissionData, techs: e.target.value})}
                    />
                    <p className="text-xs text-slate-500 mt-1">Separate technologies with commas.</p>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Problem Statement</label>
                    <textarea 
                      className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg px-4 py-2.5 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-azure-500 transition-all resize-none h-32"
                      placeholder="Describe the problem your project solves..."
                      value={submissionData.problem}
                      onChange={(e) => setSubmissionData({...submissionData, problem: e.target.value})}
                    />
                  </div>
                </div>
              ) : (
                <div className="bg-slate-50 dark:bg-slate-950 rounded-xl p-4 border border-slate-200 dark:border-slate-800 relative group">
                  <div className="absolute top-2 right-2">
                    <button 
                      onClick={handleCopyResult}
                      className="p-2 bg-white dark:bg-slate-800 rounded-lg shadow-sm border border-slate-200 dark:border-slate-700 text-slate-500 dark:text-slate-400 hover:text-azure-600 dark:hover:text-azure-400 transition-colors"
                      title="Copy to clipboard"
                    >
                      {copied ? <Check size={16} className="text-emerald-500" /> : <Clipboard size={16} />}
                    </button>
                  </div>
                  <pre className="whitespace-pre-wrap font-sans text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                    {submissionResult}
                  </pre>
                </div>
              )}
            </div>

            <div className="p-6 border-t border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/50 flex justify-end gap-3">
              {!submissionResult ? (
                <>
                  <button 
                    onClick={closeSubmissionModal}
                    className="px-5 py-2.5 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-800 rounded-lg text-sm font-medium transition-colors"
                  >
                    Cancel
                  </button>
                  <button 
                    onClick={handleGenerateDescription}
                    disabled={isGeneratingSubmission || !submissionData.name || !submissionData.techs}
                    className="px-5 py-2.5 bg-azure-500 hover:bg-azure-600 text-white rounded-lg text-sm font-bold transition-all flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-azure-500/20"
                  >
                    {isGeneratingSubmission ? (
                      <>
                        <Loader2 className="animate-spin w-4 h-4" /> Generating...
                      </>
                    ) : (
                      <>
                        <Rocket className="w-4 h-4" /> Generate Description
                      </>
                    )}
                  </button>
                </>
              ) : (
                <>
                  <button 
                    onClick={() => setSubmissionResult(null)}
                    className="px-5 py-2.5 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-800 rounded-lg text-sm font-medium transition-colors"
                  >
                    Back to Edit
                  </button>
                  <a 
                    href="https://devpost.com/software/new" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    onClick={closeSubmissionModal}
                    className="px-5 py-2.5 bg-azure-500 hover:bg-azure-600 text-white rounded-lg text-sm font-bold transition-all flex items-center gap-2 shadow-lg shadow-azure-500/20"
                  >
                    Go to Devpost <ExternalLink className="w-4 h-4" />
                  </a>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default App;