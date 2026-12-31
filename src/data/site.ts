import { Blocks, Building2, ChartNoAxesCombined, GraduationCap, HardHat, PenTool } from "lucide-react";

// As frentes abaixo representam a visão de longo prazo da OKA, não um catálogo de serviços já executados.
export const fronts = [
  { name: "OKA Projetos", description: "Da ideia aos desenhos e às decisões que fazem um projeto ganhar forma.", icon: PenTool, services: ["Estudos preliminares", "Projetos", "Compatibilização"] },
  { name: "OKA BIM", description: "Aprender, modelar e aplicar tecnologia para enxergar antes de construir.", icon: Blocks, services: ["Revit", "Modelagem BIM", "Coordenação"] },
  { name: "OKA Gestão", description: "Planejamento, orçamento e acompanhamento para reduzir improvisos.", icon: ChartNoAxesCombined, services: ["Planejamento", "Orçamento", "Controle"] },
  { name: "OKA Engenharia", description: "A construção responsável como uma etapa futura da nossa trajetória.", icon: HardHat, services: ["Gerenciamento", "Qualidade", "Execução"] },
  { name: "OKA Desenvolvimento", description: "A visão de transformar terrenos e oportunidades em empreendimentos viáveis.", icon: Building2, services: ["Estudos", "Viabilidade", "Desenvolvimento imobiliário"] },
  { name: "OKA Escola", description: "Um espaço para registrar estudos, experimentos e aprendizados reais.", icon: GraduationCap, services: ["Projeto Escola #001", "Bastidores", "Conhecimento"] },
];

export const method = ["Entender", "Aprender", "Fazer", "Documentar", "Evoluir"];
