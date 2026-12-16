export type Fundo = "noite" | "dia" | "tarde" | "aurora";
export type Pose = "normal" | "aponta" | "ceu" | "funda" | "grita" | "ri" | "reza" | "segura" | "abre";

export type Ator = {
  tipo: "davi" | "golias" | "saul" | "pessoa" | "soldado" | "multidao";
  x: number;
  y?: number; // chão (pés); padrão 1350
  escala?: number;
  pose?: Pose;
  olhar?: -1 | 0 | 1;
  olhosFechados?: boolean;
  anim?: "respira" | "entrar" | "cair" | "tremer";
  brilho?: boolean;
  sombra?: boolean;
  opacidade?: number;
  item?: "pao";
  qtd?: number; // multidão
  capacete?: boolean;
};

export type Icone = {
  tipo: "pedras" | "funda" | "armadura" | "espada" | "coracao";
  x: number;
  y: number;
  riscar?: boolean;
};

export type Cena = {
  fala: string;
  ref: string;
  fundo: Fundo;
  zoom?: number;
  atores: Ator[];
  icones?: Icone[];
  pedra?: { de: [number, number]; ate: [number, number] };
};

export type Historia = {
  titulo: [string, string];
  musica?: string;
  cenas: Cena[];
  capa?: boolean; // true = imagem de capa (sem legenda)
  // preenchidos por scripts/narrar.py
  audio?: string;
  palavras?: [string, number][]; // [palavra, início em segundos]
  inicios?: number[]; // início de cada cena (s)
  fim?: number; // fim do vídeo (s)
};
