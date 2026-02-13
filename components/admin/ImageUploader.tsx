"use client";

import { useState, useRef, useCallback } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { uploadProductImage } from "@/lib/services/productService";
import { UploadIcon } from "@/components/ui";

interface ImageUploaderProps {
  images: { src: string; alt: string }[];
  onChange: (images: { src: string; alt: string }[]) => void;
  maxImages?: number;
}

export function ImageUploader({
  images,
  onChange,
  maxImages = 5,
}: ImageUploaderProps) {
  const [isUploading, setIsUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [dragOver, setDragOver] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFiles = useCallback(
    async (files: FileList | null) => {
      if (!files || files.length === 0) return;

      const remaining = maxImages - images.length;
      if (remaining <= 0) return;

      const filesToUpload = Array.from(files).slice(0, remaining);
      setIsUploading(true);
      setUploadProgress(0);

      try {
        const newImages: { src: string; alt: string }[] = [];
        for (let i = 0; i < filesToUpload.length; i++) {
          const file = filesToUpload[i];
          const url = await uploadProductImage(file);
          newImages.push({
            src: url,
            alt: file.name.replace(/\.[^/.]+$/, ""),
          });
          setUploadProgress(((i + 1) / filesToUpload.length) * 100);
        }
        onChange([...images, ...newImages]);
      } catch (error) {
        console.error("Upload failed:", error);
      }

      setIsUploading(false);
      setUploadProgress(0);
    },
    [images, maxImages, onChange]
  );

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setDragOver(false);
      handleFiles(e.dataTransfer.files);
    },
    [handleFiles]
  );

  const handleRemoveImage = (index: number) => {
    const updated = images.filter((_, i) => i !== index);
    onChange(updated);
  };

  return (
    <div className="space-y-4">
      <label className="block text-sm font-medium text-text-secondary mb-2">
        Product Images ({images.length}/{maxImages})
      </label>

      {/* Existing Images */}
      {images.length > 0 && (
        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-3">
          {images.map((image, index) => (
            <div
              key={index}
              className="relative group aspect-square rounded-lg overflow-hidden border border-white/10"
            >
              <Image
                src={image.src}
                alt={image.alt}
                fill
                className="object-cover"
              />
              <button
                type="button"
                onClick={() => handleRemoveImage(index)}
                className="absolute top-1 right-1 w-6 h-6 bg-red-500/80 hover:bg-red-500 rounded-full flex items-center justify-center text-white text-xs opacity-0 group-hover:opacity-100 transition-opacity"
              >
                &times;
              </button>
              {index === 0 && (
                <span className="absolute bottom-1 left-1 text-[10px] bg-rose-gold/90 text-black px-1.5 py-0.5 rounded font-medium">
                  Main
                </span>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Upload Zone */}
      {images.length < maxImages && (
        <div
          onDrop={handleDrop}
          onDragOver={(e) => {
            e.preventDefault();
            setDragOver(true);
          }}
          onDragLeave={() => setDragOver(false)}
          onClick={() => fileInputRef.current?.click()}
          className={cn(
            "border-2 border-dashed rounded-lg p-8 text-center cursor-pointer transition-colors",
            dragOver
              ? "border-rose-gold bg-rose-gold/5"
              : "border-white/20 hover:border-white/40"
          )}
        >
          {isUploading ? (
            <div className="space-y-3">
              <div className="w-8 h-8 border-2 border-rose-gold/30 border-t-rose-gold rounded-full animate-spin mx-auto" />
              <p className="text-sm text-text-secondary">
                Uploading... {Math.round(uploadProgress)}%
              </p>
              <div className="w-full max-w-xs mx-auto bg-white/10 rounded-full h-1.5">
                <div
                  className="bg-rose-gold h-1.5 rounded-full transition-all duration-300"
                  style={{ width: `${uploadProgress}%` }}
                />
              </div>
            </div>
          ) : (
            <div className="space-y-2">
              <UploadIcon
                size={32}
                className="mx-auto text-text-muted"
              />
              <p className="text-sm text-text-secondary">
                Drag & drop images here, or click to browse
              </p>
              <p className="text-xs text-text-muted">
                PNG, JPG, WebP up to 5MB each
              </p>
            </div>
          )}

          <input
            ref={fileInputRef}
            type="file"
            accept="image/png,image/jpeg,image/webp"
            multiple
            onChange={(e) => handleFiles(e.target.files)}
            className="hidden"
          />
        </div>
      )}
    </div>
  );
}