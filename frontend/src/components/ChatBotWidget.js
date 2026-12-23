import React, { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Bot,
  X,
  Send,
  RotateCcw,
  MessageCircle,
  Phone,
  MapPin,
  Calendar,
  ShieldCheck,
  PlayCircle,
  Eye,
  ExternalLink,
  ChevronRight,
} from 'lucide-react';
import { hospitalInfo } from '../data/hospitalInfo';
import { specialties, supportiveServices } from '../data/specialties';
import './ChatBotWidget.css';

const QUICK_OPTIONS = [
  { id: 'appointment', label: 'Book Appointment', icon: Calendar },
  { id: 'services', label: 'Our Services', icon: Eye },
  { id: 'insurance', label: 'Insurance & Cashless', icon: ShieldCheck },
  { id: 'videos', label: 'Cataract Post-Op Videos', icon: PlayCircle },
  { id: 'location', label: 'Location & Contact', icon: MapPin },
  { id: 'whatsapp', label: 'Chat on WhatsApp', icon: MessageCircle },
];

const getInitialMessages = () => [
  {
    id: 'welcome',
    sender: 'bot',
    text: `Welcome to ${hospitalInfo.name}, Mysuru! I can help you with our services, location, post-op videos, or appointment enquiries.`,
    showQuickMenu: true,
  },
];

const buildWhatsAppUrl = (message) =>
  `https://wa.me/${hospitalInfo.whatsappNumber}?text=${encodeURIComponent(message)}`;

