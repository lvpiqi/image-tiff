import React, { useState, useCallback, useRef } from 'react';
import { ConversionFile, ConversionStatus } from './types';
import { MAX_FILES } from './constants';
import FileItem from './components/FileItem';
import FAQ from './components/FAQ';
import LanguageSelector from './components/LanguageSelector';
import { Language, getTranslations, detectLanguage } from './i18n';
import { encodeTIFF } from './utils/tiffEncoder';
import * as UTIF from 'utif2';

const App: React.FC = () => {
  const [lang, setLang] = useState<Language>(detectLanguage);
  const [files, setFiles] = useState<ConversionFile[]>([]);
  const [isDragOver, setIsDragOver] = useState(false);
  const [isProcessingAll, setIsProcessingAll] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [tiffOutputFormat, setTiffOutputFormat] = useState<'png' | 'jpg'>('png');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const t = getTranslations(lang);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = () => {
    setIsDragOver(false);
  };

  const addFiles = useCallback((incomingFiles: File[]) => {
    const validExtensions = ['.jpg', '.jpeg', '.tiff', '.tif', '.png'];
    const validFiles = incomingFiles.filter(f => 
      validExtensions.some(ext => f.name.toLowerCase().endsWith(ext))
    );
    
    if (files.length + validFiles.length > MAX_FILES) {
      alert(`Max ${MAX_FILES} files allowed.`);
      return;
    }

    const newFiles: ConversionFile[] = validFiles.map(f => {
      const isTiff = f.name.toLowerCase().endsWith('.tiff') || f.name.toLowerCase().endsWith('.tif');
      return {
        id: Math.random().toString(36).substring(7),
        file: f,
        name: f.name,
        size: f.size,
        type: f.type || (isTiff ? 'image/tiff' : f.name.toLowerCase().endsWith('.png') ? 'image/png' : 'image/jpeg'),
        status: ConversionStatus.PENDING,
        progress: 0,
        previewUrl: isTiff ? undefined : URL.createObjectURL(f)
      };
    });

    setFiles(prev => [...prev, ...newFiles]);
  }, [files]);

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
    const droppedFiles = Array.from(e.dataTransfer.files);
    addFiles(droppedFiles);
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      addFiles(Array.from(e.target.files));
    }
  };

  const removeFile = (id: string) => {
    setFiles(prev => {
      const file = prev.find(f => f.id === id);
      if (file?.previewUrl) URL.revokeObjectURL(file.previewUrl);
      if (file?.downloadUrl) URL.revokeObjectURL(file.downloadUrl);
      return prev.filter(f => f.id !== id);
    });
  };

  const convertFile = async (fileItem: ConversionFile) => {
    setFiles(prev => prev.map(f => f.id === fileItem.id ? { ...f, status: ConversionStatus.CONVERTING } : f));

    const isTiffSource = fileItem.name.toLowerCase().endsWith('.tiff') || fileItem.name.toLowerCase().endsWith('.tif');

    try {
      let downloadUrl = '';
      let resultBlob: Blob;

      if (isTiffSource) {
        const arrayBuffer = await fileItem.file.arrayBuffer();
        const ifds = UTIF.decode(arrayBuffer);
        if (!ifds || ifds.length === 0) throw new Error("Invalid or unsupported TIFF file");
        
        UTIF.decodeImage(arrayBuffer, ifds[0]);
        const firstIFD = ifds[0];
        if (!firstIFD.width || !firstIFD.height) {
          throw new Error("Failed to decode TIFF image dimensions");
        }
        
        const rgba = UTIF.toRGBA8(firstIFD);
        const canvas = document.createElement('canvas');
        canvas.width = firstIFD.width;
        canvas.height = firstIFD.height;
        const ctx = canvas.getContext('2d');
        if (!ctx) throw new Error("Canvas context error");
        
        const imgData = new ImageData(new Uint8ClampedArray(rgba), firstIFD.width, firstIFD.height);
        ctx.putImageData(imgData, 0, 0);
        
        resultBlob = await new Promise((resolve) => {
          if (tiffOutputFormat === 'jpg') {
            canvas.toBlob((blob) => resolve(blob!), 'image/jpeg', 0.95);
          } else {
            canvas.toBlob((blob) => resolve(blob!), 'image/png');
          }
        });
        downloadUrl = URL.createObjectURL(resultBlob);
      } else {
        const img = new Image();
        const tempUrl = URL.createObjectURL(fileItem.file);
        await new Promise((resolve, reject) => {
          img.onload = resolve;
          img.onerror = reject;
          img.src = tempUrl;
        });
        
        const canvas = document.createElement('canvas');
        canvas.width = img.width;
        canvas.height = img.height;
        const ctx = canvas.getContext('2d');
        if (!ctx) throw new Error("Canvas context error");
        ctx.drawImage(img, 0, 0);
        const imageData = ctx.getImageData(0, 0, img.width, img.height);
        URL.revokeObjectURL(tempUrl);

        const tiffBuffer = encodeTIFF(imageData);
        resultBlob = new Blob([tiffBuffer], { type: 'image/tiff' });
        downloadUrl = URL.createObjectURL(resultBlob);
      }

      setFiles(prev => prev.map(f => 
        f.id === fileItem.id ? { 
          ...f, 
          status: ConversionStatus.COMPLETED, 
          downloadUrl,
          previewUrl: isTiffSource ? URL.createObjectURL(resultBlob) : f.previewUrl
        } : f
      ));
    } catch (err) {
      console.error(err);
      setFiles(prev => prev.map(f => f.id === fileItem.id ? { ...f, status: ConversionStatus.ERROR, error: err instanceof Error ? err.message : "Conversion failed" } : f));
    }
  };

  const convertAll = async () => {
    setIsProcessingAll(true);
    const pendingFiles = files.filter(f => f.status === ConversionStatus.PENDING);
    for (const f of pendingFiles) {
      await convertFile(f);
    }
    setIsProcessingAll(false);
  };

  const downloadFile = (id: string) => {
    const file = files.find(f => f.id === id);
    if (file?.downloadUrl) {
      const a = document.createElement('a');
      a.href = file.downloadUrl;
      const isTiffSource = file.name.toLowerCase().endsWith('.tiff') || file.name.toLowerCase().endsWith('.tif');
      const targetExt = isTiffSource ? (tiffOutputFormat === 'jpg' ? '.jpg' : '.png') : '.tiff';
      a.download = file.name.replace(/\.[^/.]+$/, "") + targetExt;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
    }
  };

  const hasTiffFiles = files.some(f => 
    f.name.toLowerCase().endsWith('.tiff') || f.name.toLowerCase().endsWith('.tif')
  );

  return (
    <div className="min-h-screen pb-12">
      <nav className="bg-white border-b border-slate-200 sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="bg-blue-600 w-8 h-8 rounded-lg flex items-center justify-center">
              <i className="fa-solid fa-arrows-rotate text-white"></i>
            </div>
            <span className="text-xl font-bold text-slate-800 tracking-tight">{t.nav.title} <span className="text-blue-600">{t.nav.pro}</span></span>
          </div>
          <LanguageSelector currentLang={lang} onChangeLang={setLang} />
        </div>
      </nav>

      <main className="max-w-4xl mx-auto px-4 mt-12">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-4 leading-tight">
            {t.hero.title}
          </h1>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto font-light">
            {t.hero.subtitle}
          </p>
        </div>

        <div className="relative mb-10">
          <div
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            onClick={() => fileInputRef.current?.click()}
            className={`
              cursor-pointer border-2 border-dashed rounded-2xl p-8 md:p-12 text-center transition-all duration-300
              ${isDragOver 
                ? 'border-blue-500 bg-blue-50 scale-[1.02] shadow-xl shadow-blue-100' 
                : 'border-blue-300 bg-blue-50/30 hover:border-blue-400 hover:bg-blue-50'}
            `}
          >
            <input 
              type="file" 
              ref={fileInputRef} 
              className="hidden" 
              multiple 
              accept="image/jpeg, image/tiff, image/png" 
              onChange={handleFileSelect} 
            />
            <div className="flex flex-col items-center">
              <div className="w-20 h-20 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mb-6 shadow-inner">
                <i className="fa-solid fa-images text-3xl"></i>
              </div>
              <p className="text-xl font-semibold text-slate-800 mb-2">
                {isDragOver ? t.dropzone.dropHere : t.dropzone.dragDrop}
              </p>
              <div className="flex items-center space-x-4 text-sm text-slate-400 font-medium">
                <span><i className="fa-solid fa-check-double mr-1 text-green-500"></i> {t.dropzone.formats}</span>
                <span className="w-1 h-1 bg-slate-300 rounded-full"></span>
                <span><i className="fa-solid fa-weight-hanging mr-1"></i> {t.dropzone.maxSize}</span>
              </div>
            </div>
          </div>
        </div>

        {files.length > 0 && (
          <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 mb-10">
            <div className="flex items-center justify-between mb-6 flex-wrap gap-4">
              <h3 className="text-lg font-bold text-slate-800 flex items-center">
                <i className="fa-solid fa-tasks mr-2 text-blue-500"></i>
                {t.queue.title} ({files.length})
              </h3>
              <div className="flex items-center space-x-4">
                {hasTiffFiles && (
                  <div className="flex items-center space-x-2 bg-slate-100 rounded-lg p-1">
                    <span className="text-xs text-slate-500 px-2">{t.queue.tiffOutput}</span>
                    <button
                      onClick={() => setTiffOutputFormat('png')}
                      className={`px-3 py-1 rounded-md text-sm font-medium transition-all ${
                        tiffOutputFormat === 'png' 
                          ? 'bg-white text-blue-600 shadow-sm' 
                          : 'text-slate-500 hover:text-slate-700'
                      }`}
                    >
                      PNG
                    </button>
                    <button
                      onClick={() => setTiffOutputFormat('jpg')}
                      className={`px-3 py-1 rounded-md text-sm font-medium transition-all ${
                        tiffOutputFormat === 'jpg' 
                          ? 'bg-white text-blue-600 shadow-sm' 
                          : 'text-slate-500 hover:text-slate-700'
                      }`}
                    >
                      JPG
                    </button>
                  </div>
                )}
                <button
                  onClick={convertAll}
                  disabled={isProcessingAll || !files.some(f => f.status === ConversionStatus.PENDING)}
                  className="bg-blue-600 hover:bg-blue-700 disabled:bg-slate-300 text-white px-6 py-2.5 rounded-xl font-bold transition-all shadow-lg shadow-blue-200 flex items-center space-x-2"
                >
                  {isProcessingAll ? (
                    <><i className="fa-solid fa-circle-notch fa-spin"></i> <span>{t.queue.converting}</span></>
                  ) : (
                    <><i className="fa-solid fa-magic-wand-sparkles"></i> <span>{t.queue.convertAll}</span></>
                  )}
                </button>
              </div>
            </div>

            <div className="space-y-3 max-h-[500px] overflow-y-auto pr-2 custom-scrollbar">
              {files.map(file => (
                <FileItem 
                  key={file.id} 
                  file={file} 
                  onDownload={downloadFile} 
                  onRemove={removeFile} 
                  t={{ download: t.queue.download, ready: t.queue.ready, converting: t.queue.converting }}
                />
              ))}
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 md:gap-6 mb-12 md:mb-16">
          <div className="bg-white p-4 md:p-8 rounded-2xl md:rounded-3xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow flex md:block items-center space-x-4 md:space-x-0">
            <div className="text-orange-500 text-2xl md:text-3xl md:mb-4 flex-shrink-0"><i className="fa-solid fa-sync"></i></div>
            <div>
              <h2 className="font-bold text-slate-800 mb-1 md:mb-2">{t.features.bidirectional.title}</h2>
              <p className="text-sm text-slate-500 leading-relaxed">{t.features.bidirectional.desc}</p>
            </div>
          </div>
          <div className="bg-white p-4 md:p-8 rounded-2xl md:rounded-3xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow flex md:block items-center space-x-4 md:space-x-0">
            <div className="text-purple-500 text-2xl md:text-3xl md:mb-4 flex-shrink-0"><i className="fa-solid fa-bolt-lightning"></i></div>
            <div>
              <h2 className="font-bold text-slate-800 mb-1 md:mb-2">{t.features.fast.title}</h2>
              <p className="text-sm text-slate-500 leading-relaxed">{t.features.fast.desc}</p>
            </div>
          </div>
          <div className="bg-white p-4 md:p-8 rounded-2xl md:rounded-3xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow flex md:block items-center space-x-4 md:space-x-0">
            <div className="text-blue-500 text-2xl md:text-3xl md:mb-4 flex-shrink-0"><i className="fa-solid fa-user-shield"></i></div>
            <div>
              <h2 className="font-bold text-slate-800 mb-1 md:mb-2">{t.features.local.title}</h2>
              <p className="text-sm text-slate-500 leading-relaxed">{t.features.local.desc}</p>
            </div>
          </div>
        </div>

        <FAQ t={t} />
      </main>

      <footer className="text-center py-10 border-t border-slate-200 bg-white">
        <p className="text-slate-400 text-sm mb-4">{t.footer.copyright}</p>
        <button 
          onClick={() => setShowModal(true)}
          className="text-slate-500 hover:text-blue-600 transition-colors text-sm"
        >
          {t.footer.terms}
        </button>
      </footer>

      {showModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4" onClick={() => setShowModal(false)}>
          <div 
            className="bg-white rounded-2xl max-w-2xl w-full max-h-[80vh] overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between p-6 border-b border-slate-200">
              <h3 className="text-xl font-bold text-slate-800">{t.modal.title}</h3>
              <button 
                onClick={() => setShowModal(false)}
                className="text-slate-400 hover:text-slate-600 text-2xl leading-none"
              >
                ×
              </button>
            </div>
            <div className="p-6 overflow-y-auto max-h-[60vh] text-slate-600 leading-relaxed">
              <div className="space-y-6">
                <div>
                  <h4 className="text-lg font-bold text-slate-800 mb-3">{t.modal.termsTitle}</h4>
                  <ul className="list-disc list-inside space-y-1 text-sm">
                    {t.modal.terms.map((term, i) => (
                      <li key={i}>{term}</li>
                    ))}
                  </ul>
                </div>
                
                <hr className="border-slate-200" />
                
                <div>
                  <h4 className="text-lg font-bold text-slate-800 mb-3">{t.modal.privacyTitle}</h4>
                  <div className="space-y-3 text-sm">
                    <p><strong>{t.modal.privacy.dataCollectionLabel}:</strong> {t.modal.privacy.dataCollection}</p>
                    <p><strong>{t.modal.privacy.fileProcessingLabel}:</strong> {t.modal.privacy.fileProcessing}</p>
                    <p><strong>{t.modal.privacy.cookiesLabel}:</strong> {t.modal.privacy.cookies}</p>
                    <p><strong>{t.modal.privacy.thirdPartyLabel}:</strong> {t.modal.privacy.thirdParty}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default App;
