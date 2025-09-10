import React, { useCallback, useState } from 'react';
import { Upload, File, X, CheckCircle, AlertCircle } from 'lucide-react';
import { PDFDocument, UploadProgress } from '../types';

interface PDFUploaderProps {
  onUpload: (document: PDFDocument) => void;
  isProcessing: boolean;
}

const PDFUploader: React.FC<PDFUploaderProps> = ({ onUpload, isProcessing }) => {
  const [dragActive, setDragActive] = useState(false);
  const [uploadProgress, setUploadProgress] = useState<UploadProgress>({
    progress: 0,
    status: 'idle'
  });

  const handleDrag = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  }, []);

  const simulateUpload = (file: File) => {
    setUploadProgress({ progress: 0, status: 'uploading' });
    
    const interval = setInterval(() => {
      setUploadProgress(prev => {
        if (prev.progress >= 100) {
          clearInterval(interval);
          // Simulate processing
          setTimeout(() => {
            setUploadProgress({ progress: 100, status: 'processing' });
            // Complete processing
            setTimeout(() => {
              const mockDocument: PDFDocument = {
                id: Date.now().toString(),
                name: file.name,
                size: file.size,
                uploadedAt: new Date(),
                content: `This is simulated content extracted from ${file.name}. In a real implementation, this would contain the actual text extracted from the PDF using a library like pdf-parse or PDF.js. The content would include all the text content that can be searched and analyzed by the AI system.`,
                pageCount: Math.floor(Math.random() * 50) + 1
              };
              onUpload(mockDocument);
              setUploadProgress({ progress: 0, status: 'completed' });
              setTimeout(() => {
                setUploadProgress({ progress: 0, status: 'idle' });
              }, 2000);
            }, 1500);
          }, 500);
          return prev;
        }
        return { ...prev, progress: prev.progress + 2 };
      });
    }, 50);
  };

  const handleFiles = (files: FileList | null) => {
    if (!files || files.length === 0) return;
    
    const file = files[0];
    if (file.type !== 'application/pdf') {
      setUploadProgress({
        progress: 0,
        status: 'error',
        error: 'Please upload a PDF file'
      });
      setTimeout(() => {
        setUploadProgress({ progress: 0, status: 'idle' });
      }, 3000);
      return;
    }

    simulateUpload(file);
  };

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (isProcessing) return;
    
    handleFiles(e.dataTransfer.files);
  }, [isProcessing]);

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (isProcessing) return;
    handleFiles(e.target.files);
  };

  const getStatusIcon = () => {
    switch (uploadProgress.status) {
      case 'completed':
        return <CheckCircle className="w-5 h-5 text-emerald-500" />;
      case 'error':
        return <AlertCircle className="w-5 h-5 text-red-500" />;
      default:
        return <Upload className="w-5 h-5" />;
    }
  };

  const getStatusText = () => {
    switch (uploadProgress.status) {
      case 'uploading':
        return `Uploading... ${uploadProgress.progress}%`;
      case 'processing':
        return 'Processing PDF...';
      case 'completed':
        return 'Upload completed!';
      case 'error':
        return uploadProgress.error || 'Upload failed';
      default:
        return 'Drag & drop your PDF here, or click to select';
    }
  };

  return (
    <div className="w-full">
      <div
        className={`relative border-2 border-dashed rounded-xl p-8 text-center transition-all duration-200 ${
          dragActive
            ? 'border-indigo-400 bg-indigo-50'
            : uploadProgress.status === 'error'
            ? 'border-red-300 bg-red-50'
            : uploadProgress.status === 'completed'
            ? 'border-emerald-300 bg-emerald-50'
            : 'border-gray-300 bg-gray-50 hover:border-gray-400 hover:bg-gray-100'
        } ${isProcessing ? 'cursor-not-allowed opacity-50' : 'cursor-pointer'}`}
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
        onClick={() => !isProcessing && document.getElementById('pdf-upload')?.click()}
      >
        <input
          id="pdf-upload"
          type="file"
          accept=".pdf"
          onChange={handleFileInput}
          className="hidden"
          disabled={isProcessing}
        />
        
        <div className="flex flex-col items-center space-y-4">
          <div className={`p-3 rounded-full ${
            uploadProgress.status === 'error'
              ? 'bg-red-100'
              : uploadProgress.status === 'completed'
              ? 'bg-emerald-100'
              : 'bg-indigo-100'
          }`}>
            {getStatusIcon()}
          </div>
          
          <div className="space-y-2">
            <p className={`text-lg font-medium ${
              uploadProgress.status === 'error'
                ? 'text-red-700'
                : uploadProgress.status === 'completed'
                ? 'text-emerald-700'
                : 'text-gray-700'
            }`}>
              {getStatusText()}
            </p>
            {uploadProgress.status === 'idle' && (
              <p className="text-sm text-gray-500">
                Supports PDF files up to 10MB
              </p>
            )}
          </div>

          {(uploadProgress.status === 'uploading' || uploadProgress.status === 'processing') && (
            <div className="w-64 bg-gray-200 rounded-full h-2">
              <div
                className="bg-indigo-500 h-2 rounded-full transition-all duration-300 ease-out"
                style={{ width: `${uploadProgress.progress}%` }}
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default PDFUploader;