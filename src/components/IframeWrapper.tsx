import React, { useState, useEffect } from 'react';
import { iframeConfig } from '@/config/iframeConfig';
import { Loader2 } from 'lucide-react';

interface IframeWrapperProps {
  src: string;
  title?: string;
  className?: string;
}

export const IframeWrapper: React.FC<IframeWrapperProps> = ({ src, title, className }) => {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setLoading(true);
    setError(null);
  }, [src]);

  const handleLoad = () => {
    setLoading(false);
  };

  const handleError = () => {
    setLoading(false);
    setError('Failed to load external service');
  };

  return (
    <div className={`relative w-full h-full bg-white rounded-lg shadow-sm overflow-hidden flex flex-col ${className || ''}`}>
      {loading && (
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-gray-50 z-10">
          <Loader2 className="w-8 h-8 text-blue-600 animate-spin mb-2" />
          <span className="text-sm text-gray-500">Loading external service...</span>
        </div>
      )}
      
      {error ? (
        <div className="flex-1 flex items-center justify-center text-red-500">
          {error}
        </div>
      ) : (
        <iframe
          src={src}
          title={title || "External Service"}
          style={iframeConfig.style}
          {...iframeConfig.attributes}
          onLoad={handleLoad}
          onError={handleError}
          className="flex-1"
        />
      )}
    </div>
  );
};
