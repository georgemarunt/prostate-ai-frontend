export type NivelRisc = 'Scazut' | 'Mediu' | 'Ridicat';

export interface AnalizaIncarcata {
  numeFisier: string;
  dataIncarcareISO: string;
}

export interface SetValori {
  psaTotal: number;
  psaLiber?: number;
  volumProstata?: number;
}

export interface RezultatRisc {
  id: string;
  pacientId: string;
  dataISO: string;
  scor: number;
  nivel: NivelRisc;
  explicatie: string;
  valori: SetValori;
  fisiere: AnalizaIncarcata[];
  modelVersiune: string;
}
