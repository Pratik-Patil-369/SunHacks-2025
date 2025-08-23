import React, { useState, useRef, useEffect } from 'react';
import { Search, RotateCcw, FileText, Upload, X, Eye, Download } from 'lucide-react';

const DocumentViewer = ({ currentPage, totalPages, onFileUpload, onFileRemove }) => {
  const [uploadedFile, setUploadedFile] = useState(null);
  const [isDragOver, setIsDragOver] = useState(false);
  const [filePreview, setFilePreview] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [previewError, setPreviewError] = useState(false);
  const fileInputRef = useRef(null);

  const handleFileUpload = (file) => {
    if (file && file.type === 'application/pdf') {
      // Check file size (10MB limit)
      const maxSize = 10 * 1024 * 1024; // 10MB in bytes
      if (file.size > maxSize) {
        alert('File size must be less than 10MB');
        return;
      }
      
      setIsLoading(true);
      setPreviewError(false);
      setUploadedFile(file);
      
      // Create preview URL for the file
      const previewUrl = URL.createObjectURL(file);
      setFilePreview(previewUrl);
      
      // Notify parent component about file upload
      if (onFileUpload) {
        onFileUpload(file.name);
      }
      
      // Simulate loading time for better UX
      setTimeout(() => {
        setIsLoading(false);
      }, 1000);
    } else {
      alert('Please upload a PDF file');
    }
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    setIsDragOver(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragOver(false);
    
    const files = e.dataTransfer.files;
    if (files.length > 0) {
      handleFileUpload(files[0]);
    }
  };

  const handleFileInputChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      handleFileUpload(file);
    }
  };

  const handleRemoveFile = () => {
    setUploadedFile(null);
    setFilePreview(null);
    setIsLoading(false);
    setPreviewError(false);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
    
    // Notify parent component about file removal
    if (onFileRemove) {
      onFileRemove();
    }
  };

  const handleFileInputClick = () => {
    fileInputRef.current?.click();
  };

  const handleDownload = () => {
    if (uploadedFile) {
      const link = document.createElement('a');
      link.href = filePreview;
      link.download = uploadedFile.name;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  };

  // Cleanup function to prevent memory leaks
  useEffect(() => {
    return () => {
      if (filePreview) {
        URL.revokeObjectURL(filePreview);
      }
    };
  }, [filePreview]);

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
      {/* Document Controls */}
      <div className="flex items-center justify-between p-4 border-b border-gray-100 bg-gray-50">
        <div className="flex items-center gap-4">
          <span className="text-sm font-medium text-gray-700">
            {uploadedFile ? `Page ${currentPage} of ${totalPages}` : 'No document uploaded'}
          </span>
          {uploadedFile && (
            <div className="flex items-center gap-2">
              <button className="p-1.5 hover:bg-gray-200 rounded-lg transition-colors">
                <Search size={16} className="text-gray-500" />
              </button>
              <select className="text-sm border-0 bg-transparent font-medium text-gray-700">
                <option>100%</option>
                <option>125%</option>
                <option>150%</option>
              </select>
              <button className="p-1.5 hover:bg-gray-200 rounded-lg transition-colors">
                <RotateCcw size={16} className="text-gray-500" />
              </button>
            </div>
          )}
        </div>
        <div className="flex items-center gap-2">
          {uploadedFile ? (
            <>
              <span className="text-xs text-gray-500">PDF loaded</span>
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
            </>
          ) : (
            <>
              <span className="text-xs text-gray-500">Upload PDF to start</span>
              <div className="w-2 h-2 bg-gray-400 rounded-full"></div>
            </>
          )}
        </div>
      </div>

      {/* Document Content */}
      <div className="aspect-[3/2] bg-gray-50 flex items-center justify-center">
        {!uploadedFile ? (
          // Upload Interface
          <div className="w-full max-w-xl mx-auto p-6">
            <div 
              className={`border-2 border-dashed rounded-xl p-8 text-center transition-all duration-200 ${
                isDragOver 
                  ? 'border-orange-500 bg-orange-50' 
                  : 'border-gray-300 hover:border-gray-400'
              }`}
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onDrop={handleDrop}
            >
              <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Upload size={28} className="text-orange-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Upload Your Study Material</h3>
              <p className="text-gray-600 mb-6">Drag and drop your PDF file here, or click to browse</p>
              
              <button
                onClick={handleFileInputClick}
                className="px-6 py-3 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition-colors font-medium"
              >
                Choose PDF File
              </button>
              
              <input
                ref={fileInputRef}
                type="file"
                accept=".pdf"
                onChange={handleFileInputChange}
                className="hidden"
              />
              
              <div className="mt-4 text-sm text-gray-500">
                <p>Supported format: PDF</p>
                <p>Maximum file size: 10MB</p>
              </div>
            </div>
          </div>
        ) : (
          // PDF Preview
          <div className="w-full max-w-2xl mx-auto bg-white shadow-lg rounded-lg overflow-hidden">
            {/* File Info Header */}
            <div className="bg-gray-50 px-4 py-3 border-b border-gray-200">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-orange-100 rounded-lg flex items-center justify-center">
                    <FileText size={16} className="text-orange-600" />
                  </div>
                  <div>
                    <h4 className="text-sm font-medium text-gray-900 truncate">{uploadedFile.name}</h4>
                    <p className="text-xs text-gray-500">
                      {(uploadedFile.size / 1024 / 1024).toFixed(2)} MB
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button 
                    onClick={() => window.open(filePreview, '_blank')}
                    className="p-1.5 hover:bg-gray-200 rounded-lg transition-colors"
                    title="Open in new tab"
                  >
                    <Eye size={14} className="text-gray-500" />
                  </button>
                  <button 
                    onClick={handleDownload}
                    className="p-1.5 hover:bg-gray-200 rounded-lg transition-colors"
                    title="Download file"
                  >
                    <Download size={14} className="text-gray-500" />
                  </button>
                  <button 
                    onClick={handleRemoveFile}
                    className="p-1.5 hover:bg-red-100 rounded-lg transition-colors"
                    title="Remove file"
                  >
                    <X size={14} className="text-red-500" />
                  </button>
                </div>
              </div>
            </div>
            
             {/* PDF Preview */}
             <div className="aspect-[3/2] bg-gradient-to-br from-orange-50 via-white to-gray-50 flex items-center justify-center">
               {isLoading ? (
                 <div className="text-center p-6">
                   <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-3 animate-pulse">
                     <FileText size={24} className="text-orange-600" />
                   </div>
                   <h3 className="text-lg font-semibold text-gray-900 mb-2">Loading PDF...</h3>
                   <p className="text-gray-600">Preparing your document for viewing</p>
                 </div>
               ) : filePreview ? (
                 <iframe
                   src={filePreview}
                   className="w-full h-full rounded-lg"
                   title="PDF Preview"
                   onError={() => setPreviewError(true)}
                 />
               ) : (
                 <div className="text-center p-6">
                   <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-3">
                     <FileText size={24} className="text-orange-600" />
                   </div>
                   <h3 className="text-lg font-semibold text-gray-900 mb-2">{uploadedFile.name}</h3>
                   <p className="text-gray-600 mb-3">PDF Document Loaded</p>
                   <div className="text-sm text-gray-500">
                     <p>• Ready for study tools generation</p>
                     <p>• Flashcards and quizzes available</p>
                     <p>• AI-powered content analysis</p>
                   </div>
                 </div>
               )}
             </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default DocumentViewer;
