'use client';

import React, { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogTrigger,
} from '@/app/components/ui/dialog';
import Image from 'next/image';
import { ImagePlus } from 'lucide-react';
import { createPost } from '@/app/components/components/addPostModal/api/createPost';
import { FilePreview } from '@/app/components/components/addPostModal/filePreview';

export function AddPostModal() {
  const [files, setFiles] = useState<File[]>([]);
  const [description, setDescription] = useState<string>('');
  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files) {
      const newFiles = Array.from(event.target.files || []);
      if (files.length + newFiles.length <= 5) {
        setFiles((prevFiles) => [...prevFiles, ...newFiles]);
      } else {
        alert('You can only upload up to 5 files.');
      }
    }
  };

  const handleDrop = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    if (event.dataTransfer && event.dataTransfer.files) {
      const newFiles = Array.from(event.dataTransfer.files);
      if (files.length + newFiles.length <= 5) {
        setFiles((prevFiles) => [...prevFiles, ...newFiles]);
      } else {
        alert('You can only upload up to 5 files.');
      }
    }
  };

  const handleDragOver = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
  };

  const handleSubmit = async () => {
    if (files.length === 0) {
      alert('No files selected');
      return;
    }

    try {
      await createPost(files, description);
      alert('Post created successfully!');
    } catch (error) {
      alert('Failed to create post. Please try again.');
    }
  };

  return (
    <Dialog
      onOpenChange={(open) => {
        if (!open) {
          setFiles([]);
          setDescription('');
        }
      }}
    >
      <DialogTrigger asChild>
        <button type="button" className="hover:bg-gray-300 rounded-lg p-2">
          <Image
            src="/icons/addContentBtn.svg"
            alt="Add Content"
            width={20}
            height={20}
          />
        </button>
      </DialogTrigger>
      <DialogContent onDragOver={handleDragOver} onDrop={handleDrop}>
        <DialogTitle className="mx-auto">Create New Post</DialogTitle>
        {/* File Drop Zone */}
        <div className="flex flex-col items-center justify-center cursor-pointer min-h-80">
          <div className="flex flex-col items-center justify-center">
            <ImagePlus className="text-gray-500" size={100} />
            <p className="text-gray-500 text-xl">Drag photos and videos here</p>
          </div>
          <button
            type="button"
            onClick={() => document.getElementById('fileInput')?.click()}
            className="bg-blue-500 text-white px-4 py-2 mt-4 rounded-md hover:bg-blue-600"
          >
            Select From Computer
          </button>
          <input
            id="fileInput"
            type="file"
            accept="image/*,video/*"
            multiple
            style={{ display: 'none' }}
            onChange={handleFileChange}
          />
        </div>

        {/* Uploaded Files Preview */}
        {files.length > 0 && <FilePreview files={files} setFiles={setFiles} />}

        {/* Description Input */}
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Write a caption..."
          className="w-full p-2 mt-4 text-gray-500 font-normal border border-gray-500 rounded-md focus:outline-none focus:border-blue-500"
        />

        {/* Submit Button */}
        <button
          className="bg-blue-500 text-white px-4 py-2 mt-4 w-full rounded-md hover:bg-blue-600"
          type="button"
          onClick={handleSubmit}
        >
          Post
        </button>
      </DialogContent>
    </Dialog>
  );
}
