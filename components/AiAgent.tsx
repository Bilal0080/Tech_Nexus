import React, { useState, useRef, useEffect } from 'react';
import { Send, Bot, User, Code, AlertCircle, Loader2, CheckSquare, ArrowRight } from 'lucide-react';
import { generateAiResponse } from '../services/gemini';
import { ChatMessage } from '../types';

const AiAgent: React.FC = () => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      role: 'model',
      content: "Hello! I'm your Azure-powered AI Dev Assistant. I can help you generate code, deploy React apps, debug API limit errors, or suggest project tasks. How can I assist you today?",
      timestamp: Date.now()
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = async () => {
    if (!inputValue.trim()) return;

    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      content: inputValue,
      timestamp: Date.now()
    };

    setMessages(prev => [...prev, userMsg]);
    setInputValue('');
    setIsLoading(true);

    try {
      const response = await generateAiResponse(messages, userMsg.content);
      
      const botMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: 'model',
        content: response.text,
        taskSuggestion: response.taskSuggestion,
        timestamp: Date.now()
      };
      
      setMessages(prev => [...prev, botMsg]);
    } catch (error: any) {
      const errorMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: 'model',
        content: error.message || "An unexpected error occurred.",
        timestamp: Date.now(),
        isError: true
      };
      setMessages(prev => [...prev, errorMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <div className="flex flex-col h-[calc(100vh-100px)] max-w-5xl mx-auto p-4 md:p-6">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Bot className="text-azure-500 dark:text-azure-400" /> AI Software Agent
          </h2>
          <p className="text-slate-600 dark:text-slate-400 text-sm">Powered by Gemini 2.5 & Azure Infrastructure</p>
        </div>
      </div>

      <div className="flex-1 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden flex flex-col shadow-sm dark:shadow-none">
        {/* Chat Area */}
        <div className="flex-1 overflow-y-auto p-4 space-y-6 scrollbar-thin">
          {messages.map((msg) => (
            <div 
              key={msg.id} 
              className={`flex items-start gap-3 ${msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}
            >
              <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                msg.role === 'user' ? 'bg-azure-500' : 'bg-slate-100 dark:bg-slate-700'
              }`}>
                {msg.role === 'user' ? <User size={16} className="text-white" /> : <Code size={16} className="text-slate-600 dark:text-slate-200" />}
              </div>
              
              <div className={`max-w-[80%] rounded-2xl p-4 ${
                msg.role === 'user' 
                  ? 'bg-azure-500 text-white rounded-tr-none' 
                  : msg.isError 
                    ? 'bg-red-50 dark:bg-red-500/10 border border-red-200 dark:border-red-500/50 text-red-700 dark:text-red-200 rounded-tl-none'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 rounded-tl-none'
              }`}>
                <div className="whitespace-pre-wrap font-sans text-sm leading-relaxed">
                  {msg.isError && (
                    <div className="flex items-center gap-2 mb-2 font-bold text-red-600 dark:text-red-400">
                      <AlertCircle size={16} /> Error
                    </div>
                  )}
                  {msg.content}

                  {msg.taskSuggestion && (
                    <div className="mt-4 bg-white dark:bg-slate-950 rounded-xl border border-slate-200 dark:border-slate-700 p-4 shadow-sm">
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-2">
                          <CheckSquare className="text-azure-500 w-5 h-5" />
                          <span className="font-semibold text-slate-900 dark:text-white">Task Suggestion</span>
                        </div>
                        <span className={`text-xs px-2 py-1 rounded-full border ${
                          msg.taskSuggestion.priority === 'High' 
                            ? 'bg-red-50 text-red-600 border-red-200 dark:bg-red-900/20 dark:border-red-800' 
                            : msg.taskSuggestion.priority === 'Medium'
                            ? 'bg-orange-50 text-orange-600 border-orange-200 dark:bg-orange-900/20 dark:border-orange-800'
                            : 'bg-green-50 text-green-600 border-green-200 dark:bg-green-900/20 dark:border-green-800'
                        }`}>
                          {msg.taskSuggestion.priority} Priority
                        </span>
                      </div>
                      <h4 className="text-md font-bold text-slate-800 dark:text-slate-100 mb-1">{msg.taskSuggestion.title}</h4>
                      <p className="text-sm text-slate-600 dark:text-slate-400 mb-4">{msg.taskSuggestion.description}</p>
                      <button className="w-full py-2 bg-slate-50 dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 rounded-lg text-xs font-medium transition-colors flex items-center justify-center gap-2 border border-slate-200 dark:border-slate-700">
                        Add to Task Board <ArrowRight size={12} />
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
          {isLoading && (
            <div className="flex items-start gap-3">
               <div className="w-8 h-8 rounded-full bg-slate-100 dark:bg-slate-700 flex items-center justify-center flex-shrink-0">
                  <Bot size={16} className="animate-pulse text-slate-600 dark:text-slate-200" />
               </div>
               <div className="bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 rounded-2xl rounded-tl-none p-4 flex items-center gap-2">
                  <Loader2 className="animate-spin w-4 h-4" />
                  <span className="text-sm">Processing request...</span>
               </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Input Area */}
        <div className="p-4 bg-slate-50 dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800">
          <div className="relative">
            <textarea
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Ask about app development, fix errors, or 'create a task for update homepage'..."
              className="w-full bg-white dark:bg-slate-800 text-slate-900 dark:text-white rounded-xl pl-4 pr-12 py-3 focus:outline-none focus:ring-2 focus:ring-azure-500 border border-slate-200 dark:border-slate-700 resize-none h-14"
            />
            <button 
              onClick={handleSendMessage}
              disabled={isLoading || !inputValue.trim()}
              className="absolute right-2 top-2 p-2 bg-azure-500 hover:bg-azure-600 dark:hover:bg-azure-400 text-white rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Send size={18} />
            </button>
          </div>
          <p className="text-center text-xs text-slate-500 dark:text-slate-600 mt-2">
            AI can make mistakes. Review generated code before deployment.
          </p>
        </div>
      </div>
    </div>
  );
};

export default AiAgent;