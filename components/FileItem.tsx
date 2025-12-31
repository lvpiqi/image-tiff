
import React from 'react';
import { ConversionFile, ConversionStatus } from '../types';

interface FileItemProps {
  file: ConversionFile;
  onDownload: (id: string) => void;
  onRemove: (id: string) => void;
  t: {
    download: string;
    ready: string;
    converting: string;
  };
}

const FileItem: React.FC<FileItemProps> = ({ file, onDownload, onRemove, t }) => {
  const getStatusIcon = () => {
    switch (file.status) {
      case ConversionStatus.COMPLETED:
        return <i className="fa-solid fa-circle-check text-green-500 text-xl"></i>;
      case ConversionStatus.ERROR:
        return <i className="fa-solid fa-circle-exclamation text-red-500 text-xl"></i>;
      case ConversionStatus.CONVERTING:
      case ConversionStatus.UPLOADING:
        return <i className="fa-solid fa-spinner fa-spin text-blue-500 text-xl"></i>;
      default:
        return <i className="fa-solid fa-clock text-slate-300 text-xl"></i>;
    }
  };

  const formatSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  return (
    <div className="flex flex-col md:flex-row items-center justify-between p-4 bg-white border border-slate-200 rounded-xl hover:shadow-md transition-shadow group">
      <div className="flex items-center space-x-4 w-full md:w-auto">
        <div className="relative w-14 h-14 bg-slate-100 rounded-lg overflow-hidden flex-shrink-0 flex items-center justify-center border border-slate-100">
          {file.previewUrl ? (
            <img src={file.previewUrl} alt={file.name} className="w-full h-full object-cover" />
          ) : (
            <i className="fa-solid fa-image text-slate-300 text-2xl"></i>
          )}
          {file.status === ConversionStatus.CONVERTING && (
            <div className="absolute inset-0 bg-white/60 flex items-center justify-center">
              <div className="w-8 h-8 border-2 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
            </div>
          )}
        </div>
        
        <div className="flex-grow overflow-hidden">
          <h4 className="font-semibold text-slate-800 text-sm truncate max-w-[200px] md:max-w-[300px]" title={file.name}>
            {file.name}
          </h4>
          <div className="flex items-center space-x-2 text-xs text-slate-500">
            <span>{formatSize(file.size)}</span>
            <span>•</span>
            <span className="uppercase">{file.status}</span>
          </div>
        </div>
      </div>

      <div className="flex items-center space-x-4 mt-4 md:mt-0 w-full md:w-auto justify-end">
        <div className="flex items-center space-x-3">
          {file.status === ConversionStatus.COMPLETED ? (
            <button
              onClick={() => onDownload(file.id)}
              className="bg-green-600 hover:bg-green-700 text-white px-4 py-1.5 rounded-lg text-sm font-medium transition-colors flex items-center space-x-2"
            >
              <i className="fa-solid fa-download"></i>
              <span>{t.download}</span>
            </button>
          ) : (
            <div className="flex items-center space-x-2">
              {getStatusIcon()}
              <span className="text-xs font-medium text-slate-600">
                {file.status === ConversionStatus.PENDING ? t.ready : ''}
                {file.status === ConversionStatus.CONVERTING ? t.converting : ''}
              </span>
            </div>
          )}
          
          <button
            onClick={() => onRemove(file.id)}
            className="text-slate-400 hover:text-red-500 p-2 transition-colors"
          >
            <i className="fa-solid fa-xmark text-lg"></i>
          </button>
        </div>
      </div>
    </div>
  );
};

export default FileItem;
