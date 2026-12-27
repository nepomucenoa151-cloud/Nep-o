/**
 * Configuração central e editável do produto digital.
 * Altere CHECKOUT_URL, PRODUCT_PRICE e PRODUCT_CONDITIONS conforme sua plataforma de pagamento.
 */

export const CHECKOUT_URL = 'https://pay.wiapy.com/O-AifdQ-fKO';

export const PRODUCT_CONFIG = {
  brand: 'ATLAS DO MECÂNICO',
  edition: 'HÍBRIDOS E ELÉTRICOS',
  price: 'R$ 27,90',
  paymentLabel: 'Pagamento único',
  accessLabel: 'Acesso digital',
  highlightsSummary: '6 MÓDULOS TÉCNICOS + 2 BÔNUS EXCLUSIVOS',
  trustLine: 'Pagamento seguro | Material digital | Acesso após confirmação do pagamento.',
  checkoutUrl: CHECKOUT_URL,
  supportEmail: 'contato@atlasdomecanico.com.br',
} as const;

export const IMAGES = {
  heroPowertrain: '/src/assets/images/hero_ev_powertrain_1798209784243.jpg',
  modSafety: '/src/assets/images/mod_hv_safety_1798209783898.jpg',
  modBattery12v: '/src/assets/images/mod_battery_12v_1798209784484.jpg',
  modCooling: '/src/assets/images/mod_cooling_system_1798209784407.jpg',
  modRegenEcvt: '/src/assets/images/mod_regenerative_ecvt_1798209784573.jpg',
  modCellDiagnosis: '/src/assets/images/mod_cell_diagnosis_1798209784663.jpg',
} as const;

export interface ProblemItem {
  id: string;
  title: string;
  icon: 'zap' | 'activity' | 'battery' | 'shield' | 'thermometer' | 'disc';
}

export const MECHANIC_PROBLEMS: ProblemItem[] = [
  { id: 'hv-fear', title: 'Medo de trabalhar com alta tensão.', icon: 'zap' },
  { id: 'elec-diag', title: 'Dificuldade para diagnosticar falhas elétricas.', icon: 'activity' },
  { id: 'bat-12v', title: 'Dúvidas sobre baterias auxiliares de 12V.', icon: 'battery' },
  { id: 'insulation', title: 'Falhas de isolamento que impedem o modo Ready.', icon: 'shield' },
  { id: 'cooling', title: 'Problemas de arrefecimento.', icon: 'thermometer' },
  { id: 'regen-brake', title: 'Insegurança na manutenção dos freios regenerativos.', icon: 'disc' },
];

export const SOLUTION_HIGHLIGHTS = [
  'Conteúdo dividido em seis módulos.',
  'Explicações técnicas organizadas.',
  'Tabelas de consulta.',
  'Diagramas ilustrativos.',
  'Checklists práticos.',
  'Material digital para consulta.',
];

export interface ModuleItem {
  number: string;
  title: string;
  description: string;
  topics: string[];
  icon: 'shield' | 'battery' | 'alert' | 'thermometer' | 'cog' | 'cpu';
  image?: string;
  imageAlt?: string;
  useDiagram?: boolean;
}

