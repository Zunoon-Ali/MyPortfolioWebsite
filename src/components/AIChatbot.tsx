import React, { useState, useRef, useEffect } from 'react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { FaWhatsapp } from 'react-icons/fa6';
import { FiTerminal, FiSend, FiX, FiCornerDownLeft, FiExternalLink } from 'react-icons/fi';

interface Message {
  id: string;
  sender: 'ai' | 'user';
  command?: string;
  text: string;
  time: string;
  links?: { label: string; url: string; isWhatsApp?: boolean }[];
}

const INITIAL_MESSAGES: Message[] = [
  {
    id: 'msg-1',
    sender: 'ai',
    text: "Welcome to Zunoon Ali terminal system. Type a command or ask in simple English about his technical experience, projects like WellWest ERP, education at SZABIST, or how to contact him.",
    time: '12:00',
    links: [
      {
        label: 'Chat on WhatsApp',
        url: PERSONAL_INFO.whatsappUrl || 'https://wa.me/923181295499',
        isWhatsApp: true,
      },
    ],
  },
];

const QUICK_COMMANDS = [
  'cat projects.txt',
  'cat education.txt',
  'cat experience.txt',
  'cat tech-stack.txt',
  'cat contact.txt',
];

export const AIChatbot: React.FC = () => {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [messages, setMessages] = useState<Message[]>(INITIAL_MESSAGES);
  const [inputValue, setInputValue] = useState<string>('');
  const [isTyping, setIsTyping] = useState<boolean>(false);
  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isOpen]);

  // Precise, accurate answers in clean simple English without special characters
  const generateAnswer = (question: string): { text: string; links?: Message['links'] } => {
    const q = question.toLowerCase();

    if (q.includes('project') || q.includes('work') || q.includes('built') || q.includes('projects.txt')) {
      return {
        text: "Zunoon has built four major production systems. First is WellWest ERP, an enterprise operations and inventory platform with role-based access control and invoice automation. Second is NovaHub POS, a retail sales and inventory system with real-time stock sync. Third is Kovee CRM, a client pipeline and lead tracking system. Fourth is OpeningHearts, a humanitarian donation platform with secure Stripe webhooks. You can view complete case studies in the Selected Work section.",
        links: [
          { label: 'View Flagship Systems', url: '#systems-showcase' },
          { label: 'Explore Project Grid', url: '#work' },
        ],
      };
    }

    if (q.includes('erp') || q.includes('wellwest')) {
      return {
        text: "WellWest ERP is an enterprise inventory and operations platform. It replaced manual spreadsheets with centralized multi-role access for administrators, warehouse operators, and accountants. It uses PostgreSQL transactional locks to prevent stock discrepancies and delivers fast reporting through a stateless Laravel REST API and Next.js interface.",
        links: [{ label: 'Inspect WellWest Case Study', url: '#systems-showcase' }],
      };
    }

    if (q.includes('education') || q.includes('study') || q.includes('university') || q.includes('szabist') || q.includes('education.txt')) {
      return {
        text: "Zunoon is currently pursuing his Bachelor of Science in Computer Science (BSCS) at SZABIST Clifton, Karachi. He is currently in his 7th semester, studying software engineering architectures, database systems, and distributed networks.",
        links: [{ label: 'View Credentials Section', url: '#about' }],
      };
    }

    if (q.includes('experience') || q.includes('intern') || q.includes('apex') || q.includes('job') || q.includes('experience.txt')) {
      return {
        text: "Zunoon completed a 6-month software developer internship at Apex Tech. During this time, he worked on production Laravel REST APIs, designed normalized relational database schemas, and built role-based access control systems.",
        links: [{ label: 'Read Full About Section', url: '#about' }],
      };
    }

    if (q.includes('stack') || q.includes('tech') || q.includes('language') || q.includes('laravel') || q.includes('react') || q.includes('tech-stack.txt')) {
      return {
        text: "For backend engineering, Zunoon specializes in Laravel 11, PHP 8.3, REST APIs, Redis queues, and relational databases including PostgreSQL and MySQL. For frontend development, he builds with React 19, Next.js 15, TypeScript, and Tailwind CSS. He also writes Python scripts for automation pipelines.",
        links: [{ label: 'View Technology Stack', url: '#stack' }],
      };
    }

    if (q.includes('contact') || q.includes('phone') || q.includes('whatsapp') || q.includes('hire') || q.includes('email') || q.includes('contact.txt')) {
      return {
        text: "You can reach Zunoon directly on WhatsApp at +92 318 1295499. You can also email him at zunnoon2006@gmail.com, view his code on GitHub at github.com/Zunoon-Ali, or connect on LinkedIn at linkedin.com/in/muhammad-zunoon-ali. He responds within 24 hours.",
        links: [
          {
            label: 'Open WhatsApp Chat',
            url: PERSONAL_INFO.whatsappUrl || 'https://wa.me/923181295499',
            isWhatsApp: true,
          },
          { label: 'Submit Project Inquiry Form', url: '#contact' },
        ],
      };
    }

    if (q.includes('help')) {
      return {
        text: "Available commands: cat projects.txt, cat education.txt, cat experience.txt, cat tech-stack.txt, cat contact.txt, or you can ask any question in plain English.",
      };
    }

    return {
      text: "Zunoon Ali is a full-stack software developer who builds web applications and business systems using Laravel, React, Next.js, and Python. He is available for freelance projects and software engineering roles.",
      links: [
        {
          label: 'Chat on WhatsApp',
          url: PERSONAL_INFO.whatsappUrl || 'https://wa.me/923181295499',
          isWhatsApp: true,
        },
        { label: 'Start Project Inquiry', url: '#contact' },
      ],
    };
  };

  const handleSend = (textToSend?: string) => {
    const raw = textToSend || inputValue;
    if (!raw.trim()) return;

    const userMsg: Message = {
      id: `msg-${Date.now()}`,
      sender: 'user',
      text: raw,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMsg]);
    if (!textToSend) setInputValue('');
    setIsTyping(true);

    setTimeout(() => {
      const answer = generateAnswer(raw);
      const aiMsg: Message = {
        id: `msg-${Date.now() + 1}`,
        sender: 'ai',
        text: answer.text,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        links: answer.links,
      };
      setMessages((prev) => [...prev, aiMsg]);
      setIsTyping(false);
    }, 450);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleSend();
    }
  };

  return (
    <>
      {/* Floating Linux Terminal Launch Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="ai-chat-launcher"
        aria-label="Open Linux Developer Terminal"
      >
        <div className="ai-launcher-inner flex items-center gap-xs">
          <FiTerminal className="text-lg text-emerald-400" />
          <span className="ai-launcher-pulse" />
        </div>
        <span className="ai-launcher-text mono text-xs">TERMINAL</span>
      </button>

      {/* Linux Environment Terminal Window */}
      {isOpen && (
        <div className="ai-chat-window linux-terminal-window">
          {/* Linux Window Titlebar with 3 Control Dots */}
          <div className="linux-titlebar flex items-center justify-between px-md py-sm bg-[#13141a] border-b border-white/10 select-none">
            <div className="flex items-center gap-xs">
              <span className="w-3 h-3 rounded-full bg-[#ff5f56] inline-block" />
              <span className="w-3 h-3 rounded-full bg-[#ffbd2e] inline-block" />
              <span className="w-3 h-3 rounded-full bg-[#27c93f] inline-block" />
              <span className="mono text-xs text-white/70 ml-sm font-medium">
                zunoon@dev-kernel:~ (bash)
              </span>
            </div>

            <button
              onClick={() => setIsOpen(false)}
              className="text-white/50 hover:text-white transition-colors p-1"
              aria-label="Close Terminal"
            >
              <FiX className="text-base" />
            </button>
          </div>

          {/* Quick Command Chips */}
          <div className="linux-command-chips px-md py-xs bg-[#0f1015] border-b border-white/5 flex gap-xs overflow-x-auto">
            {QUICK_COMMANDS.map((cmd) => (
              <button
                key={cmd}
                onClick={() => handleSend(cmd)}
                className="mono text-[11px] text-emerald-400 bg-white/[0.04] border border-white/10 px-2 py-1 rounded hover:bg-emerald-500/10 transition-colors whitespace-nowrap"
              >
                $ {cmd}
              </button>
            ))}
          </div>

          {/* Terminal Output Stream */}
          <div className="ai-messages-wrap linux-terminal-body p-md bg-[#0a0b0e]">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`ai-message-row ${msg.sender === 'user' ? 'user-row' : 'ai-row'} mb-md`}
              >
                {msg.sender === 'user' ? (
                  <div className="mono text-xs sm:text-sm text-cyan-300 flex items-start gap-xs">
                    <span className="text-emerald-400 font-bold shrink-0">user@guest:~$</span>
                    <span>{msg.text}</span>
                  </div>
                ) : (
                  <div className="linux-response-box">
                    <div className="flex items-center gap-xs mb-xs">
                      <span className="mono text-[11px] text-emerald-400 font-semibold">
                        [KERNEL OUTPUT // 200 OK]
                      </span>
                      <span className="mono text-[10px] text-white/40">{msg.time}</span>
                    </div>

                    <p className="mono text-xs sm:text-sm text-white/90 leading-relaxed m-0 whitespace-pre-wrap">
                      {msg.text}
                    </p>

                    {/* Action Links */}
                    {msg.links && msg.links.length > 0 && (
                      <div className="flex flex-wrap gap-xs mt-sm pt-xs border-t border-white/10">
                        {msg.links.map((lnk, i) => (
                          <a
                            key={i}
                            href={lnk.url}
                            target={lnk.url.startsWith('http') ? '_blank' : undefined}
                            rel={lnk.url.startsWith('http') ? 'noopener noreferrer' : undefined}
                            className={`mono text-xs px-2.5 py-1 rounded flex items-center gap-xs font-medium transition-colors ${
                              lnk.isWhatsApp
                                ? 'bg-emerald-500/20 text-emerald-300 hover:bg-emerald-500/30'
                                : 'bg-white/10 text-white hover:bg-white/20'
                            }`}
                          >
                            {lnk.isWhatsApp ? (
                              <FaWhatsapp className="text-xs" />
                            ) : (
                              <FiExternalLink className="text-xs" />
                            )}
                            <span>{lnk.label}</span>
                          </a>
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </div>
            ))}

            {isTyping && (
              <div className="mono text-xs text-emerald-400 flex items-center gap-xs">
                <span>executing command...</span>
                <span className="terminal-cursor">▋</span>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Terminal Command Input */}
          <div className="linux-terminal-input-bar flex items-center gap-xs px-md py-sm bg-[#13141a] border-t border-white/10">
            <span className="mono text-xs text-emerald-400 font-bold shrink-0">
              user@dev:~$
            </span>
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="type question in simple english..."
              className="mono text-xs sm:text-sm bg-transparent border-none text-white outline-none flex-1 placeholder-white/30"
              aria-label="Terminal command input"
            />
            <button
              onClick={() => handleSend()}
              className="btn-send-command p-1.5 rounded text-emerald-400 hover:bg-white/10 transition-colors"
              aria-label="Execute command"
            >
              <FiCornerDownLeft className="text-base" />
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default AIChatbot;
