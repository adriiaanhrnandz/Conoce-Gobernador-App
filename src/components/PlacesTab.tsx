import { useState } from 'react';
import { useEffect } from 'react';

import { Search, Heart } from 'lucide-react';
import { Input } from './ui/input';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { PlaceDetailDialog } from './PlaceDetailDialog';
import funerariaImg from '../assets/funeraria.jpeg';
import BarImg from '../assets/BAR.png';
import CasaCulturaImg from '../assets/casa-cultura.png';
import ParqueInfantilIMG from '../assets/ParqueInfantil.png';
import ConsultorioIMG from '../assets/Consultorio.png';
import FarmaciaIMG from '../assets/Farmacia.png';
import FpiscinaIMG from '../assets/Fpiscina.png';
import Fpiscina2IMG from '../assets/Fpiscina.jpg';




interface Place {
  id: string;
  name: string;
  category: string;
  description: string;
  image: string;
  coordinates: { lat: number; lng: number };
  hours: string;
  address: string;
  phone: string;
  details: string;
}

const places: Place[] = [
  {
    id: '1',
    name: 'Ayuntamiento',
    category: 'Monumento',
    description: 'Ayuntamiento del pueblo.',
    image: 'https://static.grupojoly.com/clip/3569f575-729a-4b1f-b15e-f1e384f21ae8_16-9-aspect-ratio_1600w_0.webp',
    coordinates: { lat: 37.47741, lng: -3.31992 },
    hours: 'Abierto según horario',
    address: 'Pl. Iglesia, S/N, 18563 Gobernador, Granada',
    details: 'Espacio emblemático donde se celebran las principales festividades del pueblo. La plaza cuenta con una fuente central del siglo XIX y está rodeada de edificios tradicionales.',
    phone: '958 692 001'
  },
  {
    id: '2',
    name: 'Iglesia parroquial de Nuestra Señora de la Anunciación',
    category: 'Monumento',
    description: 'Iglesia parroquial de Gobernador',
    image: 'https://old.consvega.com/wp-content/uploads/2019/11/iglesia-de-gobernador.jpg',
    coordinates: { lat: 37.47707, lng: -3.32050 },
    hours: 'Lunes a Domingo: 9:00 - 13:00, 18:00 - 20:00',
    address: 'Pl. Iglesia, 3, 18563 Gobernador, Granada',
    details: 'La iglesia es la joya de la corona. Fue fundada por el hijo de don Francisco de Molina, primer dueño del cortijo que posteriormente daría lugar a Gobernador, bajo la advocación San Sebastián en 1589. Actualmente, está bajo la advocación de Nuestra Señora de la Anunciación. La iglesia es de una sola nave con un campanario adosado. Tiene un magnífico artesonado mudéjar policromado, de gran valor, ya que además es el artesonado mudéjar más antiguo de la provincia.',
    phone: ''
  },
  {
    id: '3',
    name: 'Consultorio Médico',
    category: 'Servicios Sanitarios',
    description: 'Consultorio Médico',
    image: ConsultorioIMG,
    coordinates: { lat: 37.47741, lng: -3.32036 },
    hours: 'Martes y Jueves: 8:00 - 14:00',
    address: 'Pl. Iglesia, 15, 18563 Gobernador, Granada',
    details: 'El Consultorio Auxiliar de Gobernador ofrece atención primaria cercana y accesible para los vecinos del municipio. Presta servicios básicos de medicina y enfermería con horario reducido y atención personalizada.',
    phone: '958399201'
  },
  {
    id: '4',
    name: 'Farmacia',
    category: 'Servicios Sanitarios',
    description: 'Farmacia',
    image: FarmaciaIMG,
    coordinates: { lat: 37.47738, lng: -3.32013 },
    hours: 'Lunes a Viernes: 10:00 - 14:00, 17:00 - 20:00',
    address: 'Pl. Iglesia, 13, 18563 Gobernador, Granada',
    details: 'Esta farmacia es un pilar fundamental de la comunidad local. Con un equipo profesional y cercano, ofrece un servicio farmacéutico completo, combinando atención personalizada con experiencia.',
    phone: '958692130'
  },
  {
    id: '5',
    name: 'Edificio Multiusos',
    category: 'Cultural',
    description: 'Edificio Multiusos',
    image: CasaCulturaImg,
    coordinates: { lat: 37.47817 , lng: -3.32393},
    hours: 'Lunes a Viernes: 10:00 - 14:00, 17:00 - 21:00',
    address: 'C. Malaga, 18563 Gobernador, Granada',
    details: 'Este edificio municipal es un auténtico punto de encuentro para la comunidad. Funciona como espacio polivalente, combinando servicios culturales, deportivos y sociales.',
    phone: ''
  },
  {
    id: '6',
    name: 'Bar Los Mayorales casa Puri',
    category: 'Gastronomía',
    description: 'Cocina tradicional Granadina con productos locales',
   image: BarImg,
    coordinates: { lat: 37.47732, lng: -3.32093 },
    hours: 'Lunes a Domingo: 08:00 - 16:00, 19:00 - 23:30',
    address: 'Carr. Granada, 3, 18563 Gobernador, Granada',
    details: 'Es un lugar emblemático de Gobernador, Granada, conocido por su ambiente familiar, su cocina casera y el trato cercano de sus dueños. Un bar de pueblo con encanto, donde cada visita se convierte en una experiencia auténtica.',
    phone: '618429012'
  },
  {
    id: '7',
    name: 'Funeriaria',
    category: 'Servicios',
    description: 'Funeraria',
    image: funerariaImg,
    coordinates: { lat: 37.47792, lng: -3.32096 },
    hours: 'Lunes a Domingo: 00:00 - 23:59',
    address: 'C. Malaga, 26, 18563 Gobernador, Granada',
    details: 'Es un espacio dedicado al acompañamiento y apoyo de las familias en momentos difíciles. Con un enfoque cercano y humano, ofrece servicios funerarios completos, incluyendo velatorios, inhumaciones y cremaciones, asegurando un trato respetuoso y profesional en todo momento.',
    phone: '669593547'
  },
  {
    id: '8',
    name: 'Parque Infantil',
    category: 'Ocio',
    description: 'Parque Infantil',
    image: ParqueInfantilIMG,
    coordinates: { lat: 37.47751, lng: -3.32003 },
    hours: 'Lunes a Domingo: 00:00 - 23:59',
    address: 'Pl. Iglesia, S/N, 18563 Gobernador, Granada',
    details: 'Situado junto al Ayuntamiento y la farmacia del pueblo, el parque infantil de Gobernador es un espacio recientemente renovado para el disfrute de los más pequeños. Se han instalado columpios nuevos y se ha mejorado la seguridad del recinto. La acera adyacente ha sido acondicionada para facilitar el acceso desde la farmacia, convirtiéndolo en un punto de encuentro para familias. Este parque es un lugar acogedor y seguro, ideal para que los niños jueguen y los vecinos se reúnan al aire libre.',
    phone: ''
  },
  {
    id: '9',
    name: 'Piscina Municipal',
    category: 'Ocio',
    description: 'Piscina Municipal',
    image: FpiscinaIMG,
    coordinates: { lat: 37.47795, lng:  -3.32429 },
    hours: '12:00–20:00 todos los dias (horario de verano)',
    address: 'C. Malaga, 26, 18563 Gobernador, Granada',
    details: 'La Piscina Municipal de Gobernador es una instalación al aire libre ubicada en la localidad de Gobernador, en la provincia de Granada, que sirve como punto de baño y ocio durante la temporada de verano para vecinos y visitantes del municipio (que también comprende Delgadillo). Abre normalmente en verano, desde finales de junio hasta principios de septiembre. Es un lugar tranquilo ideal para familias, jóvenes y visitantes que exploran el Valle de los Montes, ofreciendo un respiro refrescante después de actividades de senderismo o turismo rural.',
    phone: ''
  },
];

