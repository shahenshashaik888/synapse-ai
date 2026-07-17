import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Send, Mic, Bot, User, ShieldCheck, AlertCircle } from 'lucide-react';
import { animations } from '../utils/animations';
import { api } from '../api/api';
import { useAppContext } from '../context/AppContext';

export default function MockInterview() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [isInitializing, setIsInitializing] = useState(false);
  const [questions, setQuestions] = useState([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [error, setError] = useState(null);

  const endOfMessagesRef = useRef(null);
  const { resumeFile } = useAppContext();
  const navigate = useNavigate();

  const scrollToBottom = () => {
    endOfMessagesRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  useEffect(() => {
    if (resumeFile && messages.length === 0 && !isInitializing) {
      initInterview();
    }
  }, [resumeFile]);

  const initInterview = async () => {
    setIsInitializing(true);
    setError(null);
    try {
      const res = await api.generateInterview(resumeFile);
      const data = res.questions || {};
      
      const generatedQuestions = [
        ...(data.technical_questions || []),
        ...(data.hr_questions || []),
        ...(data.project_questions || [])
      ];

      setQuestions(generatedQuestions);
      
      const firstQ = generatedQuestions[0] || "Hello. I have analyzed your profile. Shall we begin the interview?";
      
      setMessages([
        { role: 'ai', content: firstQ }
      ]);
    } catch (err) {
      console.error(err);
      setError("Failed to initialize interview engine. Please try again.");
    } finally {
      setIsInitializing(false);
    }
  };

  const handleSend = async () => {
    if (!input.trim()) return;
    
    const userMsg = input;
    setInput('');
    setMessages(prev => [...prev, { role: 'user', content: userMsg }]);
    
    setIsTyping(true);
    
    try {
      const evalRes = await api.evaluateAnswer(userMsg);
      const evalData = evalRes.result || {};
      
      const feedbackStr = Array.isArray(evalData.feedback) 
        ? evalData.feedback.join(' ') 
        : (evalData.feedback || "Answer logged.");

      setMessages(prev => [...prev, {
        role: 'ai', 
        content: "Score received. See evaluation below.",
        score: evalData.score || null,
        feedback: feedbackStr
      }]);

      // Queue the next question if available
      if (currentQuestionIndex + 1 < questions.length) {
        setTimeout(() => {
          setMessages(prev => [...prev, {
            role: 'ai',
            content: questions[currentQuestionIndex + 1]
          }]);
          setCurrentQuestionIndex(prev => prev + 1);
        }, 1500);
      } else {
        setTimeout(() => {
          setMessages(prev => [...prev, {
            role: 'ai',
            content: "That concludes our interview session. Your responses have been recorded."
          }]);
        }, 1500);
      }

    } catch (err) {
      console.error(err);
      setMessages(prev => [...prev, {
        role: 'ai',
        content: "I'm having trouble evaluating that right now due to a connection issue.",
        error: true
      }]);
    } finally {
      setIsTyping(false);
    }
  };

  if (!resumeFile) {
    return (
      <div className="flex flex-col items-center justify-center h-[70vh] text-center">
        <div className="w-20 h-20 rounded-full bg-white/5 flex items-center justify-center mb-6 border border-white/10">
          <AlertCircle className="w-10 h-10 text-white/40" />
        </div>
        <h2 className="text-2xl font-display font-bold mb-2">Resume Required</h2>
        <p className="text-white/50 mb-6 max-w-md">Please upload your resume first to generate personalized interview questions.</p>
        <button 
          onClick={() => navigate('/upload')}
          className="px-6 py-3 rounded-full bg-white text-black font-semibold hover:bg-white/90 transition-all"
        >
          Upload Resume
        </button>
      </div>
    );
  }

  if (isInitializing) {
    return (
      <div className="flex flex-col items-center justify-center h-[70vh] text-center">
        <div className="w-16 h-16 border-t-2 border-neon-blue rounded-full animate-spin mb-6" />
        <h2 className="text-2xl font-display font-bold mb-2 text-glow">Initializing Session</h2>
        <p className="text-white/50 mb-6 max-w-md animate-pulse">Generating context-aware interview vectors based on your profile...</p>
      </div>
    );
  }

  if (error && messages.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-[70vh] text-center">
        <div className="w-20 h-20 rounded-full bg-red-500/10 flex items-center justify-center mb-6 border border-red-500/30">
          <AlertCircle className="w-10 h-10 text-red-500" />
        </div>
        <h2 className="text-2xl font-display font-bold mb-2 text-red-400">Connection Failed</h2>
        <p className="text-white/50 mb-6 max-w-md">{error}</p>
        <button 
          onClick={initInterview}
          className="px-6 py-3 rounded-full bg-white/10 text-white font-semibold hover:bg-white/20 transition-all"
        >
          Retry
        </button>
      </div>
    );
  }

  return (
    <motion.div variants={animations.pageTransition} initial="initial" animate="animate" exit="exit" className="flex flex-col h-[calc(100vh-8rem)]">
      <header className="mb-6 flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-display font-bold mb-2">Simulated Interview</h1>
          <p className="text-white/60">Conversational AI evaluation for technical readiness.</p>
        </div>
        <div className="flex items-center gap-2 px-4 py-2 rounded-full glass-panel border-purple-glow/30">
          <ShieldCheck className="w-4 h-4 text-purple-glow" />
          <span className="text-sm font-medium text-purple-glow">Session Active</span>
        </div>
      </header>

      <div className="flex-1 glass-panel rounded-2xl flex flex-col overflow-hidden relative">
        {/* Chat Area */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          <AnimatePresence>
            {messages.map((msg, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className={`flex gap-4 ${msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}
              >
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                  msg.role === 'user' ? 'bg-white/10' : 'bg-neon-blue/20 border border-neon-blue/50 box-glow'
                }`}>
                  {msg.role === 'user' ? <User className="w-5 h-5 text-white/80" /> : <Bot className="w-5 h-5 text-neon-blue" />}
                </div>
                
                <div className={`max-w-[70%] ${msg.role === 'user' ? 'items-end' : 'items-start'} flex flex-col gap-2`}>
                  <div className={`p-4 rounded-2xl ${
                    msg.role === 'user' ? 'bg-white/10 rounded-tr-sm text-white/90' : 'bg-white/5 border border-white/10 rounded-tl-sm text-white/80'
                  }`}>
                    {msg.content}
                  </div>
                  
                  {msg.score && (
                    <motion.div 
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      className="glass-panel p-3 rounded-xl border-purple-glow/30 text-sm flex flex-col gap-1 w-full"
                    >
                      <div className="flex justify-between items-center text-purple-glow">
                        <span className="font-medium">Evaluation Score</span>
                        <span className="font-bold">{msg.score}/100</span>
                      </div>
                      <p className="text-white/50 text-xs">{msg.feedback}</p>
                    </motion.div>
                  )}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
          
          {isTyping && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex gap-4">
              <div className="w-10 h-10 rounded-xl bg-neon-blue/20 border border-neon-blue/50 flex items-center justify-center">
                <Bot className="w-5 h-5 text-neon-blue" />
              </div>
              <div className="bg-white/5 border border-white/10 p-4 rounded-2xl rounded-tl-sm flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-neon-blue animate-bounce" style={{ animationDelay: '0ms' }} />
                <div className="w-2 h-2 rounded-full bg-neon-blue animate-bounce" style={{ animationDelay: '150ms' }} />
                <div className="w-2 h-2 rounded-full bg-neon-blue animate-bounce" style={{ animationDelay: '300ms' }} />
              </div>
            </motion.div>
          )}
          <div ref={endOfMessagesRef} />
        </div>

        {/* Input Area */}
        <div className="p-4 border-t border-white/10 bg-black/20 backdrop-blur-md">
          <div className="flex gap-2 relative">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              placeholder="Type your response..."
              className="flex-1 bg-white/5 border border-white/10 rounded-xl py-3 pl-4 pr-12 focus:outline-none focus:border-neon-blue/50 focus:ring-1 focus:ring-neon-blue/50 text-white/90 placeholder-white/30 transition-all"
            />
            <button className="absolute right-14 top-1/2 -translate-y-1/2 text-white/40 hover:text-white transition-colors">
              <Mic className="w-5 h-5" />
            </button>
            <button 
              onClick={handleSend}
              disabled={!input.trim() || isTyping}
              className="bg-white text-black p-3 rounded-xl disabled:opacity-50 disabled:cursor-not-allowed hover:bg-white/90 transition-colors"
            >
              <Send className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
