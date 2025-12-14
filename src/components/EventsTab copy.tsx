import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from './ui/card';
import ZurraeroIMG from '../assets/Zurraero_Delgadillo.png';
import CerroIMG from '../assets/Cerro_Delgadillo.png';
import MuralIMG from '../assets/Mural_Delgadillo.png';

interface DelgadilloSection {
  id: string;
  title: string;
  category: string;
  description: string;
  image: string;
  imageUrl: string;
}

const imageSizes: Record<string, { width: string; height: string }> = {
  "1": { width: "100%", height: "auto" },
  "2": { width: "100%", height: "auto" },
  "3": { width: "100%", height: "auto" },
};

const DelgadilloData: DelgadilloSection[] = [
  {
    id: '1',
    title: '¿Qué es Delgadillo?',
    category: 'Delgadillo',
    description: '\n\n Delgadillo es una pequeña localidad del municipio de Gobernador, situada en los Montes Orientales de Granada. Rodeada de cerros, ramblas y paisajes propios del Geoparque de Granada, destaca por su tranquilidad y su entorno natural. \n\nEs un punto ideal para senderistas y viajeros que buscan rutas rurales, parajes como el Zurraero y un ambiente auténtico de montaña andaluza.',

    imageUrl: '/images/geoparque/mirador.jpg',
    image: MuralIMG,
  },
  {
    id: '2',
    title: 'Gobernador en el Geoparque',
    category: 'Delgadillo',
    description: '\n\n El municipio de Gobernador se integra dentro del Geoparque de Granada como un enclave privilegiado para observar y disfrutar de su riqueza natural. En su entorno pueden encontrarse formaciones geológicas singulares, paisajes abiertos y rutas que permiten conocer el valor científico y educativo del territorio.\n\nAdemás del interés geológico, el entorno de Gobernador ofrece rutas naturales, hitos paisajísticos y espacios ideales para el senderismo, donde el visitante puede descubrir la conexión entre la naturaleza y la vida rural tradicional.\n\nEste equilibrio entre patrimonio natural y cultural convierte a Gobernador en un lugar idóneo para el turismo sostenible, educativo y de naturaleza.',

    image: CerroIMG,
    imageUrl: ''
  },
  {
    id: '3',
    title: 'El Zurraero de Delgadillo.',
    category: 'Delgadillo',
    description: '\n\n El Zurraero de Delgadillo es un enclave natural situado en los Montes Orientales de Granada, famoso por su pequeña cascada y su entorno de ramblas, tajos y vegetación mediterránea.\n\n Este paraje destaca como punto de interés dentro de las rutas de senderismo que conectan Delgadillo con los cortijos y paisajes del municipio de Gobernador. Su cascada, especialmente vistosa tras épocas de lluvia, ofrece un rincón refrescante y fotogénico en un ambiente semiárido. \n\nEs un lugar perfecto para los amantes de la naturaleza, el senderismo y la exploración de paisajes singulares del Geoparque de Granada.',

    image: ZurraeroIMG,
    imageUrl: ''
  }
];

export function EventsTab() {
  const [selectedSection, setSelectedSection] = useState<DelgadilloSection | null>(null);

  return (
    <div className="space-y-6 pb-20">
      <div className="bg-gradient-to-r from-emerald-600 to-teal-600 text-white p-6 rounded-xl">
        <h2 className="text-2xl font-bold">Delgadillo Gobernador</h2>
        <p className="text-emerald-50 mt-2">
          Explora las maravillas geológicas de nuestro municipio
        </p>
      </div>

      <div className="grid gap-4">
        {DelgadilloData.map(section => (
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
