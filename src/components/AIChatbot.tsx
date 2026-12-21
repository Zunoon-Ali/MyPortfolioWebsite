import React, { useState, useRef, useEffect, useMemo } from 'react';
import { FaWhatsapp } from 'react-icons/fa6';
import { FiTerminal, FiSend, FiX, FiCornerDownLeft, FiExternalLink, FiCpu, FiUser } from 'react-icons/fi';
import { usePortfolioContent } from './PortfolioContentProvider';


interface Message {
  id: string;
  sender: 'ai' | 'user';
  text: string;
  time: string;
  source?: 'assistant' | 'kernel';
  links?: { label: string; url: string; isWhatsApp?: boolean }[];
}

const INITIAL_MESSAGES: Message[] = [
  {
    id: 'msg-1',
    sender: 'ai',
    source: 'assistant',
    text: "Welcome! I’m Zunoon Ali’s portfolio assistant. Ask about my projects, experience, or the kind of software I build.",
    time: '12:00',
    links: [{ label: 'Quick Connect Form', url: '#contact' }],
  },
];

const QUICK_COMMANDS = [
  'cat projects.txt',
  'cat education.txt',
  'cat experience.txt',
  'cat tech-stack.txt',
  'cat contact.txt',
];

function cleanTerminalText(value: string) {
  return value
    .replace(/\[([^\]]+)\]\((?:https?:\/\/|mailto:)[^)]+\)/g, '$1')
    .replace(/\*\*(.*?)\*\*/g, '$1')
    .replace(/__(.*?)__/g, '$1')
    .replace(/`([^`]+)`/g, '$1')
    .replace(/(^|\s)\*([^*\n]+)\*(?=\s|$)/g, '$1$2')
    .replace(/^#{1,6}\s+/gm, '')
    .replace(/^\s*(?:[-*+]|\d+[.)])\s+/gm, '• ')
    .replace(/[\*_`]/g, '')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

// Context for the portfolio assistant
const SYSTEM_GUIDANCE = `You are Zunoon Ali's portfolio assistant. Use only the portfolio context supplied below as your source of truth. Answer the exact question, in the same language and script style the visitor used. For Roman Urdu, answer in natural Roman Urdu. Search all relevant sections, including projects, side projects, services, capabilities, education, experience, technology, FAQs, profile, contact, and availability. Explain project contribution, features, stack, or role only when the supplied records support it. For availability, distinguish general availability from a specific job opening. Never claim a specific vacancy, employment term, result, client, credential, rate, or metric unless it appears in the data. If the data is silent, say exactly what is missing and suggest the relevant contact route. Write clear, aligned short paragraphs with a useful label when needed. Do not use Markdown syntax, asterisks, hyphen bullets, tables, or raw URLs as decoration. Keep the answer focused and readable.`;

