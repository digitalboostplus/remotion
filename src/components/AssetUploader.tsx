import React, { useState, useCallback } from 'react';

interface AssetUploaderProps {
  onFilesSelected: (files: File[]) => void;
  acceptedTypes?: string[];
}

export const AssetUploader: React.FC<AssetUploaderProps> = ({
  onFilesSelected,
  acceptedTypes = ['image/*', 'video/*', 'audio/*', '.ttf', '.otf', '.woff', '.woff2'],
}) => {
  const [isDragOver, setIsDragOver] = useState(false);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
  }, []);

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setIsDragOver(false);
      const files = Array.from(e.dataTransfer.files);
      onFilesSelected(files);
    },
    [onFilesSelected]
  );

  const handleFileInput = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      if (e.target.files) {
        const files = Array.from(e.target.files);
        onFilesSelected(files);
      }
    },
    [onFilesSelected]
  );

  return (
    <div
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      style={{
        border: `2px dashed ${isDragOver ? '#0071E3' : '#D1D1D6'}`,
        borderRadius: 16,
        padding: 48,
        textAlign: 'center',
        backgroundColor: isDragOver ? 'rgba(0, 113, 227, 0.04)' : '#FFFFFF',
        transition: 'all 250ms ease',
        cursor: 'pointer',
      }}
    >
      <input
        type="file"
        multiple
        accept={acceptedTypes.join(',')}
        onChange={handleFileInput}
        style={{ display: 'none' }}
        id="asset-file-input"
      />
      <label
        htmlFor="asset-file-input"
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 16,
          cursor: 'pointer',
        }}
      >
        {/* Upload Icon */}
        <svg
          width="48"
          height="48"
          viewBox="0 0 24 24"
          fill="none"
          stroke={isDragOver ? '#0071E3' : '#86868B'}
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          style={{ transition: 'stroke 250ms ease' }}
        >
          <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
          <polyline points="17,8 12,3 7,8" />
          <line x1="12" y1="3" x2="12" y2="15" />
        </svg>

        <div>
          <p
            style={{
              fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, sans-serif',
              fontSize: 17,
              fontWeight: 600,
              color: '#1D1D1F',
              margin: 0,
            }}
          >
            Drop files here
          </p>
          <p
            style={{
              fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, sans-serif',
              fontSize: 14,
              fontWeight: 400,
              color: '#86868B',
              margin: '8px 0 0 0',
            }}
          >
            or <span style={{ color: '#0071E3' }}>browse</span> to upload
          </p>
        </div>

        <p
          style={{
            fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, sans-serif',
            fontSize: 12,
            fontWeight: 400,
            color: '#86868B',
            margin: '8px 0 0 0',
          }}
        >
          Images, Videos, Audio, Fonts
        </p>
      </label>
    </div>
  );
};
