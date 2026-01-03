export type SoundItem = {
  id: string;
  label: string;
  audio: string;
  tags?: string[];
};

export const sounds: SoundItem[] = [
  {
    id: "perkele",
    label: "Perkele",
    audio: "/audio/perkele.mp3",
    tags: ["God of thunder!"],
  },
  {
    id: "jumalauta",
    label: "Jumalauta",
    audio: "/audio/jumalauta.mp3",
    tags: ["God help me."],
  },
  {
    id: "jumalauta-2",
    label: "Jumalauta 2",
    audio: "/audio/jumalauta2.mp3",
    tags: ["God help me already."],
  },
  {
    id: "satana",
    label: "Saatana",
    audio: "/audio/satana.mp3",
    tags: ["Oh satan!"],
  },
  {
    id: "satana-2",
    label: "Saatana 2",
    audio: "/audio/satana2.mp3",
    tags: ["Satan..."],
  },
  {
    id: "satana-3",
    label: "Satana 3",
    audio: "/audio/satana3.mp3",
    tags: ["Satan?"],
  },
  {
    id: "no-mita-helvettia",
    label: "No mita helvettia",
    audio: "/audio/no_mita_helvettia.mp3",
    tags: ["What the hell!?"],
  },
  {
    id: "voi-satana",
    label: "Voi satana",
    audio: "/audio/voi_satana.mp3",
    tags: ["Oh satan!"],
  },
  {
    id: "voi-vittu",
    label: "Voi vittu",
    audio: "/audio/voi_vittu.mp3",
    tags: ["Oh pussy!"],
  },
  {
    id: "voi-vittu-2",
    label: "Voi vittu 2",
    audio: "/audio/voi_vittu2.mp3",
    tags: ["Oh pussy again..."],
  },
  {
    id: "ei-satana",
    label: "Ei satana",
    audio: "/audio/ei_satana.mp3",
    tags: ["Not the satan."],
  },
  {
    id: "no-voi-helvetti",
    label: "No voi helvetti",
    audio: "/audio/no_voi_helvetti.mp3",
    tags: ["Oh hell, for real!"],
  },
  { id: "vittu", label: "Vittu", audio: "/audio/vittu.mp3", tags: ["Pussy."] },
  {
    id: "voi-vittujen-kevat",
    label: "Voi vittujen kevat",
    audio: "/audio/voi_vittujen_kevat.mp3",
    tags: ["One spring of pussies!"],
  },
  {
    id: "voi-vittujen-kevat-2",
    label: "Voi vittujen kevat 2",
    audio: "/audio/voi_vittujen_kevat2.mp3",
    tags: ["It is the spring of pussies for sure!"],
  },
  { id: "alaalaala", label: "Alaalaala", audio: "/audio/alaalaala.mp3" },
];