export const ATLAS_MODULES: ModuleItem[] = [
  {
    number: '01',
    title: 'PROTOCOLO DE DESENERGIZAÇÃO E SEGURANÇA',
    description:
      'Aprenda os fundamentos da segurança em alta tensão, equipamentos de proteção, Service Plug, descarga de capacitores e verificação de ausência de tensão.',
    topics: ['EPIs Classe 0', 'Service Plug', 'Ausência de tensão'],
    icon: 'shield',
    image: IMAGES.modSafety,
    imageAlt: 'Técnico com luvas isoladas de alta tensão desconectando o Service Plug em veículo híbrido',
  },
  {
    number: '02',
    title: 'BATERIA AUXILIAR 12V E CARROS MORTOS',
    description:
      'Entenda por que o veículo pode não entrar em modo Ready, como diagnosticar a bateria auxiliar e como investigar o funcionamento do conversor DC-DC.',
    topics: ['Modo Ready', 'Bateria AGM 12V', 'Conversor DC-DC'],
    icon: 'battery',
    image: IMAGES.modBattery12v,
    imageAlt: 'Bateria auxiliar 12V ao lado do conversor DC-DC com multímetro automotivo posicionado para medição',
  },
  {
    number: '03',
    title: 'FALHAS DE ISOLAMENTO ELÉTRICO',
    description:
      'Compreenda o código P0AA6, as possíveis causas de fuga de corrente e o raciocínio de diagnóstico por componentes.',
    topics: ['Código P0AA6', 'Fuga de corrente', 'Isolamento HV'],
    icon: 'alert',
    useDiagram: true,
  },
  {
    number: '04',
    title: 'ARREFECIMENTO DE BATERIAS E INVERSORES',
    description:
      'Conheça os circuitos de arrefecimento, os fluidos específicos, os procedimentos de sangria e os cuidados com bombas elétricas.',
    topics: ['Fluidos específicos', 'Sangria', 'Bombas elétricas'],
    icon: 'thermometer',
    image: IMAGES.modCooling,
    imageAlt: 'Corte técnico do sistema de arrefecimento líquido de bateria de veículo elétrico e inversor',
  },
  {
    number: '05',
    title: 'FREIOS REGENERATIVOS E TRANSMISSÃO e-CVT',
    description:
      'Entenda o funcionamento dos freios regenerativos, os cuidados na troca de pastilhas, a sangria e os fundamentos da transmissão híbrida e-CVT.',
    topics: ['Troca de pastilhas', 'Sangria assistida', 'Sistema e-CVT'],
    icon: 'cog',
    image: IMAGES.modRegenEcvt,
    imageAlt: 'Conjunto em corte de transmissão híbrida e-CVT e sistema de freio regenerativo a disco',
  },
  {
    number: '06',
    title: 'DIAGNÓSTICO DE DEGRADAÇÃO E DESBALANCEAMENTO DE CÉLULAS',
    description:
      'Aprenda a interpretar parâmetros do scanner, tensão dos blocos, resistência interna, SOH e critérios para avaliar reparo ou substituição.',
    topics: ['Tensão de blocos', 'Resistência interna', 'SOH no scanner'],
    icon: 'cpu',
    image: IMAGES.modCellDiagnosis,
    imageAlt: 'Células prismáticas de bateria de lítio com barramentos e pontas de teste de diagnóstico',
  },
];

export interface BenefitItem {
  title: string;
  icon: 'layers' | 'clipboard' | 'search' | 'cpu' | 'wrench' | 'book';
}

export const ATLAS_BENEFITS: BenefitItem[] = [
  { title: 'Compreensão dos sistemas híbridos e elétricos.', icon: 'layers' },
  { title: 'Mais organização no diagnóstico.', icon: 'clipboard' },
  { title: 'Consulta rápida de informações.', icon: 'search' },
  { title: 'Conhecimento sobre os principais componentes.', icon: 'cpu' },
  { title: 'Melhor compreensão dos procedimentos de manutenção.', icon: 'wrench' },
  { title: 'Apoio técnico para a rotina profissional.', icon: 'book' },
];

export const TARGET_AUDIENCE = [
  'Mecânicos automotivos.',
  'Proprietários de oficinas.',
  'Técnicos automotivos.',
  'Profissionais que desejam estudar veículos híbridos.',
  'Profissionais que desejam ampliar seus conhecimentos sobre veículos elétricos.',
];

export interface FaqItem {
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'O Atlas é digital?',
    answer: 'Sim. O material é disponibilizado em formato digital.',
  },
  {
    question: 'Para quem é indicado?',
    answer: 'Para mecânicos, técnicos e profissionais automotivos interessados em sistemas híbridos e elétricos.',
  },
  {
    question: 'Quantos módulos estão incluídos?',
    answer: 'São seis módulos técnicos e dois bônus.',
  },
  {
    question: 'Preciso ter experiência com veículos híbridos?',
    answer: 'Conhecimentos básicos de mecânica e eletricidade automotiva ajudam no aproveitamento do conteúdo.',
  },
  {
    question: 'O material substitui o manual da montadora?',
    answer: 'Não. Procedimentos específicos devem sempre ser confirmados na documentação oficial do fabricante.',
  },
];

export const CHECKLIST_PREVIEW_SECTIONS = [
  {
    group: 'Identificação e Sintoma',
    items: [
      'Dados do veículo (marca, modelo, ano, placa e km)',
      'Tipo de arquitetura: HEV, PHEV ou BEV',
      'Relato exato do cliente e condições em que a falha ocorre',
      'Alertas visíveis no painel (Ready ausente, triângulo de aviso)',
    ],
  },
  {
    group: 'Verificações Visuais e Iniciais',
    items: [
      'Inspeção visual dos cabos laranjas de alta tensão e fixações',
      'Nível e estado do fluido de arrefecimento do inversor/bateria',
      'Medição da tensão de repouso da bateria auxiliar 12V',
      'Leitura e registro completo dos códigos DTC antes de apagar',
    ],
  },
  {
    group: 'Segurança de Entrada',
    items: [
      'Sinalização da baia de atendimento de alta tensão',
      'Separação da chave presencial do veículo',
      'Confirmação do estado de carga (SOC) antes de iniciar serviços',
    ],
  },
];

