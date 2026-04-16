import { useState, useRef, useEffect } from 'react';
import { Bot, X, Send, Loader2, MessageCircle, Minimize2 } from 'lucide-react';
import { useApp } from '@/context/AppContext';

interface Message {
  role: 'user' | 'assistant';
  content: string;
}

function buildSystemPrompt(workouts: ReturnType<typeof useApp>['workouts'], meals: ReturnType<typeof useApp>['meals'], totalVolume: number): string {
  const recentWorkouts = workouts.slice(0, 5).map(w =>
    `${w.name} (${w.date}, ${w.duration}min, ${w.exercises.length} exercises)`
  ).join('; ');

  const totalCals = meals.reduce((s, m) => s + m.calories, 0);
  const totalProtein = meals.reduce((s, m) => s + m.protein, 0);

  return `You are an expert AI fitness coach embedded in a fitness tracking app. You have access to the user's real data:

WORKOUT HISTORY: ${recentWorkouts || 'No workouts yet'}
TOTAL VOLUME LIFTED: ${totalVolume.toLocaleString()} lbs
TODAY'S NUTRITION: ${totalCals} calories, ${totalProtein}g protein
MEALS LOGGED: ${meals.map(m => m.name).join(', ')}

Your role:
- Give personalized, specific advice based on their actual data above
- Be encouraging, concise, and direct — like a real coach
- Suggest workout improvements, recovery tips, nutrition tweaks
- Keep replies to 2-4 short paragraphs max
- Use their actual numbers when relevant (e.g. "You lifted ${totalVolume} lbs total")
- Never make up data you don't have — stick to what's provided`;
}

export default function AICoach() {
  const [open, setOpen] = useState(false);
  const [minimized, setMinimized] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { role: 'assistant', content: "Hey! I'm your AI coach. I can see your workouts, nutrition, and progress. Ask me anything — form tips, what to eat, recovery advice, or what to train next. 💪" }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);
  const { workouts, meals, totalVolume } = useApp();

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  const send = async () => {
    const text = input.trim();
    if (!text || loading) return;
    setInput('');
    const userMsg: Message = { role: 'user', content: text };
    const updatedMessages = [...messages, userMsg];
    setMessages(updatedMessages);
    setLoading(true);

    try {
      const response = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          model: 'claude-sonnet-4-20250514',
          max_tokens: 1000,
          system: buildSystemPrompt(workouts, meals, totalVolume),
          messages: updatedMessages.map(m => ({ role: m.role, content: m.content })),
        }),
      });
      const data = await response.json();
      const reply = data.content?.[0]?.text ?? 'Sorry, I had trouble responding. Try again!';
      setMessages(prev => [...prev, { role: 'assistant', content: reply }]);
    } catch {
      setMessages(prev => [...prev, { role: 'assistant', content: 'Connection error. Please try again.' }]);
    } finally {
      setLoading(false);
    }
  };

  if (!open) {
    return (
      <button
        onClick={() => setOpen(true)}
        className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full bg-cyan-400 flex items-center justify-center shadow-lg shadow-cyan-400/30 hover:bg-cyan-300 transition-all hover:scale-110"
        aria-label="Open AI Coach"
      >
        <MessageCircle className="w-6 h-6 text-slate-900" />
      </button>
    );
  }

  return (
    <div className={`fixed bottom-6 right-6 z-50 w-[360px] rounded-2xl border border-slate-700 shadow-2xl shadow-black/50 flex flex-col bg-[#0D1220] transition-all ${minimized ? 'h-[60px]' : 'h-[500px]'}`}>
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-slate-700 rounded-t-2xl bg-[#111827]">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-cyan-400/20 flex items-center justify-center">
            <Bot className="w-4 h-4 text-cyan-400" />
          </div>
          <div>
            <p className="text-white text-sm font-semibold font-['Space_Grotesk']">AI Coach</p>
            <p className="text-green-400 text-xs flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-green-400 inline-block" />
              Powered by Claude
            </p>
          </div>
        </div>
        <div className="flex items-center gap-1">
          <button onClick={() => setMinimized(m => !m)} className="p-1.5 rounded-lg hover:bg-slate-700 text-slate-400 hover:text-white transition-colors">
            <Minimize2 className="w-4 h-4" />
          </button>
          <button onClick={() => setOpen(false)} className="p-1.5 rounded-lg hover:bg-slate-700 text-slate-400 hover:text-white transition-colors">
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      {!minimized && (
        <>
          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3 scrollbar-thin">
            {messages.map((msg, i) => (
              <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                {msg.role === 'assistant' && (
                  <div className="w-6 h-6 rounded-full bg-cyan-400/20 flex items-center justify-center mr-2 mt-1 flex-shrink-0">
                    <Bot className="w-3 h-3 text-cyan-400" />
                  </div>
                )}
                <div className={`max-w-[80%] rounded-2xl px-3 py-2 text-sm leading-relaxed ${
                  msg.role === 'user'
                    ? 'bg-cyan-400 text-slate-900 rounded-br-sm'
                    : 'bg-slate-800 text-slate-200 rounded-bl-sm'
                }`}>
                  {msg.content}
                </div>
              </div>
            ))}
            {loading && (
              <div className="flex justify-start">
                <div className="w-6 h-6 rounded-full bg-cyan-400/20 flex items-center justify-center mr-2 flex-shrink-0">
                  <Bot className="w-3 h-3 text-cyan-400" />
                </div>
                <div className="bg-slate-800 rounded-2xl rounded-bl-sm px-3 py-2">
                  <Loader2 className="w-4 h-4 text-cyan-400 animate-spin" />
                </div>
              </div>
            )}
            <div ref={bottomRef} />
          </div>

          {/* Quick prompts */}
          {messages.length === 1 && (
            <div className="px-4 pb-2 flex flex-wrap gap-1.5">
              {["What should I train today?", "How's my nutrition?", "Recovery tips?"].map(q => (
                <button key={q} onClick={() => { setInput(q); }}
                  className="text-xs px-2.5 py-1 rounded-full border border-cyan-400/40 text-cyan-400 hover:bg-cyan-400/10 transition-colors">
                  {q}
                </button>
              ))}
            </div>
          )}

          {/* Input */}
          <div className="p-3 border-t border-slate-700 flex items-center gap-2">
            <input
              className="flex-1 bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400/50 transition-colors"
              placeholder="Ask your coach..."
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && send()}
            />
            <button
              onClick={send}
              disabled={!input.trim() || loading}
              className="w-9 h-9 rounded-xl bg-cyan-400 flex items-center justify-center disabled:opacity-40 hover:bg-cyan-300 transition-colors flex-shrink-0"
            >
              <Send className="w-4 h-4 text-slate-900" />
            </button>
          </div>
        </>
      )}
    </div>
  );
}
