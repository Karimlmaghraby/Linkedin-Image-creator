
import React from 'react';

interface ImageCardProps {
  title: string;
  imageUrl: string | null;
  isEmpty?: boolean;
  emptyText?: string;
}

const ImageCard: React.FC<ImageCardProps> = ({ title, imageUrl, isEmpty = false, emptyText = 'Awaiting generation' }) => {
  return (
    <div className="w-full bg-white rounded-xl shadow-lg overflow-hidden flex flex-col">
      <h3 className="text-lg font-semibold text-gray-700 py-3 px-4 bg-gray-50 border-b">{title}</h3>
      <div className="aspect-square w-full flex items-center justify-center p-2 bg-gray-100">
        {imageUrl ? (
          <img src={imageUrl} alt={title} className="w-full h-full object-contain rounded-md" />
        ) : (
          <div className="text-center text-gray-500 p-4">
            {isEmpty && (
              <svg className="mx-auto h-12 w-12 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                <path vectorEffect="non-scaling-stroke" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14" />
              </svg>
            )}
            <span className="mt-2 block text-sm font-medium">{emptyText}</span>
          </div>
        )}
      </div>
    </div>
  );
};

export default ImageCard;