interface PlacesTabProps {
  favorites: string[];
  onToggleFavorite: (placeId: string) => void;
  openPlaceId?: string | null;
  onOpenPlace: (id: string | null) => void;


}


export function PlacesTab({ favorites, onToggleFavorite, openPlaceId, onOpenPlace }: PlacesTabProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('Todos');
 const selectedPlace = openPlaceId
  ? places.find(p => p.id === openPlaceId) || null
  : null;

const isDialogOpen = !!selectedPlace;


  const categories = ['Todos', ...Array.from(new Set(places.map(p => p.category)))];

  const filteredPlaces = places.filter(place => {
    const matchesSearch = place.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      place.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'Todos' || place.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

const handlePlaceClick = (place: Place) => {
  onOpenPlace(place.id); // 🔥 AQUÍ
};



  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-r from-emerald-600 to-teal-600 text-white p-6 rounded-xl">
        <h2>Lugares de Interés</h2>
        <p className="text-emerald-50 mt-2">Descubre los rincones más especiales de Gobernador</p>
      </div>

      <div className="space-y-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-5 h-5" />
          <Input
            type="text"
            placeholder="Buscar lugares..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10 border-green-200"
          />
        </div>

        <div className="flex gap-2 overflow-x-auto pb-2">
          {categories.map(category => (
            <Button
              key={category}
              variant={selectedCategory === category ? 'default' : 'outline'}
              onClick={() => setSelectedCategory(category)}
              className={
                selectedCategory === category
                  ? 'bg-primary hover:bg-primary/90 whitespace-nowrap'
                  : 'border-green-200 hover:bg-green-50 whitespace-nowrap'
              }
            >
              {category}
            </Button>
          ))}
        </div>
      </div>
            
      <div className="grid gap-4">
        {filteredPlaces.map(place => (
          <Card 
            key={place.id} 
            className="overflow-hidden border-green-200 hover:shadow-lg transition-shadow cursor-pointer"
            onClick={() => handlePlaceClick(place)}
          >
            <div className="relative h-48">
              <ImageWithFallback
                src={place.image}
                alt={place.name}
                className="w-full h-full object-cover"
              />
              <Button
                variant="secondary"
                size="icon"
                className="absolute top-3 right-3 bg-white/90 hover:bg-white"
                onClick={(e: React.MouseEvent<HTMLButtonElement>) => {
                  e.stopPropagation();
                  onToggleFavorite(`place-${place.id}`);

                }}
              >
                <Heart
                  className={`w-5 h-5 ${
                    favorites.includes(`place-${place.id}`)
                      ? 'fill-red-500 text-red-500'
                      : 'text-gray-600'
                  }`}
                />

              </Button>
              <Badge className="absolute bottom-3 left-3 bg-primary">
                {place.category}
              </Badge>
            </div>

            <CardHeader className="px-4 pt-3 pb-6">
            <CardTitle className="text-base">
              {place.name}
            </CardTitle>
            <CardDescription className="text-sm">
              {place.description}
            </CardDescription>
          </CardHeader>

          </Card>
        ))}
      </div>

      {filteredPlaces.length === 0 && (
        <div className="text-center py-12">
          <Search className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
          <h3 className="text-muted-foreground">No se encontraron lugares</h3>
          <p className="text-muted-foreground">Intenta con otros términos de búsqueda</p>
        </div>
      )}

      <PlaceDetailDialog
          place={selectedPlace}
          isOpen={isDialogOpen}
          onClose={() => onOpenPlace(null)} // 🔥 IMPORTANTE
        />
    </div>
  );
}
