import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { 
  Type, 
  AlignLeft, 
  CheckSquare, 
  Circle, 
  ChevronDown, 
  Upload, 
  Calendar, 
  Clock,
  Grid3X3,
  Star
} from 'lucide-react';
import { Separator } from './ui/separator';

interface FormSidebarProps {
  onAddQuestion?: (type: string) => void;
}

export function FormSidebar({ onAddQuestion }: FormSidebarProps) {
  const questionTypes = [
    { icon: Type, label: 'Resposta curta', type: 'short-text' },
    { icon: AlignLeft, label: 'Parágrafo', type: 'paragraph' },
    { icon: Circle, label: 'Múltipla escolha', type: 'radio' },
    { icon: CheckSquare, label: 'Caixas de seleção', type: 'checkbox' },
    { icon: ChevronDown, label: 'Lista suspensa', type: 'dropdown' },
    { icon: Upload, label: 'Upload de arquivo', type: 'file-upload' },
    { icon: Star, label: 'Escala linear', type: 'scale' },
    { icon: Grid3X3, label: 'Grade de múltipla escolha', type: 'grid' },
    { icon: Calendar, label: 'Data', type: 'date' },
    { icon: Clock, label: 'Hora', type: 'time' },
  ];

  return (
    <Card className="w-80 h-fit sticky top-4">
      <CardHeader>
        <CardTitle className="text-center">Adicionar pergunta</CardTitle>
      </CardHeader>
      <CardContent className="space-y-2">
        {questionTypes.map((type, index) => (
          <Button
            key={index}
            variant="ghost"
            className="w-full justify-start gap-2 h-auto p-3"
            onClick={() => onAddQuestion?.(type.type)}
          >
            <type.icon className="h-4 w-4" />
            <span className="text-sm">{type.label}</span>
          </Button>
        ))}
        
        <Separator className="my-4" />
        
        <div className="space-y-2">
          <h4 className="text-sm text-muted-foreground">Configurações</h4>
          <Button variant="ghost" className="w-full justify-start text-sm">
            Obrigatório
          </Button>
          <Button variant="ghost" className="w-full justify-start text-sm">
            Descrição
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}