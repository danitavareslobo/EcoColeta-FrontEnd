/**
 * Tipos para requisições e respostas da API
 * Baseado no backend Spring Boot
 */

// ============================================
// ENUMS (devem corresponder ao backend)
// ============================================

export const ApiUserProfile = {
  RESIDENCIAL: 'RESIDENCIAL',
  COLETOR: 'COLETOR'
} as const;

export type ApiUserProfile = typeof ApiUserProfile[keyof typeof ApiUserProfile];

export const ApiSolicitationStatus = {
  AGUARDANDO: 'AGUARDANDO',
  COLETADA: 'COLETADA',
  FINALIZADA: 'FINALIZADA',
  CANCELADA: 'CANCELADA'
} as const;

export type ApiSolicitationStatus = typeof ApiSolicitationStatus[keyof typeof ApiSolicitationStatus];

export const ApiMaterialType = {
  PLASTICO: 'PLASTICO',
  VIDRO: 'VIDRO',
  PAPEL: 'PAPEL',
  METAL: 'METAL'
} as const;

export type ApiMaterialType = typeof ApiMaterialType[keyof typeof ApiMaterialType];

export const ApiMaterialQuality = {
  RUIM: 'RUIM',
  BOM: 'BOM',
  OTIMO: 'OTIMO'
} as const;

export type ApiMaterialQuality = typeof ApiMaterialQuality[keyof typeof ApiMaterialQuality];

// ============================================
// LOGIN
// ============================================

export interface LoginRequest {
  nomeUsuario: string;
  senha: string;
}

export interface LoginResponse {
  tipo: string;  // "Bearer"
  token: string;
}

// ============================================
// USUARIO
// ============================================

export interface RegisterRequest {
  nomeUsuario: string;
  senha: string;
  cep: string;
  logradouro: string;
  estado: string;
  cidade: string;
  bairro: string;
  numero: string;
  complemento: string;
}

export interface UserResponse {
  id: number;
  nomeUsuario: string;
  perfil: ApiUserProfile;
  cep: string;
  logradouro: string;
  cidade: string;
  estado: string;
  bairro: string;
  numero: string;
  complemento: string;
  latitude: number | null;
  longitude: number | null;
}

// ============================================
// SOLICITACAO DE COLETA
// ============================================

export interface ItemColetaRequest {
  tipoMaterial: ApiMaterialType;
  quantidadeEstimada: number;
  quantidadeValida?: number | null;
  qualidade: ApiMaterialQuality;
}

export interface ItemColetaResponse {
  id: number;
  tipoMaterial: ApiMaterialType;
  quantidadeEstimada: number;
  quantidadeValida: number | null;
  qualidade: ApiMaterialQuality;
}

export interface SolicitationRequest {
  dataAgenda: string;  // formato: "YYYY-MM-DD"
  observacoes: string;
  usuarioResidencialId: number;
  feedback?: string | null;
  itemColeta: ItemColetaRequest[];
}

export interface SolicitationResponse {
  id: number;
  status: ApiSolicitationStatus;
  dataSolicitacao: string;  // ISO 8601 com timezone
  dataAgenda: string;       // formato: "YYYY-MM-DD"
  observacoes: string;
  feedback: string | null;
  usuarioResidencial: UserResponse;
  itemColeta: ItemColetaResponse[];
}

// ============================================
// FEEDBACK UPDATE
// ============================================

export interface FeedbackRequest {
  feedback: string;
  dataAgenda?: null;
  observacoes?: null;
  usuarioResidencialId?: null;
  itemColeta?: null;
}

// ============================================
// ERROR RESPONSE
// ============================================

export interface ApiError {
  message: string;
  status: number;
  timestamp?: string;
  path?: string;
}