const ChatBotWidget = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState(getInitialMessages);
  const [inputValue, setInputValue] = useState('');
  const endRef = useRef(null);

  useEffect(() => {
    if (isOpen && endRef.current) {
      endRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isOpen]);

  const appendTurn = (userText, botReply) => {
    const stamp = Date.now();
    setMessages((prev) => [
      ...prev,
      { id: `u-${stamp}`, sender: 'user', text: userText },
      { id: `b-${stamp + 1}`, sender: 'bot', ...botReply },
    ]);
  };

  const getBotReplyForIntent = (intentId, rawQuery = '') => {
    switch (intentId) {
      case 'appointment':
        return {
          text: `Online appointment booking will be integrated with our EMR system soon. Meanwhile, you can call reception, message us on WhatsApp, or submit an enquiry on our Contact page.`,
          links: [
            { label: 'Go to Contact / Enquiry Form', to: '/contact' },
            { label: `Call ${hospitalInfo.phonePrimaryDisplay}`, href: `tel:+91${hospitalInfo.phonePrimary}` },
            {
              label: 'Request via WhatsApp',
              href: buildWhatsAppUrl(`Hello ${hospitalInfo.name}, I would like to book an appointment.`),
              external: true,
              whatsapp: true,
            },
          ],
        };

      case 'services':
        return {
          text: `We provide comprehensive eye care under one roof. Tap any service below to learn more:`,
          chips: [
            ...specialties.map((s) => ({ label: s.name, to: `/specialities/${s.slug}` })),
            ...supportiveServices.map((s) => ({ label: s.name, to: s.path })),
            { label: 'Our Equipments', to: '/equipments' },
          ],
        };

      case 'insurance':
        return {
          text: `We offer company packages and cashless medical insurance facilities with dedicated desk support. Visit our Insurance page or call reception for TPA/policy queries.`,
          links: [
            { label: 'View Insurance & Cashless', to: '/insurance' },
            {
              label: 'Enquire on WhatsApp',
              href: buildWhatsAppUrl(`Hello ${hospitalInfo.name}, I have a query about medical insurance / cashless facility.`),
              external: true,
              whatsapp: true,
            },
          ],
        };

      case 'videos':
        return {
          text: `Watch our official Cataract Post-Operative Instruction videos in English and Kannada:`,
          links: [
            {
              label: 'English Post-Op Instructions',
              href: 'https://www.youtube.com/watch?v=2R8OD09tqAQ',
              external: true,
            },
            {
              label: 'Kannada Post-Op Instructions',
              href: 'https://www.youtube.com/watch?v=LIud9xRlxdA',
              external: true,
            },
            { label: 'Explore Cataract Surgery', to: '/specialities/cataract-surgery' },
          ],
        };

      case 'location':
        return {
          text: `${hospitalInfo.name}\n${hospitalInfo.address}\n\nReception / WhatsApp: ${hospitalInfo.phonePrimaryDisplay}\nEnquiry Line: ${hospitalInfo.phoneSecondaryDisplay}\nEmail: ${hospitalInfo.email}`,
          links: [
            { label: 'Open in Google Maps', href: hospitalInfo.mapsUrl, external: true },
            { label: `Call Reception`, href: `tel:+91${hospitalInfo.phonePrimary}` },
            { label: 'Contact Page', to: '/contact' },
          ],
        };

      case 'doctors':
        return {
          text: `Founded in ${hospitalInfo.established} by ${hospitalInfo.founder}. You can view our leadership team and doctors on the Our Doctors page.`,
          links: [
            { label: 'Meet Our Doctors', to: '/doctors' },
            { label: 'About Sushrutha Eye Hospital', to: '/about' },
          ],
        };

      case 'whatsapp':
        return {
          text: `Tap below to start a direct WhatsApp chat with our reception desk (${hospitalInfo.phonePrimaryDisplay}).`,
          links: [
            {
              label: 'Open WhatsApp Chat',
              href: buildWhatsAppUrl(`Hello ${hospitalInfo.name}, I have an enquiry.`),
              external: true,
              whatsapp: true,
            },
          ],
        };

      default:
        return {
          text: `For accurate assistance with "${rawQuery}", please connect directly with our reception desk on WhatsApp or call us. (Note: This assistant shares hospital info only and does not provide medical diagnosis.)`,
          links: [
            {
              label: 'Send Question on WhatsApp',
              href: buildWhatsAppUrl(`Hello ${hospitalInfo.name}, I have a question: ${rawQuery}`),
              external: true,
              whatsapp: true,
            },
            { label: 'Go to Contact Page', to: '/contact' },
          ],
          showQuickMenu: true,
        };
    }
  };

  const handleQuickOption = (option) => {
    if (option.id === 'whatsapp') {
      const url = buildWhatsAppUrl(`Hello ${hospitalInfo.name}, I have an enquiry.`);
      window.open(url, '_blank', 'noopener,noreferrer');
    }
    appendTurn(option.label, getBotReplyForIntent(option.id));
  };

  const handleSend = (e) => {
    e.preventDefault();
    const trimmed = inputValue.trim();
    if (!trimmed) return;

    const q = trimmed.toLowerCase();
    let intent = 'fallback';

    if (/(hi|hello|hey|namaste|good morning|good evening)/.test(q)) {
      appendTurn(trimmed, {
        text: `Hello! How can I assist you today at ${hospitalInfo.name}, Mysuru?`,
        showQuickMenu: true,
      });
      setInputValue('');
      return;
    }

    if (/(book|appointment|slot|consult|schedule|visit)/.test(q)) {
      intent = 'appointment';
    } else if (/(insurance|cashless|tpa|claim|policy|package)/.test(q)) {
      intent = 'insurance';
    } else if (/(video|youtube|post.?op|kannada|english)/.test(q)) {
      intent = 'videos';
    } else if (/(address|location|where|map|direction|mysuru|mysore|dewan|phone|number|call|email|contact)/.test(q)) {
      intent = 'location';
    } else if (/(doctor|dr|founder|padma|pallavi|pranav|team|director)/.test(q)) {
      intent = 'doctors';
    } else if (/(whatsapp|chat|message)/.test(q)) {
      intent = 'whatsapp';
    } else if (
      /(service|special|cataract|lasik|prk|refractive|myopia|glaucoma|cornea|retina|uvea|pediatric|squint|orbit|oculoplasty|oncology|contact lens|pharma|optical|glass|frame|lab|equipment|machine)/.test(q)
    ) {
      intent = 'services';
    }

    appendTurn(trimmed, getBotReplyForIntent(intent, trimmed));
    setInputValue('');
  };

  const handleReset = () => {
    setMessages(getInitialMessages());
    setInputValue('');
  };

  return (
    <div className="seh-chatbot-root">
      {isOpen && (
        <div className="seh-chatbot-window" role="dialog" aria-label="Sushrutha Eye Hospital Assistant">
          {/* Header */}
          <div className="seh-chatbot-header">
            <div className="seh-chatbot-header-info">
              <div className="seh-chatbot-avatar">
                <Bot size={20} />
              </div>
              <div>
                <h4>Sushrutha Assistant</h4>
                <span className="seh-chatbot-status">
                  <span className="seh-chatbot-dot" /> Quick Info &amp; Enquiry
                </span>
              </div>
            </div>
            <div className="seh-chatbot-header-actions">
              <button type="button" onClick={handleReset} aria-label="Restart chat" title="Main menu">
                <RotateCcw size={16} />
              </button>
              <button type="button" onClick={() => setIsOpen(false)} aria-label="Close chat" title="Close">
                <X size={18} />
              </button>
            </div>
          </div>

          {/* Messages */}
          <div className="seh-chatbot-body">
            {messages.map((msg) => (
              <React.Fragment key={msg.id}>
                <div className={`seh-msg-row ${msg.sender}`}>
                  <div className={`seh-msg-bubble ${msg.sender}`}>
                    <p>{msg.text}</p>

                    {msg.links && (
                      <div className="seh-msg-links">
                        {msg.links.map((link, idx) =>
                          link.to ? (
                            <Link
                              key={idx}
                              to={link.to}
                              className="seh-msg-action-btn"
                              onClick={() => setIsOpen(false)}
                            >
                              <span>{link.label}</span>
                              <ChevronRight size={14} />
                            </Link>
                          ) : (
                            <a
                              key={idx}
                              href={link.href}
                              target={link.external ? '_blank' : undefined}
                              rel={link.external ? 'noopener noreferrer' : undefined}
                              className={`seh-msg-action-btn ${link.whatsapp ? 'whatsapp' : ''}`}
                            >
                              <span className="seh-action-btn-left">
                                {link.whatsapp && <MessageCircle size={14} />}
                                {link.href && link.href.startsWith('tel:') && <Phone size={14} />}
                                <span>{link.label}</span>
                              </span>
                              {link.external && !link.whatsapp ? (
                                <ExternalLink size={13} />
                              ) : (
                                <ChevronRight size={14} />
                              )}
                            </a>
                          )
                        )}
                      </div>
                    )}

                    {msg.chips && (
                      <div className="seh-msg-chips">
                        {msg.chips.map((chip, idx) => (
                          <Link
                            key={idx}
                            to={chip.to}
                            className="seh-chip-link"
                            onClick={() => setIsOpen(false)}
                          >
                            {chip.label}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                </div>

                {msg.showQuickMenu && (
                  <div className="seh-quick-list">
                    <span className="seh-quick-label">Quick Actions</span>
                    {QUICK_OPTIONS.map((opt) => {
                      const Icon = opt.icon;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          className={`seh-quick-row ${opt.id === 'whatsapp' ? 'whatsapp' : ''}`}
                          onClick={() => handleQuickOption(opt)}
                        >
                          <span className="seh-quick-row-left">
                            <span className="seh-quick-icon">
                              <Icon size={14} />
                            </span>
                            <span className="seh-quick-text">{opt.label}</span>
                          </span>
                          <ChevronRight size={15} className="seh-quick-chevron" />
                        </button>
                      );
                    })}
                  </div>
                )}
              </React.Fragment>
            ))}
            <div ref={endRef} />
          </div>

          {/* Input */}
          <form className="seh-chatbot-input-bar" onSubmit={handleSend}>
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="Ask about services, location..."
              aria-label="Type your message"
            />
            <button type="submit" aria-label="Send message" disabled={!inputValue.trim()}>
              <Send size={16} />
            </button>
          </form>
        </div>
      )}

      {/* Floating Toggle Button (stacked cleanly above WhatsApp & Phone) */}
      <button
        type="button"
        className={`seh-chatbot-toggle ${isOpen ? 'open' : ''}`}
        onClick={() => setIsOpen((prev) => !prev)}
        aria-label={isOpen ? 'Close assistant' : 'Open Sushrutha Assistant'}
        title="Sushrutha Assistant"
      >
        {isOpen ? <X size={22} /> : <Bot size={23} />}
      </button>
    </div>
  );
};

export default ChatBotWidget;
