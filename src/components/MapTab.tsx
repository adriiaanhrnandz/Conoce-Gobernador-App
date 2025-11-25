import { useState } from 'react';
import { Info } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';

interface GeoParqueSection {
  id: string;
  title: string;
  category: string;
  description: string;
  imageUrl: string;
}

const geoParqueData: GeoParqueSection[] = [
  {
    id: '1',
    title: 'Cráter del Volcán',
    category: 'Geología',
    description: 'Un impresionante cráter que muestra la historia volcánica de la zona.',
    imageUrl: '/images/geoparque/crater.jpg'
  },
  {
    id: '2',
    title: 'Sendero de la Naturaleza',
    category: 'Senderismo',
    description: 'Ruta de 3 km por la flora y fauna característica del GeoParque.',
    imageUrl: '/images/geoparque/sendero.jpg'
  },
  {
    id: '3',
    title: 'Mirador de la Roca',
    category: 'Panorámica',
    description: 'Vistas espectaculares de todo el valle y formaciones geológicas únicas.',
    imageUrl: '/images/geoparque/mirador.jpg'
  }
];

export function MapTab() {
  const [selectedSection, setSelectedSection] = useState<GeoParqueSection | null>(null);

  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-r from-emerald-600 to-teal-600 text-white p-6 rounded-xl">
        <h2>GeoParque Gobernador</h2>
        <p className="text-emerald-50 mt-2">
          Explora las maravillas geológicas de nuestro municipio
        </p>
      </div>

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
                src={section.imageUrl}
                alt={section.title}
                className="w-full h-48 object-cover rounded-lg mb-3"
              />
              <p className="text-muted-foreground">{section.description}</p>

              {selectedSection?.id === section.id && (
                <div className="mt-3 flex gap-2">
                  <Button
                    size="sm"
                    variant="outline"
                    className="flex-1 border-green-200"
                    onClick={(e: { stopPropagation: () => any; }) => e.stopPropagation()}
                  >
                    Más información
                  </Button>
                  <Button
                    size="sm"
                    className="flex-1 bg-primary hover:bg-primary/90"
                    onClick={(e: { stopPropagation: () => any; }) => e.stopPropagation()}
                  >
                    Visitar GeoParque
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>
        ))}
      </div>

      <Card className="bg-muted/50 border-green-200">
        <CardContent className="p-4 flex items-start gap-3">
          <Info className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
          <div>
            <p className="text-muted-foreground">
              Toca cualquier sección para ver más información del GeoParque y explorar sus
              maravillas naturales y geológicas.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
