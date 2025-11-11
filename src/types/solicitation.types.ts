export const MaterialType = {
  PLASTICO: 'PLASTICO',
  VIDRO: 'VIDRO',
  PAPEL: 'PAPEL',
  METAL: 'METAL'
} as const;

export type MaterialType = typeof MaterialType[keyof typeof MaterialType];

export const MaterialState = {
  RUIM: 'RUIM',
  BOM: 'BOM',
  OTIMO: 'OTIMO'
} as const;

export type MaterialState = typeof MaterialState[keyof typeof MaterialState];

export const SolicitationStatus = {
  AGUARDANDO: 'AGUARDANDO',
  COLETADA: 'COLETADA',
  FINALIZADA: 'FINALIZADA',
  CANCELADA: 'CANCELADA'
} as const;

export type SolicitationStatus = typeof SolicitationStatus[keyof typeof SolicitationStatus];

export interface ItemColeta {
  id: number;
  tipoMaterial: MaterialType;
  quantidadeEstimada: number;
  quantidadeValida?: number;
  qualidade: MaterialState;
}

export interface Usuario {
  id: number;
  nomeUsuario: string;
  perfil: string;
  cep: string;
  logradouro: string;
  cidade: string;
  estado: string;
  bairro: string;
  numero: string;
  complemento?: string;
  latitude?: number;
  longitude?: number;
}

export interface SolicitacaoColeta {
  id: number;
  status: SolicitationStatus;
  dataSolicitacao: string;
  dataAgenda: string;
  observacoes?: string;
  feedback?: string;
  itemColeta: ItemColeta[];
  usuarioResidencial?: Usuario;
}
