/**
 * Choix automatique de la taille d'image selon l'écran (sans serveur d'images).
 *
 * Pour les photos de /images/photos/ et /images/realisations/, des versions plus
 * légères existent : nom-480.webp (téléphones) et nom-960.webp (tablettes).
 * Le navigateur télécharge la plus petite qui suffit → pages bien plus rapides sur mobile.
 *
 * Vos propres photos (dossier /images/mes-photos/) sont servies telles quelles.
 */
type LoaderProps = { src: string; width: number; quality?: number };

const variants: Record<string, number[]> = {
  photos: [480, 960],
  realisations: [480],
};

export default function imageLoader({ src, width }: LoaderProps) {
  const m = src.match(/^\/images\/(photos|realisations)\/([\w-]+)\.webp$/);
  if (!m) return src;
  const [, folder, name] = m;
  const size = variants[folder].find((v) => width <= v);
  return size ? `/images/${folder}/${name}-${size}.webp` : src;
}
