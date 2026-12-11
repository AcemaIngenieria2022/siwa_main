import Banner from '@/components/sections/Banner';
import Productos from '@/components/sections/Productos';
import Informacion from '@/components/sections/Informacion';
import PorQue from '@/components/sections/PorQue';
import Llamado from '@/components/sections/Llamado';
import Buscador from '@/components/sections/Buscador';
import BandaMarca from '@/components/layout/BandaMarca';
import PiePagina from '@/components/layout/PiePagina';

export default function Inicio() {
  return (
    <>
      <main>
        <Banner />
        <Productos />
        <BandaMarca />
        <Informacion />
        <PorQue />
        <Llamado />
        <Buscador />
      </main>
      <PiePagina />
    </>
  );
}
