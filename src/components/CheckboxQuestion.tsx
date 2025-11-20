import { Checkbox } from './ui/checkbox';
import { Label } from './ui/label';
import { EvidenceUpload } from './EvidenceUpload';
import { AlertTriangle, CheckCircle } from 'lucide-react';

interface CheckboxQuestionProps {
  options: string[];
  selectedValues: string[];
  onSelectionChange: (value: string, checked: boolean) => void;
  evidences: Record<string, File[]>;
  onEvidenceUpload: (id: string, images: File[]) => void;
  fieldName: string;
}

export function CheckboxQuestion({
  options,
  selectedValues,
  onSelectionChange,
  evidences,
  onEvidenceUpload,
  fieldName
}: CheckboxQuestionProps) {
  return (
    <div className="space-y-3">
      {options.map((option, index) => {
        const isChecked = selectedValues.includes(option);
        const evidenceId = `${fieldName}-${option}`;
        const hasEvidence = evidences[evidenceId] && evidences[evidenceId].length > 0;
        
        return (
          <div key={index} className="space-y-2">
            <div className="flex items-center space-x-3 p-3 rounded-lg hover:bg-purple-50 transition-colors border border-transparent hover:border-purple-200">
              <Checkbox
                id={`${fieldName}-${index}`}
                checked={isChecked}
                onCheckedChange={(checked) => onSelectionChange(option, checked as boolean)}
              />
              <Label 
                htmlFor={`${fieldName}-${index}`} 
                className="flex-1 cursor-pointer"
              >
                {option}
              </Label>
              {isChecked && !hasEvidence && (
                <AlertTriangle className="h-4 w-4 text-destructive" />
              )}
              {isChecked && hasEvidence && (
                <CheckCircle className="h-4 w-4 text-green-600" />
              )}
            </div>
            <EvidenceUpload
              id={evidenceId}
              isChecked={isChecked}
              onImageUpload={onEvidenceUpload}
              images={evidences[evidenceId] || []}
            />
          </div>
        );
      })}
    </div>
  );
}