export interface DtcReference {
  code: string;
  system: string;
  description: string;
  firstCheck: string;
}

export const DTC_REFERENCE_LIST: DtcReference[] = [
  { code: 'P0AA6', system: 'Isolamento HV', description: 'Falha de isolamento no sistema de tensão híbrida.', firstCheck: 'Identificar subcódigo e isolar componente com fuga (bateria, inversor, AC).' },
  { code: 'P0A80', system: 'Bateria HV', description: 'Substituição ou degradação do conjunto da bateria híbrida.', firstCheck: 'Avaliar diferença de tensão entre blocos sob carga e resistência interna.' },
  { code: 'P0A93', system: 'Arrefecimento', description: 'Desempenho do sistema de arrefecimento do inversor.', firstCheck: 'Verificar bomba elétrica, nível do fluido e bolhas de ar no circuito.' },
  { code: 'P0A0F', system: 'Motor / Partida', description: 'Falha na partida do motor a combustão no sistema híbrido.', firstCheck: 'Checar bateria 12V, combustível, ignição e rotação de MG1.' },
  { code: 'P0A7F', system: 'Bateria HV', description: 'Deterioração detectada no conjunto de bateria híbrida.', firstCheck: 'Conferir SOH, histórico térmico e desbalanceamento de módulos.' },
  { code: 'P0A94', system: 'Conversor DC-DC', description: 'Desempenho do conversor de corrente contínua.', firstCheck: 'Medir tensão de carga na bateria 12V em modo Ready e conferir arrefecimento.' },
  { code: 'P0A7A', system: 'Inversor / MG1', description: 'Desempenho do módulo inversor do gerador.', firstCheck: 'Inspecionar conectores HV, temperatura do inversor e isolamento.' },
  { code: 'P0A78', system: 'Inversor / MG2', description: 'Desempenho do módulo inversor do motor de tração.', firstCheck: 'Checar fases trifásicas, sensores de corrente e arrefecimento.' },
  { code: 'P0AA1', system: 'Contator HV', description: 'Contator positivo principal preso fechado.', firstCheck: 'Avaliar relé principal, módulo de controle da bateria e soldagem de contato.' },
  { code: 'P0AA4', system: 'Contator HV', description: 'Contator negativo principal preso fechado.', firstCheck: 'Testar comando de acionamento e continuidade após desenergização.' },
  { code: 'P0A0D', system: 'Interlock HV', description: 'Circuito de intertravamento de alta tensão aberto.', firstCheck: 'Verificar encaixe do Service Plug, tampa do inversor e fusível de interlock.' },
  { code: 'P0A84', system: 'Ventilação', description: 'Circuito de controle do ventilador da bateria em nível baixo.', firstCheck: 'Testar relé, chicote e obstrução no filtro de admissão do pack.' },
  { code: 'P0AC0', system: 'Sensor Corrente', description: 'Faixa ou desempenho do sensor de corrente da bateria.', firstCheck: 'Avaliar leitura em repouso no scanner e alimentação de referência.' },
  { code: 'P0A90', system: 'Transmissão', description: 'Desempenho do motor de tração A no sistema híbrido.', firstCheck: 'Conferir sensor resolver, chicote e fluido da transmissão e-CVT.' },
  { code: 'P0A3F', system: 'Sensor Posição', description: 'Falha no circuito do sensor de posição do motor elétrico.', firstCheck: 'Inspecionar conector do resolver e sinais sen/cos com osciloscópio.' },
  { code: 'P0B24', system: 'Tensão Bloco', description: 'Instabilidade na tensão do bloco de células da bateria.', firstCheck: 'Verificar oxidação nos barramentos e chicote de sensoriamento.' },
  { code: 'P0A9B', system: 'Temperatura', description: 'Falha no circuito do sensor de temperatura da bateria.', firstCheck: 'Comparar leituras entre sensores térmicos com o carro frio.' },
  { code: 'P3000', system: 'Sistema Bateria', description: 'Falha no sistema de controle da bateria híbrida.', firstCheck: 'Consultar subcódigos armazenados no módulo HV e na ECU da bateria.' },
  { code: 'C1259', system: 'Freio / HV', description: 'Falha no sistema regenerativo do controle híbrido.', firstCheck: 'Ler códigos ativos no módulo de freio e confirmar comunicação CAN.' },
  { code: 'C1310', system: 'Freio / HV', description: 'Anomalia comunicada pelo módulo do sistema híbrido ao ABS.', firstCheck: 'Diagnosticar primeiro as falhas gravadas na unidade de controle híbrida.' },
];
