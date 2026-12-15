import React from "react";
import { CalculateMetadataFunction, Composition } from "remotion";
import { duracaoTotal, FPS, HistoriaVideo } from "./Historia";
import { Perfil } from "./Perfil";
import { Historia } from "./tipos";
import exemplo from "../historias/001-david-goliath.json";

// Renderizar com --props=historias/<arquivo>.json: a duração se ajusta pela narração.
const meta: CalculateMetadataFunction<any> = ({ props }) => ({ durationInFrames: duracaoTotal(props as Historia) });

export const RemotionRoot: React.FC = () => (
  <>
  <Composition
    id="Historia"
    component={HistoriaVideo as any}
    width={1080}
    height={1920}
    fps={FPS}
    durationInFrames={duracaoTotal(exemplo as Historia)}
    defaultProps={exemplo as Historia}
    calculateMetadata={meta}
  />
  <Composition id="Perfil" component={Perfil} width={1080} height={1080} fps={FPS} durationInFrames={1} />
  </>
);
