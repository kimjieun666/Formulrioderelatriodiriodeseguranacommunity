import { useState } from 'react';
import { useForm } from 'react-hook-form@7.55.0';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Card, CardContent, CardHeader } from './components/ui/card';
import { Input } from './components/ui/input';
import { Button } from './components/ui/button';
import { Separator } from './components/ui/separator';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from './components/ui/form';
import { FormQuestion } from './components/FormQuestion';
import { CheckboxQuestion } from './components/CheckboxQuestion';
import { FormSidebar } from './components/FormSidebar';
import { Badge } from './components/ui/badge';
import { toast } from 'sonner@2.0.3';
import { Toaster } from './components/ui/sonner';
import { FileText, Send, RotateCcw } from 'lucide-react';

// Schema de validação
const formSchema = z.object({
  nomeEncarregado: z.string().min(1, 'Nome do encarregado é obrigatório'),
  empresa: z.string().default('Construtora Elevação'),
  data: z.string().min(1, 'Data é obrigatória'),
  local: z.string().min(1, 'Local é obrigatório'),
  horas: z.string().min(1, 'Hora é obrigatória'),
  atividade: z.string().min(1, 'Atividade é obrigatória'),
  nomeLider: z.string().min(1, 'Nome do líder é obrigatório'),
  tarefaExecutada: z.string().min(1, 'Tarefa executada é obrigatória'),
  assinatura: z.string().min(1, 'Assinatura é obrigatória'),
  regrasOuro: z.array(z.string()).default([]),
  documentacao: z.array(z.string()).default([]),
  comportamentoRisco: z.array(z.string()).default([]),
  condicoesRisco: z.array(z.string()).default([]),
  desviosDetalhados: z.array(z.string()).default([]),
  pontosPositivos: z.array(z.string()).default([]),
  avaliacaoLideres: z.record(z.array(z.string())).default({}),
});

type FormData = z.infer<typeof formSchema>;

