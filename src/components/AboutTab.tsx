import { Users, Mail, Phone, Building2 } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface CouncilMember {
  id: string;
  name: string;
  position: string;
  party: string;
  email: string;
  phone: string;
  image: string;
  responsibilities: string[];
}

const councilMembers: CouncilMember[] = [
  {
    id: '1',
    name: 'Antonio García Rodríguez',
    position: 'Alcalde',
    party: 'PSOE',
    email: 'alcaldia@gobernador.es',
    phone: '958 XX XX XX',
    image: 'https://www.gobernador.es/.galleries/imagenes_corporacion/WhatsApp-Image-2023-07-26-at-09.50.39.jpeg?__scale=w:900,h:949,t:2,c:000000',
    responsibilities: ['Coordinación General', 'Relaciones Institucionales', 'Urbanismo']
  },
  {
    id: '2',
    name: 'Óscar Rama Navarro',
    position: 'Teniente Alcalde',
    party: 'PSOE',
    email: 'cultura@gobernador.es',
    phone: '958 XX XX XX',
    image: 'https://www.gobernador.es/.galleries/imagenes_corporacion/WhatsApp-Image-2023-07-26-at-09.50.39-1.jpeg?__scale=w:900,h:949,t:2,c:000000',
    responsibilities: ['Área de Obras', 'Urbanismo', 'Medio Ambiente']
  },
  {
    id: '3',
    name: 'Cristina Puga Pedregosa',
    position: 'Concejala',
    party: 'PSOE',
    email: 'deportes@gobernador.es',
    phone: '958 XX XX XX',
    image: 'https://www.gobernador.es/.galleries/imagenes_corporacion/WhatsApp-Image-2023-07-26-at-09.50.39-2.jpeg?__scale=w:900,h:949,t:2,c:000000',
    responsibilities: ['Área de Festejos','Deportes',  'Igualdad', 'Bienestar Social']
  },
  {
    id: '4',
    name: 'Raquel Viedma del Moral',
    position: 'Concejala',
    party: 'PSOE',
    email: 'servicios@gobernador.es',
    phone: '958 XX XX XX',
    image: 'https://www.gobernador.es/.galleries/imagenes_corporacion/WhatsApp-Image-2023-07-26-at-09.50.39-5.jpeg?__scale=w:900,h:949,t:2,c:000000',
    responsibilities: ['Área de Educación', 'Cultura', 'Participación Ciudadana', 'Economía', 'Hacienda']
  },
  {
    id: '5',
    name: 'Sandra Plaza Pérez',
    position: 'PSOE',
    party: 'PP',
    email: 'pp@gobernador.es',
    phone: '958 XX XX XX',
    image: 'https://www.gobernador.es/export/sites/Gobernador/.galleries/imagenes_corporacion/Sandra-Plaza-Perez-alcaldesa-Gobernador_1780031992_180440115_667x375.jpg_193565055.jpg',
    responsibilities: ['Portavoz del Grupo Municipal PP']
  }
];

export function AboutTab() {
  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-r from-emerald-600 to-teal-600 text-white p-6 rounded-xl">
        <h2>Corporación Municipal</h2>
        <p className="text-emerald-50 mt-2">Conoce a los representantes de nuestro pueblo</p>
      </div>

      <Card className="border-green-200">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Building2 className="w-5 h-5 text-primary" />
            Ayuntamiento de Gobernador
          </CardTitle>
          <CardDescription>
            Corporación Municipal 2023-2027
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="grid md:grid-cols-2 gap-3">
            <div className="flex items-start gap-2">
              <Phone className="w-5 h-5 text-primary mt-0.5" />
              <div>
                <p className="text-muted-foreground">Teléfono</p>
                <p>958 69 20 01</p>
              </div>
            </div>
            <div className="flex items-start gap-2">
              <Mail className="w-5 h-5 text-primary mt-0.5" />
              <div>
                <p className="text-muted-foreground">Email</p>
                <p>gobernador@dipgra.es</p>
              </div>
            </div>
          </div>
          <div className="bg-muted/50 p-4 rounded-lg">
            <p className="text-muted-foreground">
              <strong>Horario de atención:</strong> Lunes a Viernes de 9:00 a 14:00 horas
            </p>
          </div>
        </CardContent>
      </Card>

      <div>
        <div className="flex items-center gap-2 mb-4">
          <Users className="w-5 h-5 text-primary" />
          <h3>Miembros de la Corporación</h3>
        </div>

        <div className="grid gap-4">
          {councilMembers.map(member => (
            <Card
              key={member.id}
              className={`overflow-hidden border-green-200 hover:shadow-md transition-shadow ${
                member.position === 'Alcalde' ? 'ring-2 ring-primary/20' : ''
              }`}
            >
              <div className="grid md:grid-cols-[200px_1fr] gap-4">
                <div className="relative h-64 md:h-auto">
                  <ImageWithFallback
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover"
                  />
                  {member.position === 'Alcalde' && (
                    <Badge className="absolute top-3 left-3 bg-primary">
                      Alcalde
                    </Badge>
                  )}
                </div>

                <div className="p-6">
                  <div className="mb-4">
                    <h3 className="mb-1">{member.name}</h3>
                    <p className="text-muted-foreground mb-2">{member.position}</p>
                   
                  </div>

                  <div className="space-y-3 mb-4">
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Mail className="w-4 h-4 text-primary" />
                      <a
                        href={`mailto:${member.email}`}
                        className="hover:text-primary transition-colors"
                      >
                        {member.email}
                      </a>
                    </div>
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Phone className="w-4 h-4 text-primary" />
                      <span>{member.phone}</span>
                    </div>
                  </div>

                  <div>
                    <p className="text-muted-foreground mb-2">
                      Áreas de responsabilidad:
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {member.responsibilities.map((resp, index) => (
                        <Badge
                          key={index}
                          variant="secondary"
                          className="bg-muted"
                        >
                          {resp}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>

     
    </div>
  );
}
