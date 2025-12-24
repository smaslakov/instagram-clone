import React, { memo } from 'react';
import Image from 'next/image';
import { X } from 'lucide-react';

export const FilePreview = memo(
  ({
    files,
    setFiles,
  }: {
    files: File[];
    setFiles: (files: File[]) => void;
  }) => {
    return (
      <div>
        <h3 className="text-lg font-semibold">Selected Files:</h3>
        <div className="grid grid-cols-3 gap-2 ">
          {files.map((file, index) => (
            // eslint-disable-next-line react/no-array-index-key
            <div key={index} className="relative">
              <Image
                src={URL.createObjectURL(file)}
                alt={`Preview ${index + 1}`}
                width={200}
                height={200}
                className="w-full h-24 object-cover rounded-md"
              />
              <button
                type="button"
                className="absolute top-0 right-0 bg-red-500 text-white px-2 py-1 rounded-bl-md"
                onClick={() => {
                  const updatedFiles = [...files];
                  updatedFiles.splice(index, 1);
                  setFiles(updatedFiles);
                }}
              >
                <X />
              </button>
            </div>
          ))}
        </div>
      </div>
    );
  },
);
