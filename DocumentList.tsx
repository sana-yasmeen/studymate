import React from 'react';
import { FileText, Trash2, Calendar, FileIcon } from 'lucide-react';
import { PDFDocument } from '../types';

interface DocumentListProps {
  documents: PDFDocument[];
  selectedDocument: PDFDocument | null;
  onSelectDocument: (document: PDFDocument) => void;
  onDeleteDocument: (documentId: string) => void;
}

const DocumentList: React.FC<DocumentListProps> = ({
  documents,
  selectedDocument,
  onSelectDocument,
  onDeleteDocument
}) => {
  const formatFileSize = (bytes: number): string => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(1)) + ' ' + sizes[i];
  };

  const formatDate = (date: Date): string => {
    return new Intl.DateTimeFormat('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    }).format(date);
  };

  if (documents.length === 0) {
    return (
      <div className="text-center py-8 text-gray-500">
        <FileIcon className="w-12 h-12 mx-auto mb-4 text-gray-300" />
        <p className="text-lg font-medium">No documents uploaded</p>
        <p className="text-sm">Upload your first PDF to get started</p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Your Documents</h3>
      {documents.map((document) => (
        <div
          key={document.id}
          className={`group p-4 rounded-lg border transition-all duration-200 cursor-pointer ${
            selectedDocument?.id === document.id
              ? 'border-indigo-300 bg-indigo-50 shadow-sm'
              : 'border-gray-200 bg-white hover:border-gray-300 hover:shadow-sm'
          }`}
          onClick={() => onSelectDocument(document)}
        >
          <div className="flex items-start justify-between">
            <div className="flex items-start space-x-3 flex-1">
              <div className={`p-2 rounded-lg ${
                selectedDocument?.id === document.id
                  ? 'bg-indigo-100'
                  : 'bg-gray-100 group-hover:bg-gray-200'
              }`}>
                <FileText className={`w-5 h-5 ${
                  selectedDocument?.id === document.id
                    ? 'text-indigo-600'
                    : 'text-gray-600'
                }`} />
              </div>
              <div className="flex-1 min-w-0">
                <h4 className="text-sm font-medium text-gray-900 truncate">
                  {document.name}
                </h4>
                <div className="flex items-center space-x-4 mt-1 text-xs text-gray-500">
                  <span className="flex items-center">
                    <Calendar className="w-3 h-3 mr-1" />
                    {formatDate(document.uploadedAt)}
                  </span>
                  <span>{formatFileSize(document.size)}</span>
                  <span>{document.pageCount} pages</span>
                </div>
              </div>
            </div>
            <button
              onClick={(e) => {
                e.stopPropagation();
                onDeleteDocument(document.id);
              }}
              className="opacity-0 group-hover:opacity-100 p-1 rounded-md text-gray-400 hover:text-red-500 hover:bg-red-50 transition-all duration-200"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default DocumentList;