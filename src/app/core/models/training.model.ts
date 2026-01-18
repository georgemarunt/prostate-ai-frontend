export type StatusAntrenare = 'IN_ASTEPTARE' | 'IN_CURS' | 'FINALIZAT' | 'ESUAT';

export interface JobAntrenare {
  id: string;
  dataStartISO: string;
  status: StatusAntrenare;
  progres: number;
  acuratete?: number;
  versiuneModel?: string;
}
