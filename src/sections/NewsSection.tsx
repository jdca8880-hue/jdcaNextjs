'use client';

import React, { useState, useEffect } from 'react';
import { Skeleton } from '@/components/Skeleton';

interface Article {
  title: string;
  date: string;
  summary: string;
  slug: string;
  imageUrl?: string;
}

interface NewsSectionProps {
  news?: Article[];
}

export const NewsSection: React.FC<NewsSectionProps> = ({ news = [] }) => {
  const isLoading = news.length === 0;

  return (
    <section id="news" className="w-full py-24 bg-transparent border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-12 text-center">
          <h2 className="text-sm font-bold tracking-[0.2em] uppercase text-[#DF301C] mb-4">Latest Updates</h2>
          <h3 className="text-[6rem] md:text-5xl font-bold font-poppins text-slate-900 tracking-tight">News & Announcements</h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {isLoading ? (
            // Skeleton Loading State
            Array.from({ length: 3 }).map((_, idx) => (
              <div key={idx} className="bg-white p-6 rounded-xl border border-slate-100 shadow-sm flex flex-col space-y-4">
                <Skeleton className="h-48 w-full rounded-lg" />
                <Skeleton className="h-6 w-3/4" />
                <Skeleton className="h-4 w-1/4" />
                <div className="space-y-2 pt-2">
                  <Skeleton className="h-4 w-full" />
                  <Skeleton className="h-4 w-5/6" />
                </div>
              </div>
            ))
          ) : (
            // Render Actual Articles
            news.map((a, idx) => (
              <article key={idx} className="group bg-white flex flex-col rounded-xl overflow-hidden border border-slate-200 hover:border-[#DF301C] transition-all duration-300 shadow-lg hover:shadow-xl">
                {/* Placeholder Image Box if no image exists (Sanity will provide this later) */}
                <div className="w-full h-48 bg-slate-100 flex items-center justify-center overflow-hidden">
                  {a.imageUrl ? (
                    <img src={a.imageUrl} alt={a.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  ) : (
                    <div className="w-full h-full bg-gradient-to-br from-slate-200 to-slate-100 flex items-center justify-center group-hover:scale-105 transition-transform duration-500">
                      <span className="text-slate-400 font-bold tracking-widest text-sm uppercase">JDCA News</span>
                    </div>
                  )}
                </div>
                <div className="p-6 flex flex-col flex-1">
                  <p className="text-xs font-bold text-[#DF301C] uppercase mb-3 tracking-widest">{new Date(a.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
                  <h4 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-[#DF301C] transition-colors">{a.title}</h4>
                  <p className="text-sm text-slate-600 leading-relaxed mb-6 flex-1">{a.summary}</p>
                  <a href={`/news/${a.slug}`} className="text-sm font-bold text-slate-900 flex items-center gap-2 group-hover:text-[#DF301C] transition-colors mt-auto">
                    Read More 
                    <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
                  </a>
                </div>
              </article>
            ))
          )}
        </div>
      </div>
    </section>
  );
};