export default function App() {
  const [evidences, setEvidences] = useState<Record<string, File[]>>({});
  const [currentSection, setCurrentSection] = useState(0);

  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      nomeEncarregado: '',
      empresa: 'Construtora Elevação',
      data: '',
      local: '',
      horas: '',
      atividade: '',
      nomeLider: '',
      tarefaExecutada: '',
      assinatura: '',
      regrasOuro: [],
      documentacao: [],
      comportamentoRisco: [],
      condicoesRisco: [],
      desviosDetalhados: [],
      pontosPositivos: [],
      avaliacaoLideres: {},
    },
  });

  const regrasOuroItems = [
    'Isolamento de Energia',
    'Trabalho em Altura',
    'Espaço Confinado',
    'Equipamentos de Içamento',
    'Bloqueio de Equipamentos'
  ];

  const desviosDocumentacao = [
    'PT válida/autorização/liberação',
    'Checklist (não/mal/executado)',
    'APR /encontra(ADM)',
    'DDS (não é atividade do dia)',
    'PT EK/isolamento/sinalização',
    'Crachá/ASO/treinamentos',
    'Documentos/situações inadequados'
  ];

  const comportamentoRiscoItems = [
    'EPI/EPC obrigatórios (uso inadequado)',
    'Improvisação de ferramentas/equipamentos',
    'Postura inadequada/posição do corpo',
    'Exposição desnecessária em local de risco',
    'Execução de atividades com pressa',
    'Não obtenção de autorização prévia',
    'Descumprimento de procedimentos de segurança',
    'Comunicação inadequada entre equipes'
  ];

  const condicoesRiscoItems = [
    'Acessos/andaimes com problemas físicos',
    'Ferramentas/EPCs danificados ou inadequados',
    'Máquinas em condições físicas precárias',
    'Equipamentos sem inspeção/manutenção adequada',
    'Instalações físicas deterioradas',
    'Infraestrutura deficiente no local',
    'Sinalização de segurança ausente/inadequada',
    'Instalações elétricas inadequadas',
    'Área de trabalho sem isolamento adequado',
    'Iluminação insuficiente no local',
    'Ventilação inadequada em espaços confinados'
  ];

  const desviosEncontradosDetalhados = [
    'Acessórios para trabalho em altura inadequados',
    'DI (Diálogo de Segurança) não realizado adequadamente',
    'Transporte manual de cargas em desconformidade',
    'Manuseio incorreto de produtos químicos',
    'Projeto da Linha SELV não conforme especificações',
    'Proteção contra quedas insuficiente ou inadequada',
    'Organização e limpeza do ambiente deficientes',
    'Andaimes sem APT/projeto/liberação adequados',
    'Operação de içamento de cargas inadequada',
    'Procedimentos de segurança não seguidos',
    'EPIs fornecidos inadequados ou vencidos',
    'Equipamentos de proteção coletiva deficientes',
    'Higienização de EPIs inadequada',
    'Atividades gerando esforço físico excessivo',
    'Sistema de combate a incêndio inadequado',
    'Trabalhos específicos executados sem procedimento',
    'Atividades extras executadas sem autorização',
    'Funcionário em desvio de função',
    'Jornada de trabalho excessiva identificada',
    'Pontos de ancoragem inadequados ou não testados',
    'Execução de atividade diferente da OS',
    'Banheiros químicos sem materiais de higiene básicos',
    'Área de vivência inadequada ou insalubre',
    'Armazenamento inadequado de materiais',
    'Descarte incorreto de resíduos'
  ];

  const pontosPositivosItems = [
    'Checklist devidamente atendido',
    'APT correta e conforme procedimento',
    'DDS realizadas adequadamente',
    'PT com todos os recursos/comunicação adequados',
    'Uso adequado de EPIs/EPCs',
    'Procedimentos de segurança seguidos',
    'Organização e limpeza do ambiente',
    'Comunicação eficiente entre equipes'
  ];

  const avaliacaoCaracteristicas = [
    'Conhecimento',
    'Planejamento',
    'Cumprimento de metas',
    'Resolução de problemas',
    'Liderança',
    'Receptividade'
  ];

  const notasOptions = ['1', '2', '3', '4', '5'];

  const handleEvidenceUpload = (id: string, images: File[]) => {
    setEvidences(prev => ({
      ...prev,
      [id]: images
    }));
  };

  const handleCheckboxArrayChange = (fieldName: keyof FormData, value: string, checked: boolean) => {
    const currentValues = form.getValues(fieldName) as string[];
    let newValues: string[];

    if (checked) {
      newValues = [...currentValues, value];
    } else {
      newValues = currentValues.filter(item => item !== value);
      const id = `${fieldName}-${value}`;
      setEvidences(prev => {
        const newEvidences = { ...prev };
        delete newEvidences[id];
        return newEvidences;
      });
    }

    form.setValue(fieldName, newValues as any);
  };

  const validateEvidences = () => {
    const formData = form.getValues();
    const allCheckedItems: string[] = [];

    formData.regrasOuro.forEach(item => allCheckedItems.push(`regrasOuro-${item}`));
    formData.documentacao.forEach(item => allCheckedItems.push(`documentacao-${item}`));
    formData.comportamentoRisco.forEach(item => allCheckedItems.push(`comportamentoRisco-${item}`));
    formData.condicoesRisco.forEach(item => allCheckedItems.push(`condicoesRisco-${item}`));
    formData.desviosDetalhados.forEach(item => allCheckedItems.push(`desviosDetalhados-${item}`));
    formData.pontosPositivos.forEach(item => allCheckedItems.push(`pontosPositivos-${item}`));

    const itemsWithoutEvidence = allCheckedItems.filter(id => 
      !evidences[id] || evidences[id].length === 0
    );

    return itemsWithoutEvidence.length === 0;
  };

  const onSubmit = (data: FormData) => {
    if (!validateEvidences()) {
      toast.error('Todos os itens marcados devem ter pelo menos uma evidência fotográfica!');
      return;
    }

    console.log('Dados do formulário:', data);
    console.log('Evidências:', evidences);
    toast.success('Relatório salvo com sucesso!');
  };

  const clearForm = () => {
    form.reset();
    setEvidences({});
    toast.success('Formulário limpo com sucesso!');
  };

  return (
    <>
      <Toaster />
      <div className="min-h-screen bg-gradient-to-br from-purple-50 to-indigo-50">
        {/* Header */}
        <div className="bg-white border-b border-purple-200 sticky top-0 z-10">
          <div className="max-w-7xl mx-auto px-4 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-purple-100 rounded-lg">
                  <FileText className="h-6 w-6 text-purple-600" />
                </div>
                <div>
                  <h1 className="text-xl text-purple-900">Relatório Diário de Segurança</h1>
                  <p className="text-sm text-purple-600">Elevação Trecho GVM</p>
                </div>
              </div>
              <Badge variant="secondary" className="bg-purple-100 text-purple-700">
                Construtora Elevação
              </Badge>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 py-8">
          <div className="flex gap-6">
            {/* Main Content */}
            <div className="flex-1 space-y-6">
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                  
                  {/* Informações Básicas */}
                  <FormQuestion 
                    title="Informações Básicas do Relatório" 
                    description="Preencha os dados básicos para identificação do relatório"
                    questionNumber={1}
                  >
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <FormField
                        control={form.control}
                        name="nomeEncarregado"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Nome do Encarregado</FormLabel>
                            <FormControl>
                              <Input {...field} placeholder="Digite o nome completo" />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="empresa"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Empresa</FormLabel>
                            <FormControl>
                              <Input {...field} readOnly className="bg-muted" />
                            </FormControl>
                          </FormItem>
                        )}
                      />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
                      <FormField
                        control={form.control}
                        name="data"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Data</FormLabel>
                            <FormControl>
                              <Input type="date" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="local"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Local</FormLabel>
                            <FormControl>
                              <Input {...field} placeholder="Local da atividade" />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="horas"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Hora</FormLabel>
                            <FormControl>
                              <Input type="time" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                      <FormField
                        control={form.control}
                        name="atividade"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Atividade</FormLabel>
                            <FormControl>
                              <Input {...field} placeholder="Descrição da atividade" />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="tarefaExecutada"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Tarefa Executada</FormLabel>
                            <FormControl>
                              <Input {...field} placeholder="Tarefa específica" />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>

                    <FormField
                      control={form.control}
                      name="nomeLider"
                      render={({ field }) => (
                        <FormItem className="mt-4">
                          <FormLabel>Nome do líder da atividade/ Frente de Serviço</FormLabel>
                          <FormControl>
                            <Input {...field} placeholder="Nome do responsável" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </FormQuestion>

                  {/* Regras de Ouro */}
                  <FormQuestion 
                    title="Regras de Ouro Associadas" 
                    description="Selecione as regras de ouro aplicáveis à atividade e forneça evidências"
                    questionNumber={2}
                  >
                    <CheckboxQuestion
                      options={regrasOuroItems}
                      selectedValues={form.watch('regrasOuro')}
                      onSelectionChange={(value, checked) => 
                        handleCheckboxArrayChange('regrasOuro', value, checked)
                      }
                      evidences={evidences}
                      onEvidenceUpload={handleEvidenceUpload}
                      fieldName="regrasOuro"
                    />
                  </FormQuestion>

                  {/* Documentação */}
                  <FormQuestion 
                    title="Desvios de Documentação" 
                    description="Identifique desvios relacionados à documentação obrigatória"
                    questionNumber={3}
                  >
                    <CheckboxQuestion
                      options={desviosDocumentacao}
                      selectedValues={form.watch('documentacao')}
                      onSelectionChange={(value, checked) => 
                        handleCheckboxArrayChange('documentacao', value, checked)
                      }
                      evidences={evidences}
                      onEvidenceUpload={handleEvidenceUpload}
                      fieldName="documentacao"
                    />
                  </FormQuestion>

                  {/* Comportamento de Risco */}
                  <FormQuestion 
                    title="Comportamentos de Risco Observados" 
                    description="Identifique comportamentos inadequados que geram risco"
                    questionNumber={4}
                  >
                    <CheckboxQuestion
                      options={comportamentoRiscoItems}
                      selectedValues={form.watch('comportamentoRisco')}
                      onSelectionChange={(value, checked) => 
                        handleCheckboxArrayChange('comportamentoRisco', value, checked)
                      }
                      evidences={evidences}
                      onEvidenceUpload={handleEvidenceUpload}
                      fieldName="comportamentoRisco"
                    />
                  </FormQuestion>

                  {/* Condições de Risco */}
                  <FormQuestion 
                    title="Condições de Risco Identificadas" 
                    description="Identifique condições de risco no ambiente"
                    questionNumber={5}
                  >
                    <CheckboxQuestion
                      options={condicoesRiscoItems}
                      selectedValues={form.watch('condicoesRisco')}
                      onSelectionChange={(value, checked) => 
                        handleCheckboxArrayChange('condicoesRisco', value, checked)
                      }
                      evidences={evidences}
                      onEvidenceUpload={handleEvidenceUpload}
                      fieldName="condicoesRisco"
                    />
                  </FormQuestion>

                  {/* Desvios Específicos */}
                  <FormQuestion 
                    title="Desvios Específicos Identificados" 
                    description="Desvios específicos de segurança identificados durante a inspeção"
                    questionNumber={6}
                  >
                    <CheckboxQuestion
                      options={desviosEncontradosDetalhados}
                      selectedValues={form.watch('desviosDetalhados')}
                      onSelectionChange={(value, checked) => 
                        handleCheckboxArrayChange('desviosDetalhados', value, checked)
                      }
                      evidences={evidences}
                      onEvidenceUpload={handleEvidenceUpload}
                      fieldName="desviosDetalhados"
                    />
                  </FormQuestion>

                  {/* Pontos Positivos */}
                  <FormQuestion 
                    title="Pontos Positivos" 
                    description="Registre os aspectos positivos observados"
                    questionNumber={7}
                  >
                    <CheckboxQuestion
                      options={pontosPositivosItems}
                      selectedValues={form.watch('pontosPositivos')}
                      onSelectionChange={(value, checked) => 
                        handleCheckboxArrayChange('pontosPositivos', value, checked)
                      }
                      evidences={evidences}
                      onEvidenceUpload={handleEvidenceUpload}
                      fieldName="pontosPositivos"
                    />
                  </FormQuestion>

                  {/* Avaliação de Líderes */}
                  <FormQuestion 
                    title="Avaliação de Líderes de Atividade" 
                    description="Avalie as características de liderança (escala de 1 a 5)"
                    questionNumber={8}
                  >
                    <div className="space-y-6">
                      {avaliacaoCaracteristicas.map((caracteristica, index) => {
                        const fieldKey = caracteristica.toLowerCase().replace(/\s+/g, '');
                        const currentNotes = form.watch(`avaliacaoLideres.${fieldKey}`) as string[] || [];
                        
                        return (
                          <div key={index} className="p-4 border rounded-lg bg-muted/30">
                            <div className="space-y-3">
                              <h4 className="font-medium">{caracteristica}</h4>
                              <div className="flex items-center justify-between">
                                <span className="text-sm text-muted-foreground">Avaliação:</span>
                                <div className="flex space-x-3">
                                  {notasOptions.map((nota) => {
                                    const isChecked = currentNotes.includes(nota);
                                    return (
                                      <Button
                                        key={nota}
                                        type="button"
                                        variant={isChecked ? "default" : "outline"}
                                        size="sm"
                                        className="w-8 h-8 p-0"
                                        onClick={() => {
                                          const current = form.getValues(`avaliacaoLideres.${fieldKey}`) || [];
                                          let newValues: string[];
                                          
                                          if (isChecked) {
                                            newValues = current.filter(n => n !== nota);
                                          } else {
                                            newValues = [...current, nota];
                                          }
                                          
                                          form.setValue(`avaliacaoLideres.${fieldKey}`, newValues);
                                        }}
                                      >
                                        {nota}
                                      </Button>
                                    );
                                  })}
                                </div>
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </FormQuestion>

                  {/* Assinatura */}
                  <FormQuestion 
                    title="Assinatura Digital" 
                    description="Confirme sua identidade para validar o relatório"
                    questionNumber={9}
                    required
                  >
                    <FormField
                      control={form.control}
                      name="assinatura"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Digite seu nome completo</FormLabel>
                          <FormControl>
                            <Input {...field} placeholder="Nome completo do responsável" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </FormQuestion>

                  {/* Botões de Ação */}
                  <Card>
                    <CardContent className="p-6">
                      <div className="flex justify-between items-center">
                        <Button type="button" variant="outline" onClick={clearForm} className="flex items-center gap-2">
                          <RotateCcw className="h-4 w-4" />
                          Limpar Formulário
                        </Button>
                        <Button type="submit" className="flex items-center gap-2 bg-purple-600 hover:bg-purple-700">
                          <Send className="h-4 w-4" />
                          Enviar Relatório
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </form>
              </Form>
            </div>

            {/* Sidebar */}
            <div className="hidden lg:block">
              <FormSidebar />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}