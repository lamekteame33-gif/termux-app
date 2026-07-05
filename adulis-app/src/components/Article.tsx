import React from 'react';
import { adulisContent } from '@/data/content';

export const Hero = () => {
  return (
    <div className="relative h-[70vh] w-full overflow-hidden">
      <img
        src={adulisContent.mainImage}
        alt="Adulis Archaeological Site"
        className="absolute inset-0 w-full h-full object-cover brightness-50"
      />
      <div className="absolute inset-0 flex flex-col justify-center items-center text-center px-4">
        <h2 className="text-amber-400 text-lg md:text-xl font-bold tracking-[0.3em] uppercase mb-4 animate-fade-in">Archaeology of Eritrea</h2>
        <h1 className="text-white text-4xl md:text-7xl font-serif font-bold max-w-4xl mb-6">
          {adulisContent.title}
        </h1>
        <p className="text-stone-200 text-xl md:text-2xl font-light italic">
          {adulisContent.subtitle}
        </p>
      </div>
    </div>
  );
};

export const ArticleContent = () => {
  return (
    <div className="container mx-auto px-4 py-16 max-w-4xl">
      <div className="flex flex-col md:flex-row justify-between items-center mb-12 pb-8 border-b border-stone-200">
        <div className="flex items-center space-x-4 mb-4 md:mb-0">
          <div className="w-12 h-12 bg-amber-900 rounded-full flex items-center justify-center text-white font-bold">MD</div>
          <div>
            <p className="text-stone-900 font-semibold">{adulisContent.author.name}</p>
            <p className="text-stone-500 text-sm">{adulisContent.date}</p>
          </div>
        </div>
        <div className="text-amber-900 font-medium">{adulisContent.author.twitter}</div>
      </div>

      <div className="space-y-16">
        {adulisContent.sections.map((section, idx) => (
          <section key={idx} className="prose prose-stone lg:prose-xl max-w-none">
            <h3 className="text-3xl font-serif font-bold text-amber-900 mb-6">{section.title}</h3>
            {section.content.map((p, pIdx) => (
              <p key={pIdx} className="text-stone-700 leading-relaxed mb-4">
                {p}
              </p>
            ))}
          </section>
        ))}
      </div>
    </div>
  );
};

export const VideoEmbed = () => {
  return (
    <div className="bg-stone-900 py-20">
      <div className="container mx-auto px-4 max-w-5xl">
        <h3 className="text-white text-center text-3xl font-serif mb-12">Visual Journey: Adulis the Lost City</h3>
        <div className="relative aspect-video rounded-xl overflow-hidden shadow-2xl">
          <iframe
            src={adulisContent.videoUrl}
            title="Adulis Video"
            className="absolute inset-0 w-full h-full"
            allowFullScreen
          ></iframe>
        </div>
      </div>
    </div>
  );
};

export const AuthorBio = () => {
    return (
        <div className="container mx-auto px-4 py-16 max-w-4xl">
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-stone-100 flex flex-col md:flex-row gap-8 items-start">
                <div className="w-24 h-24 bg-stone-200 rounded-full flex-shrink-0 flex items-center justify-center">
                    <span className="text-3xl text-stone-400">MD</span>
                </div>
                <div>
                    <h4 className="text-xl font-bold mb-4">About the Author: {adulisContent.author.name}</h4>
                    <p className="text-stone-600 leading-relaxed">{adulisContent.author.bio}</p>
                </div>
            </div>
        </div>
    )
}
