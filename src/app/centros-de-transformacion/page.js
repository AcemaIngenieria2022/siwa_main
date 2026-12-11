import CentrosIntro from '@/components/sections/CentrosIntro';
import Galeria from '@/components/sections/Galeria';
import BandaMarca from '@/components/layout/BandaMarca';
import { centros } from '@/data/contenido';

export const metadata = {
  title: centros.metadata.titulo,
  description: centros.metadata.descripcion,
};

export default function CentrosDeTransformacion() {
  return (
    <main>
      <CentrosIntro />
      <Galeria />
      <BandaMarca />
    </main>
  );
}
