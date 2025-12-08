import { useState } from 'react';
import { Info } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import LGeoIMG from '../assets/logo_geoparque.png';
import PGeoIMG from '../assets/Plaza_gobernador.png';
import VGeoIMG from '../assets/Vista_gobernador.png';


interface GeoParqueSection {
  id: string;
  title: string;
  category: string;
  description: string;
  image: string;
  imageUrl: string;
 
}


const imageSizes: Record<string, { width: string; height: string }> = {
  "1": { width: "850px", height: "400px" },
  "2": { width: "850px", height: "400px" },
  "3": { width: "850px", height: "400px" },
};


const geoParqueData: GeoParqueSection[] = [
  {
    id: '1',
    title: '¿Qué es el Geoparque de Granada?',
    category: 'Geoparque',
    description: '\n\n El Geoparque de Granada es un territorio reconocido por la UNESCO por su extraordinario valor geológico, paisajístico y cultural. Se trata de uno de los espacios geológicos más importantes de Europa, donde millones de años de historia de la Tierra han quedado visibles en el paisaje actual.\n\nEste geoparque destaca por sus badlands, cárcavas, altiplanos, antiguos fondos marinos y huellas de actividad volcánica, que permiten comprender cómo se formó esta zona a lo largo del tiempo. Todo ello convive con pueblos con identidad propia, tradiciones rurales y una estrecha relación entre el ser humano y el entorno natural.\n\nGobernador forma parte de este espacio singular, contribuyendo a la conservación y divulgación de un patrimonio natural único.',
    image: LGeoIMG,
    imageUrl: ''
  },
  {
    id: '2',
    title: 'Gobernador en el Geoparque',
    category: 'Geoparque',
    description: '\n\n El municipio de Gobernador se integra dentro del Geoparque de Granada como un enclave privilegiado para observar y disfrutar de su riqueza natural. En su entorno pueden encontrarse formaciones geológicas singulares, paisajes abiertos y rutas que permiten conocer el valor científico y educativo del territorio.\n\nAdemás del interés geológico, el entorno de Gobernador ofrece rutas naturales, hitos paisajísticos y espacios ideales para el senderismo, donde el visitante puede descubrir la conexión entre la naturaleza y la vida rural tradicional.\n\nEste equilibrio entre patrimonio natural y cultural convierte a Gobernador en un lugar idóneo para el turismo sostenible, educativo y de naturaleza.',
    image: PGeoIMG,
    imageUrl: ''
    
  },
  {
    id: '3',
    title: '¿Sabías que Gobernador pertenece al Geoparque de Granada?',
    category: 'Geoparque',
    description: '\n\n Gobernador forma parte de un territorio reconocido internacionalmente por la UNESCO como Geoparque Mundial, lo que significa que su paisaje guarda un valor científico excepcional y que se trabaja activamente en su conservación, educación ambiental y desarrollo sostenible.\n\nVisitar Gobernador es también recorrer millones de años de historia geológica y descubrir cómo la naturaleza ha moldeado el paisaje que hoy conocemos.',
    imageUrl: '/images/geoparque/mirador.jpg',
    image: VGeoIMG,
  }
];

export function MapTab() {
  const [selectedSection, setSelectedSection] = useState<GeoParqueSection | null>(null);

  return (
    <div className="space-y-6">
      {/* Cabecera */}
      <div className="bg-gradient-to-r from-emerald-600 to-teal-600 text-white p-6 rounded-xl">
        <h2 className="text-2xl font-bold">GeoParque Gobernador</h2>
        <p className="text-emerald-50 mt-2">
          Explora las maravillas geológicas de nuestro municipio
        </p>
      </div>

      {/* Secciones */}
      <div className="grid gap-4">
        {geoParqueData.map(section => (
          <Card
            key={section.id}
            className={`cursor-pointer transition-all border-green-200 ${
              selectedSection?.id === section.id
                ? 'ring-2 ring-primary shadow-md'
                : 'hover:shadow-md'
            }`}
            onClick={() => setSelectedSection(section)}
          >
            <CardHeader>
              <CardTitle>{section.title}</CardTitle>
              <CardDescription>{section.category}</CardDescription>
            </CardHeader>


            <CardContent>
              <img
                src={section.image || section.imageUrl}
                alt={section.title}
                className="object-cover rounded-lg mx-auto mb-4"
                style={{
                  width: imageSizes[section.id].width,
                  height: imageSizes[section.id].height,
                }}
              />

              <div className="text-muted-foreground space-y-3">
                {section.description.split("\n\n").map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>
            </CardContent>
            
          </Card>
        ))}
      </div>

      
    </div>
  );
}