export const AIChatbot: React.FC = () => {
  const { personalInfo, featuredProjects, otherProjects, techStack, experience, education, capabilities, whatICanBuild, developmentApproach, faqs } = usePortfolioContent();
  const assistantContext = useMemo(() => `${SYSTEM_GUIDANCE}\n\nPROFILE\n${JSON.stringify(personalInfo)}\n\nEXPERIENCE\n${JSON.stringify(experience ?? [])}\n\nEDUCATION\n${JSON.stringify(education ?? [])}\n\nSERVICES\n${JSON.stringify(whatICanBuild)}\n\nCAPABILITIES\n${JSON.stringify(capabilities)}\n\nTECHNOLOGY\n${JSON.stringify(techStack)}\n\nFAQ\n${JSON.stringify(faqs ?? [])}\n\nFEATURED PROJECTS\n${JSON.stringify(featuredProjects)}\n\nOTHER PROJECTS\n${JSON.stringify(otherProjects)}\n\nDEVELOPMENT PROCESS\n${JSON.stringify(developmentApproach)}`, [personalInfo, featuredProjects, otherProjects, techStack, experience, education, capabilities, whatICanBuild, developmentApproach, faqs]);
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [messages, setMessages] = useState<Message[]>(INITIAL_MESSAGES);
  const [inputValue, setInputValue] = useState<string>('');
  const [isTyping, setIsTyping] = useState<boolean>(false);
  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  // Match the server-side limit so a short portfolio Q&A does not stop early.
  const messageTimestamps = useRef<number[]>([]);

  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isOpen]);

  // Context-aware intelligent fallback engine
  const generateContextualAnswer = (query: string): { text: string; links?: Message['links'] } => {
    const q = query.toLowerCase();

    if (q.includes('project') || q.includes('work') || q.includes('built') || q.includes('projects.txt') || q.includes('portfolio')) {
      return {
        text: featuredProjects.length ? `Selected projects:\n${featuredProjects.map((project) => `• ${project.title} — ${project.subtitle}`).join('\n')}` : 'Project details are not available right now.',
        links: [
          { label: 'View Flagship Systems', url: '#systems-showcase' },
          { label: 'Explore Project Grid', url: '#small-projects' },
        ],
      };
    }

    if (q.includes('erp') || q.includes('wellwest')) {
      const project = featuredProjects.find((item) => /wellwest/i.test(item.title));
      return {
        text: project ? `${project.title}: ${project.clientProblem}\n\n${project.solutionDelivered}\n\nStack: ${project.techStack.join(', ')}.` : 'There is no WellWest project record in the current portfolio data.',
        links: [{ label: 'Inspect WellWest Case Study', url: '#systems-showcase' }],
      };
    }

    if (q.includes('education') || q.includes('study') || q.includes('university') || q.includes('szabist') || q.includes('degree') || q.includes('education.txt')) {
      return {
        text: education?.length ? education.map((item) => `${item.degree} at ${item.institution} (${item.dates}).${item.summary ? ` ${item.summary}` : ''}`).join('\n') : 'Education details are not available right now.',
        links: [{ label: 'View Education Section', url: '#education' }],
      };
    }

    if (q.includes('experience') || q.includes('intern') || q.includes('apex') || q.includes('job') || q.includes('experience.txt')) {
      return {
        text: experience?.length ? experience.map((item) => `${item.role} · ${item.place} · ${item.dates}${item.summary ? ` — ${item.summary}` : ''}`).join('\n') : 'Experience details are not available right now.',
        links: [{ label: 'Read Full Credentials', url: '#about' }],
      };
    }

    if (q.includes('stack') || q.includes('tech') || q.includes('language') || q.includes('laravel') || q.includes('react') || q.includes('tech-stack.txt')) {
      return {
        text: `Technologies listed in the portfolio: ${techStack.map((item) => item.name).join(', ')}.`,
        links: [{ label: 'View Tech Stack Section', url: '#stack' }],
      };
    }

    if (q.includes('hire') || q.includes('rate') || q.includes('cost') || q.includes('price') || q.includes('contract') || q.includes('available') || q.includes('freelance')) {
      return {
        text: `${personalInfo.name}: ${personalInfo.availability}. ${personalInfo.statusNote || ''}`,
        links: [
          {
            label: 'Chat on WhatsApp',
            url: personalInfo.whatsappUrl || '#contact',
            isWhatsApp: true,
          },
          { label: 'Submit Project Inquiry', url: '#contact' },
        ],
      };
    }

    if (q.includes('contact') || q.includes('phone') || q.includes('whatsapp') || q.includes('email') || q.includes('contact.txt')) {
      return {
        text: `You can contact ${personalInfo.name} at ${personalInfo.email}. GitHub: ${personalInfo.githubUrl}. LinkedIn: ${personalInfo.linkedinUrl}.`,
        links: [
          {
            label: 'Open WhatsApp Chat',
            url: personalInfo.whatsappUrl || '#contact',
            isWhatsApp: true,
          },
          { label: 'Go to Contact Section', url: '#contact' },
        ],
      };
    }

    if (q.includes('friend') || q.includes('hello') || q.includes('hi') || q.includes('hey') || q.includes('connect')) {
      return {
        text: `Hey there! Great to meet you. Zunoon is always happy to connect with fellow software engineers, students, entrepreneurs, and friends in the tech community.
Feel free to ask any questions about programming, tech stacks, university life at SZABIST, or drop a line via the Quick Connect form!`,
        links: [
          { label: 'Quick Connect Form', url: '#contact' },
          {
            label: 'Say Hello on WhatsApp',
            url: personalInfo.whatsappUrl || '#contact',
            isWhatsApp: true,
          },
        ],
      };
    }

    return {
      text: `${personalInfo.name} is a ${personalInfo.shortRole} based in ${personalInfo.location}. ${personalInfo.statement}\n\nAsk about projects, experience, education, technologies, or contact details.`,
      links: [
        {
          label: 'Chat on WhatsApp',
          url: personalInfo.whatsappUrl || '#contact',
          isWhatsApp: true,
        },
        { label: 'Submit Inquiry', url: '#contact' },
      ],
    };
  };

  const callAssistantAPI = async (userPrompt: string, context: string): Promise<string | null> => {
    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: userPrompt, context }),
      });

      if (!response.ok) return null;

      const data = await response.json();
      return data?.response || null;
    } catch {
      return null;
    }
  };

  const handleSend = async (textToSend?: string) => {
    const raw = textToSend || inputValue;
    if (!raw.trim() || isTyping) return;

    // Mirror the server-side limit for faster user feedback.
    const now = Date.now();
    messageTimestamps.current = messageTimestamps.current.filter((t) => now - t < 5 * 60 * 1000);
    if (messageTimestamps.current.length >= 20) {
      const rateLimitMsg: Message = {
        id: `msg-${now}`,
        sender: 'ai',
        source: 'kernel',
        text: "That is a lot of questions for a short time. Please wait a few minutes, or contact Zunoon directly on WhatsApp.",
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        links: [
          {
            label: 'Open WhatsApp Directly',
            url: personalInfo.whatsappUrl || '#contact',
            isWhatsApp: true,
          },
        ],
      };
      setMessages((prev) => [...prev, rateLimitMsg]);
      return;
    }
    messageTimestamps.current.push(now);

    const userMsg: Message = {
      id: `msg-${now}`,
      sender: 'user',
      text: raw,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMsg]);
    if (!textToSend) setInputValue('');
    setIsTyping(true);

    const normalizedQuery = raw.trim().toLowerCase();
    const quickFileCommand = /^cat\s+(projects|education|experience|tech-stack|contact)\.txt$/i.test(raw.trim());
    const automationRoleQuestion = normalizedQuery.includes('automation') &&
      /(available|availability|role|job|junior|hire|hiring|freelance)/i.test(normalizedQuery);

    // The structured CMS data is the source of truth for terminal commands and
    // explicit availability questions. Answer these locally, without an LLM
    // guess or a wasted API request.
    let replyText: string | null = null;
    let source: 'assistant' | 'kernel' = 'assistant';
    let links: Message['links'] = undefined;
    if (quickFileCommand) {
      const command = raw.trim().toLowerCase();
      if (command === 'cat projects.txt') {
        const featured = featuredProjects.map((project, index) => `${index + 1}. ${project.title}\n${project.subtitle}\nContribution: ${project.role}\nSolution: ${project.solutionDelivered}\nTechnology: ${project.techStack.join(', ')}`).join('\n\n');
        const side = otherProjects.map((project, index) => `${index + 1}. ${project.title}\n${project.description}\nTechnology: ${project.tech.join(', ')}`).join('\n\n');
        replyText = `Featured projects\n\n${featured || 'No featured project records are available.'}\n\nOther projects\n\n${side || 'No other project records are available.'}`;
        links = [{ label: 'View featured projects', url: '#systems-showcase' }, { label: 'View side projects', url: '#small-projects' }];
      } else if (command === 'cat education.txt') {
        replyText = education?.length ? education.map((item, index) => `${index + 1}. ${item.degree}\n${item.institution}\nDates: ${item.dates}${item.expectedGraduation ? `\nExpected graduation: ${item.expectedGraduation}` : ''}${item.summary ? `\n${item.summary}` : ''}`).join('\n\n') : 'Education details are not available in the current portfolio data.';
        links = [{ label: 'View education', url: '#education' }];
      } else if (command === 'cat experience.txt') {
        replyText = experience?.length ? experience.map((item, index) => `${index + 1}. ${item.role}\n${item.place}\nDates: ${item.dates}${item.summary ? `\n${item.summary}` : ''}${item.technologies?.length ? `\nTechnology: ${item.technologies.join(', ')}` : ''}`).join('\n\n') : 'Experience details are not available in the current portfolio data.';
        links = [{ label: 'View experience', url: '#about' }];
      } else if (command === 'cat tech-stack.txt') {
        replyText = techStack.length ? techStack.map((item, index) => `${index + 1}. ${item.name}\n${item.category} · ${item.level}\n${item.description}`).join('\n\n') : 'Technology details are not available in the current portfolio data.';
        links = [{ label: 'View technology stack', url: '#stack' }];
      } else {
        replyText = `${personalInfo.name}\nEmail: ${personalInfo.email}${personalInfo.phone ? `\nPhone: ${personalInfo.phone}` : ''}\nLocation: ${personalInfo.location}\nAvailability: ${personalInfo.availability}\nGitHub: ${personalInfo.githubUrl}\nLinkedIn: ${personalInfo.linkedinUrl}`;
        links = [{ label: 'Open contact section', url: '#contact' }, { label: 'Chat on WhatsApp', url: personalInfo.whatsappUrl || '#contact', isWhatsApp: true }];
      }
      source = 'kernel';
      source = 'kernel';
    } else if (automationRoleQuestion) {
      const automation = whatICanBuild.find((category) => /automation/i.test(category.title));
      const services = automation?.services.map((service) => service.label).join(', ');
      replyText = `${personalInfo.name} is listed as available for projects and engineering roles. The portfolio includes automation work${services ? ` such as ${services}` : ''}. It does not name a specific junior automation vacancy or employment terms, so please contact Zunoon to confirm the role fit.`;
      links = [{ label: 'Discuss a role', url: '#contact' }, { label: 'Chat on WhatsApp', url: personalInfo.whatsappUrl || '#contact', isWhatsApp: true }];
      source = 'kernel';
    }

    // Send open-ended questions to the server-side assistant.
    if (!replyText) replyText = await callAssistantAPI(raw, assistantContext);

    // 2. Fallback to rich contextual engine if API key encounters restriction
    if (!replyText) {
      source = 'kernel';
      const fallback = generateContextualAnswer(raw);
      replyText = fallback.text;
      links = fallback.links;
    } else {
      // Add contextual action links
      if (raw.toLowerCase().includes('project') || raw.toLowerCase().includes('erp')) {
        links = [{ label: 'View Flagship Systems', url: '#systems-showcase' }];
      } else if (raw.toLowerCase().includes('contact') || raw.toLowerCase().includes('hire')) {
        links = [
          {
            label: 'Chat on WhatsApp',
            url: personalInfo.whatsappUrl || '#contact',
            isWhatsApp: true,
          },
        ];
      }
    }

    const aiMsg: Message = {
      id: `msg-${Date.now() + 1}`,
      sender: 'ai',
      source,
      text: cleanTerminalText(replyText),
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      links,
    };

    setMessages((prev) => [...prev, aiMsg]);
    setIsTyping(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleSend();
    }
  };

  return (
    <>
      {/* Floating Linux Terminal Launch Button (Bottom-Right) */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="ai-chat-launcher select-none"
        aria-label="Open Developer AI Assistant"
      >
        <div className="ai-launcher-inner flex items-center gap-2">
          <FiTerminal className="text-lg text-emerald-400" />
          <span className="ai-launcher-pulse" />
        </div>
        <span className="ai-launcher-text mono text-xs font-semibold tracking-wider">
          DEV TERMINAL
        </span>
      </button>

      {/* Linux Environment Terminal Window */}
      {isOpen && (
        <div className="ai-chat-window linux-terminal-window">
          {/* Linux Window Titlebar with 3 Control Dots */}
          <div className="linux-titlebar flex items-center justify-between px-4 py-3 select-none">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-[#ff5f56] inline-block shadow-sm" />
              <span className="w-3 h-3 rounded-full bg-[#ffbd2e] inline-block shadow-sm" />
              <span className="w-3 h-3 rounded-full bg-[#27c93f] inline-block shadow-sm" />
              <span className="mono text-xs text-white/90 ml-2 font-medium tracking-wide">
                zunoon@portfolio:~ (assistant // openrouter)
              </span>
            </div>

            <button
              onClick={() => setIsOpen(false)}
              className="text-white/60 hover:text-white hover:bg-white/10 rounded p-1 transition-colors"
              aria-label="Close Terminal"
            >
              <FiX className="text-lg" />
            </button>
          </div>

          {/* Quick Command Chips */}
          <div className="linux-command-chips">
            {QUICK_COMMANDS.map((cmd) => (
              <button
                key={cmd}
                onClick={() => handleSend(cmd)}
                className="mono text-xs font-mono"
              >
                $ {cmd}
              </button>
            ))}
          </div>

          {/* Terminal Output Stream */}
          <div className="ai-messages-wrap linux-terminal-body">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`ai-message-row ${msg.sender === 'user' ? 'user-row' : 'ai-row'}`}
              >
                {msg.sender === 'user' ? (
                  <div className="user-command-bubble mono text-xs sm:text-sm text-cyan-300 flex items-start gap-2">
                    <span className="text-emerald-400 font-bold shrink-0 select-none">
                      user@guest:~$
                    </span>
                    <span className="font-mono">{msg.text}</span>
                  </div>
                ) : (
                  <div className="linux-response-box">
                    <div className="flex items-center justify-between gap-2 mb-2 pb-1.5 border-b border-white/[0.06]">
                      <span className="mono text-xs text-emerald-400 font-semibold tracking-wide flex items-center gap-1.5">
                        <FiCpu className="text-xs" />
                        <span>
                          [{msg.source === 'assistant' ? 'OPENROUTER AI' : 'KERNEL AI'} // 200 OK]
                        </span>
                      </span>
                      <span className="mono text-[11px] text-white/40">{msg.time}</span>
                    </div>

                    <div className="mono text-xs sm:text-sm text-white/95 leading-relaxed m-0 whitespace-pre-wrap terminal-response-text">
                      {cleanTerminalText(msg.text)}
                    </div>

                    {/* Action Links */}
                    {msg.links && msg.links.length > 0 && (
                      <div className="flex flex-wrap gap-2 mt-3 pt-2.5 border-t border-white/[0.08]">
                        {msg.links.map((lnk, i) => (
                          <a
                            key={i}
                            href={lnk.url}
                            target={lnk.url.startsWith('http') ? '_blank' : undefined}
                            rel={lnk.url.startsWith('http') ? 'noopener noreferrer' : undefined}
                            onClick={() => {
                              if (lnk.url.startsWith('#')) {
                                setIsOpen(false);
                                const el = document.getElementById(lnk.url.replace('#', ''));
                                if (el) el.scrollIntoView({ behavior: 'smooth' });
                              }
                            }}
                            className={`mono text-xs px-3 py-1.5 rounded-md flex items-center gap-1.5 font-medium transition-all ${
                              lnk.isWhatsApp
                                ? 'bg-emerald-500/20 text-emerald-300 hover:bg-emerald-500/30 border border-emerald-500/30'
                                : 'bg-white/10 text-white hover:bg-white/20 border border-white/10'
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
              <div className="mono text-xs text-emerald-400 flex items-center gap-2 px-2 py-1">
                <span>thinking through your question...</span>
                <span className="terminal-cursor">▋</span>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Terminal Command Input */}
          <div className="linux-terminal-input-bar flex items-center gap-2">
            <span className="mono text-xs text-emerald-400 font-bold shrink-0 select-none">
              user@dev:~$
            </span>
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="ask in English or type a command..."
              className="mono text-xs sm:text-sm bg-transparent border-none text-white outline-none flex-1 placeholder-white/35 font-mono"
              aria-label="Terminal command input"
            />
            <button
              onClick={() => handleSend()}
              disabled={isTyping || !inputValue.trim()}
              className="btn-send-command p-2 rounded-md text-emerald-400 hover:text-emerald-300 hover:bg-white/10 transition-colors disabled:opacity-40"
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
