import React, { useState, useRef, useEffect } from 'react';
import { 
  Bot, 
  Send, 
  Sparkles, 
  X, 
  MessageCircle, 
  Building, 
  Palmtree, 
  ArrowRight, 
  CheckCircle, 
  PhoneCall,
  Coins,
  ChevronRight,
  RefreshCw,
  SlidersHorizontal,
  Home
} from 'lucide-react';
import { Property, ChatMessage } from '../types/property';
import { AGENT_RISHI } from '../data/agent';

interface AiReceptionistProps {
  properties: Property[];
  isOpen: boolean;
  onClose: () => void;
  onSelectProperty: (property: Property) => void;
}

export const AiReceptionist: React.FC<AiReceptionistProps> = ({
  properties,
  isOpen,
  onClose,
  onSelectProperty,
}) => {
  const totalCount = properties.length;
  const smCountLive = properties.filter((p) => p.location === 'Santa Monica').length;
  const sbCountLive = properties.filter((p) => p.location === 'Barbara').length;
  const trophyCountLive = properties.filter((p) => p.isTrophyShowcase).length;

  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'init-1',
      sender: 'assistant',
      text: `Welcome! I am Aria, the Luxury Portfolio Concierge for Rishi Yadav's Coastal Practice in Santa Monica and Barbara.

I have real-time access to our ${totalCount} exclusive estates (${smCountLive} in Santa Monica, ${sbCountLive} in Barbara), plus our ${trophyCountLive} landmark Trophy Showcase compounds.

You can ask me anything naturally, such as:
• "How many properties are between $4M and $8M?"
• "Which home has direct ocean sand access?"
• "What is the most expensive estate in Barbara?"
• "Show me 4-bedroom homes with 3+ car garages"
• "Can I schedule a private walkthrough with Rishi?"`,
      timestamp: 'Just now',
    }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
    }
  }, [messages, isOpen]);

  // Deep client-side intelligent fallback engine
  const computeClientResponse = (q: string): { replyText: string; matches: Property[]; actionLink?: string; actionText?: string } => {
    const lower = q.toLowerCase().trim();

    // 1. Cheapest / Most Affordable
    if (lower.includes('cheap') || lower.includes('lowest') || lower.includes('sasta') || lower.includes('minimum') || lower.includes('least expensive') || lower.includes('affordable')) {
      const sorted = [...properties].sort((a, b) => a.price - b.price);
      const cheapest = sorted[0];
      const secondCheapest = sorted[1];
      return {
        replyText: `The most accessible estate currently in our portfolio is **${cheapest.title}** at **${cheapest.priceFormatted}**, located in ${cheapest.location} (${cheapest.neighborhood}). It offers ${cheapest.beds} beds, ${cheapest.baths} baths, and ${cheapest.sqft.toLocaleString()} sq ft.

Close behind is **${secondCheapest.title}** in ${secondCheapest.location} at **${secondCheapest.priceFormatted}**. Both present tremendous coastal investment value.`,
        matches: [cheapest, secondCheapest],
      };
    }

    // 2. Most Expensive / Landmark / Mehenga / Trophy
    if (lower.includes('most expensive') || lower.includes('sabse mehenga') || lower.includes('highest') || lower.includes('trophy') || lower.includes('flagship') || lower.includes('maximum')) {
      const trophyItems = properties.filter(p => p.isTrophyShowcase || p.price >= 34000000).sort((a, b) => b.price - a.price);
      const top1 = trophyItems[0];
      const top2 = trophyItems[1];
      return {
        replyText: `Our flagship trophy holding is the legendary **${top1.title}** in ${top1.location} (${top1.neighborhood}), priced at **${top1.priceFormatted}**. This historic property features ${top1.beds} bedrooms, ${top1.baths} bathrooms, and sprawling grounds of ${top1.lotSize}.

In Santa Monica, our pinnacle offering is **${top2.title}** on ${top2.neighborhood} at **${top2.priceFormatted}**. Private viewings for both require verified pre-qualification.`,
        matches: trophyItems.slice(0, 4),
      };
    }

    // 3. Price Range matching: extract numbers
    // check for patterns like "under 5", "5 to 10", "between 3 and 7", "under 10M", "more than 15M"
    const numberMatches = lower.match(/\d+(\.\d+)?/g);
    if (numberMatches && numberMatches.length > 0) {
      const num1 = parseFloat(numberMatches[0]);
      const num2 = numberMatches.length > 1 ? parseFloat(numberMatches[1]) : null;

      // Normalize millions: if number < 100, assume millions (e.g. 5 means 5M)
      const val1 = num1 < 100 ? num1 * 1000000 : num1;
      const val2 = num2 ? (num2 < 100 ? num2 * 1000000 : num2) : null;

      let matchedProperties: Property[] = [];
      let summaryText = '';

      if (val2) {
        const minVal = Math.min(val1, val2);
        const maxVal = Math.max(val1, val2);
        matchedProperties = properties.filter(p => p.price >= minVal && p.price <= maxVal);
        summaryText = `We have exactly **${matchedProperties.length} luxury residences** priced between **$${(minVal / 1000000).toFixed(1)}M and $${(maxVal / 1000000).toFixed(1)}M**.`;
      } else if (lower.includes('under') || lower.includes('below') || lower.includes('less than') || lower.includes('kam') || lower.includes('upto')) {
        matchedProperties = properties.filter(p => p.price <= val1);
        summaryText = `We currently feature **${matchedProperties.length} prestigious homes** priced at or under **$${(val1 / 1000000).toFixed(1)} Million**.`;
      } else if (lower.includes('above') || lower.includes('more than') || lower.includes('greater') || lower.includes('over') || lower.includes('zyada')) {
        matchedProperties = properties.filter(p => p.price >= val1);
        summaryText = `In the ultra-luxury tier of **$${(val1 / 1000000).toFixed(1)} Million and above**, Rishi represents **${matchedProperties.length} landmark estates**.`;
      } else {
        // around val1 (+- 25%)
        const minVal = val1 * 0.75;
        const maxVal = val1 * 1.25;
        matchedProperties = properties.filter(p => p.price >= minVal && p.price <= maxVal);
        summaryText = `Surrounding the **$${(val1 / 1000000).toFixed(1)} Million** benchmark, we have **${matchedProperties.length} exceptional properties** that match.`;
      }

      if (matchedProperties.length > 0) {
        const avgPrice = Math.round(matchedProperties.reduce((acc, p) => acc + p.price, 0) / matchedProperties.length);
        const smCount = matchedProperties.filter(p => p.location === 'Santa Monica').length;
        const sbCount = matchedProperties.filter(p => p.location === 'Barbara').length;

        return {
          replyText: `${summaryText}
• **Santa Monica:** ${smCount} available
• **Barbara:** ${sbCount} available
• **Average in this tier:** $${(avgPrice / 1000000).toFixed(2)} Million

Here are the prime selections in this exact category:`,
          matches: matchedProperties.slice(0, 4),
        };
      } else {
        return {
          replyText: `${summaryText} While none are currently published on the public ledger in that exact slice, Rishi Yadav holds confidential off-market pocket listings that may align. Would you like a private inquiry?`,
          matches: properties.slice(0, 2),
        };
      }
    }

    // 4. Santa Monica specific query
    if (lower.includes('santa monica') || lower.includes('los angeles') || lower.includes('sant') || lower.includes('canyon')) {
      const sm = properties.filter(p => p.location === 'Santa Monica');
      const minSm = sm.length ? Math.min(...sm.map(p => p.price)) : 0;
      const maxSm = sm.length ? Math.max(...sm.map(p => p.price)) : 0;
      return {
        replyText: `Rishi Yadav represents **${sm.length} premier estates in Santa Monica, Los Angeles**. Prices range from **$${minSm.toLocaleString()}** up to **$${maxSm.toLocaleString()}**.

Key enclaves include North of Montana, Adelaide Drive, Santa Monica Canyon, and Ocean Avenue. How many bedrooms or what target budget are you envisioning?`,
        matches: sm.slice(0, 4),
      };
    }

    // 5. Barbara / Montecito specific query
    if (lower.includes('barbara') || lower.includes('berberra') || lower.includes('montecito') || lower.includes('hope ranch')) {
      const sb = properties.filter(p => p.location === 'Barbara');
      const minSb = sb.length ? Math.min(...sb.map(p => p.price)) : 0;
      const maxSb = sb.length ? Math.max(...sb.map(p => p.price)) : 0;
      return {
        replyText: `In **Barbara (Santa Barbara & Montecito)**, our active portfolio includes **${sb.length} extraordinary legacy properties** from **$${minSb.toLocaleString()} to $${maxSb.toLocaleString()}**.

Highlights include Montecito Ridge Olive Grove Estate and coastal cliffside sanctuaries. Would you like to inspect equestrian compounds or beachfront villas?`,
        matches: sb.slice(0, 4),
      };
    }

    // 6. Ocean View / Beach / Sand
    if (lower.includes('ocean') || lower.includes('beach') || lower.includes('sea') || lower.includes('view') || lower.includes('water')) {
      const oceanHomes = properties.filter(p => p.oceanView);
      return {
        replyText: `We have **${oceanHomes.length} estates featuring direct Pacific Ocean views and beachfront frontage**, including the Palisades Beach Road boardwalk compound and Butterfly Beach modern villa in Montecito.`,
        matches: oceanHomes.slice(0, 4),
      };
    }

    // 7. Contacting Rishi / WhatsApp / Tour
    if (lower.includes('contact') || lower.includes('whatsapp') || lower.includes('phone') || lower.includes('email') || lower.includes('tour') || lower.includes('appointment') || lower.includes('rishi')) {
      return {
        replyText: `You can reach **Rishi Yadav** directly:
• **WhatsApp:** ${AGENT_RISHI.whatsappNumber}
• **Confidential Email:** ${AGENT_RISHI.email}
• **Office Line:** ${AGENT_RISHI.phone}
• **Office Location:** ${AGENT_RISHI.officeAddress}

Rishi and his executive team respond promptly to high-net-worth inquiries. Would you like to start a WhatsApp chat now?`,
        matches: [],
        actionLink: AGENT_RISHI.whatsappLink,
        actionText: 'Open WhatsApp with Rishi',
      };
    }

    // 8. General Hindi / Hinglish greeting & help
    if (lower.includes('namaste') || lower.includes('kya') || lower.includes('hai') || lower.includes('bhai') || lower.includes('ghar') || lower.includes('kaise')) {
      return {
        replyText: `Namaste! Main Rishi Yadav ke coastal luxury real estate office se aapki concierge Aria hoon.
Hamare paas Santa Monica (Los Angeles) me ${smCountLive} ghar aur Barbara (Montecito) me ${sbCountLive} luxury villas hain.

Aap mujhse kisi bhi price range, bedroom ya garage ke bare me pooch sakte hain, jaise "5 million ke andar kitne ghar hain?" ya "Montecito me sabse accha villa konsa hai?".`,
        matches: properties.filter(p => p.isTrophyShowcase),
      };
    }

    // Fallback general intelligent advice
    const featured = properties.filter(p => p.isTrophyShowcase);
    return {
      replyText: `Rishi Yadav curates ${totalCount} exclusive estates across Santa Monica (${smCountLive}) and Barbara (${sbCountLive}).

Tell me your target price bracket (e.g. "between $5M and $10M" or "under $4M"), preferred neighborhood, or architectural style, and I will instantly analyze the portfolio for you.`,
      matches: featured,
    };
  };

  const handleSendMessage = async (textToSend: string) => {
    if (!textToSend.trim()) return;

    const userMsg: ChatMessage = {
      id: `usr-${Date.now()}`,
      sender: 'user',
      text: textToSend,
      timestamp: 'Just now',
    };

    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    try {
      // Build condensed property context summary
      const contextSummary = properties.map(p => 
        `ID: ${p.id} | ${p.title} | Location: ${p.location} (${p.neighborhood}) | Price: ${p.priceFormatted} ($${p.price}) | Beds: ${p.beds} | Baths: ${p.baths} | Garage: ${p.garage ?? 0} | Sqft: ${p.sqft} | Trophy: ${p.isTrophyShowcase ? 'YES' : 'NO'} | OceanView: ${p.oceanView ? 'YES' : 'NO'} | Pool: ${p.pool ? 'YES' : 'NO'}`
      ).join('\n');

      // Attempt real Gemini API call through our Vite backend endpoint
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: textToSend,
          propertyContext: contextSummary,
        }),
      });

      const data = await response.json();

      if (data && data.text && !data.useFallback) {
        // Gemini responded with real AI intelligence!
        // Find if any property titles are mentioned in the AI text to attach preview cards
        const matchingCards = properties.filter(p => 
          data.text.toLowerCase().includes(p.title.toLowerCase()) ||
          data.text.toLowerCase().includes(p.neighborhood.toLowerCase())
        ).slice(0, 3);

        const aiMsg: ChatMessage = {
          id: `asst-${Date.now()}`,
          sender: 'assistant',
          text: data.text,
          timestamp: 'Just now',
          matchingProperties: matchingCards.length > 0 ? matchingCards : undefined,
        };

        setIsTyping(false);
        setMessages(prev => [...prev, aiMsg]);
        return;
      }
    } catch (err) {
      // Backend not responding or network error -> use deep client engine seamlessly
    }

    // Execute deep conversational client engine
    setTimeout(() => {
      const fallbackResult = computeClientResponse(textToSend);
      const aiMsg: ChatMessage = {
        id: `asst-${Date.now()}`,
        sender: 'assistant',
        text: fallbackResult.replyText,
        timestamp: 'Just now',
        matchingProperties: fallbackResult.matches.length > 0 ? fallbackResult.matches : undefined,
        actionLink: fallbackResult.actionLink,
        actionText: fallbackResult.actionText,
      };

      setIsTyping(false);
      setMessages(prev => [...prev, aiMsg]);
    }, 400);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    handleSendMessage(input);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/40 backdrop-blur-sm animate-fadeIn">
      {/* Concierge Window - Fancy Luxurious Champagne & Pearl White (No Dark Colors) */}
      <div className="bg-[#FFFDF9] border-2 border-[#DFCDB6] rounded-3xl w-full max-w-2xl h-[650px] max-h-[92vh] flex flex-col shadow-2xl overflow-hidden">
        
        {/* Header */}
        <div className="bg-gradient-to-r from-[#FAF3EA] via-[#FDF8F0] to-[#FAF3EA] border-b border-[#EADFCF] p-4 sm:p-5 flex items-center justify-between">
          <div className="flex items-center gap-3.5">
            <div className="relative">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#DFCDB6] via-[#C5A059] to-[#9E7A38] p-[1.5px] shadow-sm">
                <div className="w-full h-full bg-[#FFFDF9] rounded-[14px] flex items-center justify-center">
                  <Sparkles className="w-6 h-6 text-[#8E6B2D]" />
                </div>
              </div>
              <span className="absolute bottom-0 right-0 w-3.5 h-3.5 bg-emerald-500 rounded-full border-2 border-white" />
            </div>

            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-editorial font-bold text-xl text-[#2A231C]">
                  Aria
                </h3>
                <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-full bg-[#EFE7DC] text-[#7A5B22] border border-[#DFCDB6]">
                  AI Portfolio Concierge
                </span>
              </div>
              <p className="text-xs text-[#7A6A58]">
                Intelligent property valuations &amp; portfolio guidance for Rishi Yadav
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl text-[#7A6A58] hover:text-[#2A231C] hover:bg-[#F2EAE0] transition-colors cursor-pointer"
            title="Close Assistant"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Dynamic Suggestion Chips */}
        <div className="bg-[#F8F4EE] border-b border-[#EADFCF] px-4 py-2.5 flex items-center gap-2 overflow-x-auto no-scrollbar">
          <span className="text-[10px] uppercase font-bold text-[#8C7D6B] shrink-0">Try asking:</span>
          
          <button
            onClick={() => handleSendMessage('How many properties are between $5M and $10M?')}
            className="text-xs px-2.5 py-1 rounded-full bg-[#FFFDF9] border border-[#DFCDB6] text-[#554637] hover:border-[#C5A059] hover:text-[#8E6B2D] transition-colors whitespace-nowrap shrink-0 shadow-2xs cursor-pointer"
          >
            Between $5M and $10M?
          </button>

          <button
            onClick={() => handleSendMessage('What is the cheapest property in Santa Monica?')}
            className="text-xs px-2.5 py-1 rounded-full bg-[#FFFDF9] border border-[#DFCDB6] text-[#554637] hover:border-[#C5A059] hover:text-[#8E6B2D] transition-colors whitespace-nowrap shrink-0 shadow-2xs cursor-pointer"
          >
            Cheapest Santa Monica Home?
          </button>

          <button
            onClick={() => handleSendMessage('Show me the most expensive estate in Barbara')}
            className="text-xs px-2.5 py-1 rounded-full bg-[#FFFDF9] border border-[#DFCDB6] text-[#554637] hover:border-[#C5A059] hover:text-[#8E6B2D] transition-colors whitespace-nowrap shrink-0 shadow-2xs cursor-pointer"
          >
            Most Expensive in Barbara?
          </button>

          <button
            onClick={() => handleSendMessage('Show homes with direct ocean sand access')}
            className="text-xs px-2.5 py-1 rounded-full bg-[#FFFDF9] border border-[#DFCDB6] text-[#554637] hover:border-[#C5A059] hover:text-[#8E6B2D] transition-colors whitespace-nowrap shrink-0 shadow-2xs cursor-pointer"
          >
            Ocean Sand Frontage?
          </button>

          <button
            onClick={() => handleSendMessage('Montecito me sabse bada compound konsa hai?')}
            className="text-xs px-2.5 py-1 rounded-full bg-[#FFFDF9] border border-[#DFCDB6] text-[#8E6B2D] hover:bg-[#F2EAE0] transition-colors whitespace-nowrap shrink-0 shadow-2xs cursor-pointer font-medium"
          >
            Hindi / Hinglish Query
          </button>
        </div>

        {/* Message Log */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-4 bg-gradient-to-b from-[#FFFDF9] to-[#FAF7F2]">
          {messages.map((m) => (
            <div
              key={m.id}
              className={`flex flex-col ${m.sender === 'user' ? 'items-end' : 'items-start'}`}
            >
              <div
                className={`max-w-[88%] rounded-2xl p-4 text-xs sm:text-sm leading-relaxed shadow-xs ${
                  m.sender === 'user'
                    ? 'bg-[#8E6B2D] text-white font-medium rounded-tr-xs'
                    : 'bg-[#FFF8EE] border border-[#E8DFD3] text-[#2A231C] rounded-tl-xs'
                }`}
              >
                <div className="whitespace-pre-line font-sans">
                  {m.text}
                </div>

                {/* If matching properties are attached to the answer */}
                {m.matchingProperties && m.matchingProperties.length > 0 && (
                  <div className="mt-3.5 pt-3 border-t border-[#EBDCC8] space-y-2">
                    <span className="text-[10px] uppercase font-bold text-[#8C7D6B] tracking-wider block">
                      Recommended Estates:
                    </span>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {m.matchingProperties.map((p) => (
                        <div
                          key={p.id}
                          onClick={() => {
                            onClose();
                            onSelectProperty(p);
                          }}
                          className="p-2.5 rounded-xl bg-white border border-[#DFCDB6] hover:border-[#8E6B2D] transition-all cursor-pointer flex items-center gap-2.5 group shadow-2xs hover:shadow-xs"
                        >
                          <img
                            src={p.images[0]}
                            alt={p.title}
                            className="w-12 h-12 rounded-lg object-cover shrink-0"
                          />
                          <div className="overflow-hidden">
                            <h5 className="font-editorial font-bold text-xs text-[#2A231C] group-hover:text-[#8E6B2D] truncate">
                              {p.title}
                            </h5>
                            <span className="text-xs font-bold text-[#8E6B2D] block">
                              {p.priceFormatted}
                            </span>
                            <span className="text-[10px] text-[#7A6A58] block truncate">
                              {p.location} • {p.beds} Beds • {p.sqft.toLocaleString()} sf
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Action Link like WhatsApp */}
                {m.actionLink && (
                  <div className="mt-3">
                    <a
                      href={m.actionLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#25D366] text-white text-xs font-bold uppercase tracking-wider hover:bg-[#20bd5a] transition-all"
                    >
                      <MessageCircle className="w-3.5 h-3.5" />
                      <span>{m.actionText || 'Connect on WhatsApp'}</span>
                    </a>
                  </div>
                )}
              </div>
              <span className="text-[10px] text-[#A39686] mt-1 px-1">{m.timestamp}</span>
            </div>
          ))}

          {isTyping && (
            <div className="flex items-center gap-2 text-xs text-[#8E6B2D] bg-[#FFF8EE] border border-[#DFCDB6] px-3.5 py-2.5 rounded-xl w-fit">
              <span className="w-2 h-2 rounded-full bg-[#C5A059] animate-bounce" />
              <span className="w-2 h-2 rounded-full bg-[#C5A059] animate-bounce [animation-delay:0.2s]" />
              <span className="w-2 h-2 rounded-full bg-[#C5A059] animate-bounce [animation-delay:0.4s]" />
              <span className="text-xs font-medium">Aria is consulting Rishi Yadav's estate ledger...</span>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Input Form */}
        <form onSubmit={handleSubmit} className="p-3 sm:p-4 bg-[#FAF5ED] border-t border-[#EADFCF] flex items-center gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask Aria: 'How many homes between $4M and $8M?' or 'Sabse sasta ghar konsa hai?'..."
            className="flex-1 px-4 py-3 rounded-xl bg-white border border-[#DFCDB6] text-xs sm:text-sm text-[#2A231C] placeholder-[#9E907F] focus:outline-none focus:ring-2 focus:ring-[#C5A059]"
          />
          <button
            type="submit"
            disabled={!input.trim()}
            className="p-3 rounded-xl bg-gradient-to-r from-[#8E6B2D] to-[#715421] text-white disabled:opacity-40 hover:brightness-105 transition-all cursor-pointer shadow-sm"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>

      </div>
    </div>
  );
};
