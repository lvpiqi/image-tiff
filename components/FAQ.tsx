import React from 'react';
import { Translations } from '../i18n';

interface FAQProps {
  t: Translations;
}

const FAQ: React.FC<FAQProps> = ({ t }) => {
  const { faq } = t;
  
  return (
    <section className="bg-slate-100 rounded-[2.5rem] p-10 md:p-16 mb-20">
      <h2 className="text-3xl font-extrabold text-slate-900 mb-10 text-center">{faq.title}</h2>
      
      {/* JPG to TIFF */}
      <div className="mb-12">
        <h3 className="text-xl font-bold text-blue-600 mb-6 flex items-center">
          <i className="fa-solid fa-arrow-right mr-3"></i>
          {faq.jpgToTiff.title}
        </h3>
        <div className="space-y-4 max-w-3xl mx-auto">
          <div className="bg-white p-5 rounded-2xl">
            <h4 className="font-bold text-slate-800 mb-2">{faq.jpgToTiff.q1}</h4>
            <p className="text-slate-600 leading-relaxed">{faq.jpgToTiff.a1}</p>
          </div>
          <div className="bg-white p-5 rounded-2xl">
            <h4 className="font-bold text-slate-800 mb-2">{faq.jpgToTiff.q2}</h4>
            <p className="text-slate-600 leading-relaxed">{faq.jpgToTiff.a2}</p>
          </div>
          <div className="bg-white p-5 rounded-2xl">
            <h4 className="font-bold text-slate-800 mb-2">{faq.jpgToTiff.q3}</h4>
            <p className="text-slate-600 leading-relaxed">{faq.jpgToTiff.a3}</p>
          </div>
        </div>
      </div>

      {/* PNG to TIFF */}
      <div className="mb-12">
        <h3 className="text-xl font-bold text-green-600 mb-6 flex items-center">
          <i className="fa-solid fa-arrow-right mr-3"></i>
          {faq.pngToTiff.title}
        </h3>
        <div className="space-y-4 max-w-3xl mx-auto">
          <div className="bg-white p-5 rounded-2xl">
            <h4 className="font-bold text-slate-800 mb-2">{faq.pngToTiff.q1}</h4>
            <p className="text-slate-600 leading-relaxed">{faq.pngToTiff.a1}</p>
          </div>
          <div className="bg-white p-5 rounded-2xl">
            <h4 className="font-bold text-slate-800 mb-2">{faq.pngToTiff.q2}</h4>
            <p className="text-slate-600 leading-relaxed">{faq.pngToTiff.a2}</p>
          </div>
          <div className="bg-white p-5 rounded-2xl">
            <h4 className="font-bold text-slate-800 mb-2">{faq.pngToTiff.q3}</h4>
            <p className="text-slate-600 leading-relaxed">{faq.pngToTiff.a3}</p>
          </div>
        </div>
      </div>

      {/* TIFF to JPG */}
      <div className="mb-12">
        <h3 className="text-xl font-bold text-orange-600 mb-6 flex items-center">
          <i className="fa-solid fa-arrow-right mr-3"></i>
          {faq.tiffToJpg.title}
        </h3>
        <div className="space-y-4 max-w-3xl mx-auto">
          <div className="bg-white p-5 rounded-2xl">
            <h4 className="font-bold text-slate-800 mb-2">{faq.tiffToJpg.q1}</h4>
            <p className="text-slate-600 leading-relaxed">{faq.tiffToJpg.a1}</p>
          </div>
          <div className="bg-white p-5 rounded-2xl">
            <h4 className="font-bold text-slate-800 mb-2">{faq.tiffToJpg.q2}</h4>
            <p className="text-slate-600 leading-relaxed">{faq.tiffToJpg.a2}</p>
          </div>
          <div className="bg-white p-5 rounded-2xl">
            <h4 className="font-bold text-slate-800 mb-2">{faq.tiffToJpg.q3}</h4>
            <p className="text-slate-600 leading-relaxed">{faq.tiffToJpg.a3}</p>
          </div>
        </div>
      </div>

      {/* TIFF to PNG */}
      <div className="mb-12">
        <h3 className="text-xl font-bold text-purple-600 mb-6 flex items-center">
          <i className="fa-solid fa-arrow-right mr-3"></i>
          {faq.tiffToPng.title}
        </h3>
        <div className="space-y-4 max-w-3xl mx-auto">
          <div className="bg-white p-5 rounded-2xl">
            <h4 className="font-bold text-slate-800 mb-2">{faq.tiffToPng.q1}</h4>
            <p className="text-slate-600 leading-relaxed">{faq.tiffToPng.a1}</p>
          </div>
          <div className="bg-white p-5 rounded-2xl">
            <h4 className="font-bold text-slate-800 mb-2">{faq.tiffToPng.q2}</h4>
            <p className="text-slate-600 leading-relaxed">{faq.tiffToPng.a2}</p>
          </div>
          <div className="bg-white p-5 rounded-2xl">
            <h4 className="font-bold text-slate-800 mb-2">{faq.tiffToPng.q3}</h4>
            <p className="text-slate-600 leading-relaxed">{faq.tiffToPng.a3}</p>
          </div>
        </div>
      </div>

      {/* General FAQ */}
      <div>
        <h3 className="text-xl font-bold text-slate-700 mb-6 flex items-center">
          <i className="fa-solid fa-circle-question mr-3"></i>
          {faq.general.title}
        </h3>
        <div className="space-y-4 max-w-3xl mx-auto">
          <div className="bg-white p-5 rounded-2xl">
            <h4 className="font-bold text-slate-800 mb-2">{faq.general.q1}</h4>
            <p className="text-slate-600 leading-relaxed">{faq.general.a1}</p>
          </div>
          <div className="bg-white p-5 rounded-2xl">
            <h4 className="font-bold text-slate-800 mb-2">{faq.general.q2}</h4>
            <p className="text-slate-600 leading-relaxed">{faq.general.a2}</p>
          </div>
          <div className="bg-white p-5 rounded-2xl">
            <h4 className="font-bold text-slate-800 mb-2">{faq.general.q3}</h4>
            <p className="text-slate-600 leading-relaxed">{faq.general.a3}</p>
          </div>
          <div className="bg-white p-5 rounded-2xl">
            <h4 className="font-bold text-slate-800 mb-2">{faq.general.q4}</h4>
            <p className="text-slate-600 leading-relaxed">{faq.general.a4}</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQ;
