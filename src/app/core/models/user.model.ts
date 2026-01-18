export type Rol = 'PACIENT' | 'MEDIC' | 'ADMIN';

export interface Utilizator {
  id: string;
  email: string;
  rol: Rol;
  numeAfisat: string;
  pacientId?: string;
}
