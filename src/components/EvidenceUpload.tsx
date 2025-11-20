import { useState } from 'react';
import { Button } from './ui/button';
import { Label } from './ui/label';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { X, Camera, Upload } from 'lucide-react';

interface EvidenceUploadProps {
  id: string;
  isChecked: boolean;
  onImageUpload: (id: string, images: File[]) => void;
  images: File[];
}

export function EvidenceUpload({ id, isChecked, onImageUpload, images }: EvidenceUploadProps) {
  const [previewUrls, setPreviewUrls] = useState<string[]>([]);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(event.target.files || []);
    if (files.length > 0) {
      const newImages = [...images, ...files];
      onImageUpload(id, newImages);
      
      // Create preview URLs
      const newUrls = files.map(file => URL.createObjectURL(file));
      setPreviewUrls(prev => [...prev, ...newUrls]);
    }
  };

  const removeImage = (index: number) => {
    const newImages = images.filter((_, i) => i !== index);
    onImageUpload(id, newImages);
    
    // Clean up preview URL
    if (previewUrls[index]) {
      URL.revokeObjectURL(previewUrls[index]);
    }
    setPreviewUrls(prev => prev.filter((_, i) => i !== index));
  };

  if (!isChecked) return null;

  return (
    <div className="mt-2 p-4 border-2 border-dashed border-purple-200 rounded-lg bg-purple-50/50">
      <Label className="text-sm text-purple-700 font-medium">
        📸 Evidência fotográfica obrigatória:
      </Label>
      
      <div className="mt-2 space-y-2">
        {/* Upload Button */}
        <div>
          <input
            type="file"
            accept="image/*"
            multiple
            onChange={handleFileChange}
            className="hidden"
            id={`file-${id}`}
          />
          <Label htmlFor={`file-${id}`}>
            <Button
              type="button"
              variant="outline"
              size="sm"
              className="cursor-pointer border-purple-300 text-purple-700 hover:bg-purple-100"
              asChild
            >
              <span className="flex items-center gap-2">
                <Camera className="h-4 w-4" />
                Adicionar Foto
              </span>
            </Button>
          </Label>
        </div>

        {/* Image Previews */}
        {previewUrls.length > 0 && (
          <div className="grid grid-cols-2 gap-2">
            {previewUrls.map((url, index) => (
              <div key={index} className="relative group">
                <ImageWithFallback
                  src={url}
                  alt={`Evidência ${index + 1}`}
                  className="w-full h-20 object-cover rounded border"
                />
                <Button
                  type="button"
                  variant="destructive"
                  size="sm"
                  className="absolute top-1 right-1 h-6 w-6 p-0 opacity-0 group-hover:opacity-100 transition-opacity"
                  onClick={() => removeImage(index)}
                >
                  <X className="h-3 w-3" />
                </Button>
              </div>
            ))}
          </div>
        )}

        {images.length === 0 && (
          <div className="text-xs text-destructive flex items-center gap-1">
            <Upload className="h-3 w-3" />
            Pelo menos uma foto é obrigatória para este item
          </div>
        )}
      </div>
    </div>
  );
}