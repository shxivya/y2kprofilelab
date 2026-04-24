'use client';
import { useState } from 'react';

const prefilledEntries = [
  { user: 'xXdarkangel99Xx', date: 'Mar 14, 2026', msg: 'omg cute page!! ♥♥~' },
  { user: 'glitter_princess', date: 'Feb 28, 2026', msg: 'love ur layout!! where did u get it?? :3' },
  { user: 'sk8rboi2003', date: 'Jan 22, 2026', msg: 'nice site. check out mine too! ☆' },
  { user: '~angel_dust~', date: 'Jan 05, 2026', msg: 'signing ur guestbook!! ur so cool hehe <333' },
];

export default function Guestbook() {
  const [entries, setEntries] = useState(prefilledEntries);
  const [name, setName] = useState('');
  const [msg, setMsg] = useState('');

  const submit = () => {
    if (!name.trim() || !msg.trim()) return;
    const newEntry = {
      user: name,
      date: new Date().toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' }),
      msg,
    };
    setEntries([newEntry, ...entries]);
    setName('');
    setMsg('');
  };

  return (
    <div className="w-full max-w-lg mx-auto">
      <div className="xp-window">
        <div className="xp-title-bar">
          <span>📖 Sign My Guestbook!</span>
          <div className="xp-title-buttons">
            <button className="xp-title-btn xp-title-btn-min">_</button>
            <button className="xp-title-btn xp-title-btn-max">□</button>
            <button className="xp-title-btn xp-title-btn-close">✕</button>
          </div>
        </div>

        <div className="p-4 bg-[#ece9d8] text-black" style={{ fontFamily: 'Tahoma, sans-serif', fontSize: '12px' }}>
          {/* Sign form */}
          <div className="mb-4 p-3 bg-white border-2 border-[#7f9db9]">
            <div className="mb-2 font-bold text-[11px]">✎ Leave a message:</div>
            <div className="flex gap-2 mb-2">
              <span className="text-[11px] self-center whitespace-nowrap">Name:</span>
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="your_name_here"
                className="flex-1 border border-[#7f9db9] px-2 py-1 text-[11px] bg-white text-black"
                style={{ fontFamily: 'Tahoma, sans-serif' }}
              />
            </div>
            <textarea
              value={msg}
              onChange={(e) => setMsg(e.target.value)}
              placeholder="Type your message here..."
              rows={2}
              className="guestbook-input text-black mb-2"
              style={{ background: 'white', color: '#000' }}
            />
            <button onClick={submit} className="xp-button-classic">
              Sign Guestbook ✦
            </button>
          </div>

          {/* Entries */}
          <div className="max-h-48 overflow-y-auto">
            {entries.map((e, i) => (
              <div key={i} className="mb-3 p-2 bg-[#f5f0e0] border border-[#c0b898]">
                <div className="flex justify-between items-baseline mb-1">
                  <span className="font-bold text-[#0000cc] text-[11px]">{e.user}</span>
                  <span className="text-[10px] text-[#808080]">{e.date}</span>
                </div>
                <div className="text-[12px]" style={{ fontFamily: "'Comic Neue', 'Comic Sans MS', cursive" }}>
                  {e.msg}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
