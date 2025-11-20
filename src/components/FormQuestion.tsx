import { ReactNode } from 'react';
import { Card, CardContent } from './ui/card';
import { Label } from './ui/label';
import { Badge } from './ui/badge';

interface FormQuestionProps {
  title: string;
  description?: string;
  required?: boolean;
  children: ReactNode;
  questionNumber?: number;
}

export function FormQuestion({ 
  title, 
  description, 
  required = false, 
  children, 
  questionNumber 
}: FormQuestionProps) {
  return (
    <Card className="border-l-4 border-l-primary">
      <CardContent className="p-6">
        <div className="space-y-4">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              {questionNumber && (
                <Badge variant="outline" className="bg-primary text-primary-foreground">
                  {questionNumber}
                </Badge>
              )}
              <Label className="text-lg">
                {title}
                {required && <span className="text-destructive ml-1">*</span>}
              </Label>
            </div>
            {description && (
              <p className="text-sm text-muted-foreground">{description}</p>
            )}
          </div>
          <div>{children}</div>
        </div>
      </CardContent>
    </Card>
  );
}