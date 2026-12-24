export function metaGM(kgM, kmM = 20.0) { return kmM - kgM; }
export function rightingGZ(kgM, heelDeg = 15, kmM = 20.0) {
  return metaGM(kgM, kmM) * Math.sin(heelDeg * Math.PI / 180);
}
