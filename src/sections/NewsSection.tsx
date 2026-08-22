import React from 'react';

export const NewsSection: React.FC = () => {
  const articles = [
    { title: 'JDCA Launches New Youth Academy', date: '2026-10-01', summary: 'A state-of-the-art facility to nurture young talent across the division.' },
    { title: 'Senior Divisional Trophy Winners Announced', date: '2026-09-15', summary: 'Celebrating the champions of the 2026/27 season.' },
    { title: 'Women’s Cricket Programme Expands', date: '2026-08-20', summary: 'Introducing new coaching camps and tournaments for women cricketers.' },
  ];

  return (
    <section id="news" className="w-full py-24 bg-transparent border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-12 text-center">
          <h2 className="text-sm font-bold tracking-[0.2em] uppercase text-[#DF301C] mb-4">Latest Updates</h2>
          <h3 className="text-4xl md:text-5xl font-bold text-slate-900 tracking-tight">News & Announcements</h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {articles.map((a, idx) => (
            <article key={idx} className="group bg-transparent p-6 rounded border border-slate-200 hover:border-emerald-500/50 transition-all duration-300 shadow-lg">
              <h4 className="text-xl font-bold text-slate-900 mb-2">{a.title}</h4>
              <p className="text-xs text-[#DF301C] uppercase mb-2">{a.date}</p>
              <p className="text-sm text-slate-600 leading-relaxed">{a.summary}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
