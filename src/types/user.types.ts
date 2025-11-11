export const UserProfile = {
  RESIDENCIAL: 'RESIDENCIAL',
  COLETOR: 'COLETOR'
} as const;

export type UserProfile = typeof UserProfile[keyof typeof UserProfile];

export interface User {
  id: number;
  nomeUsuario: string;
  perfil: UserProfile;
}
