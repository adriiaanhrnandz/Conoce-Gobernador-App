import { useState } from 'react';
import { Calendar as CalendarIcon, MapPin, Clock } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Calendar } from './ui/calendar';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { EventDetailDialog } from './EventDetailDialog';

interface Event {
  id: string;
  name: string;
  date: Date;
  time: string;
  location: string;
  description: string;
  category: string;
  image: string;
  details: string;
}

const events: Event[] = [
  {
    id: '1',
    name: 'Fiestas Patronales de San Sebastián',
    date: new Date(2025, 0, 20),
    time: '11:00 - 23:00',
    location: 'Plaza del Ayuntamiento',
    description: 'Celebración anual en honor al patrón del pueblo',
    category: 'Religioso',
    image: 'https://images.unsplash.com/photo-1597595839116-7b1536980449?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzcGFuaXNoJTIwZmVzdGl2YWwlMjBjZWxlYnJhdGlvbnxlbnwxfHx8fDE3NjEyNTY4Mjd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    details: 'Las fiestas patronales incluyen procesión, misa solemne, actuaciones musicales y verbena popular. Una tradición que se celebra desde hace más de 400 años.'
  },
  {
    id: '2',
    name: 'Mercado de Productos Locales',
    date: new Date(2025, 10, 1),
    time: '10:00 - 14:00',
    location: 'Plaza del Ayuntamiento',
    description: 'Mercado mensual con productos de la tierra',
    category: 'Comercial',
    image: 'https://images.unsplash.com/photo-1748522474927-11ab380598db?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0cmFkaXRpb25hbCUyMHNwYW5pc2glMjBmb29kfGVufDF8fHx8MTc2MTI1NjgyN3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    details: 'Productores locales ofrecen aceite de oliva, miel, embutidos, quesos y otros productos artesanales de la comarca.'
  },
  {
    id: '3',
    name: 'Ruta de Senderismo por los Olivares',
    date: new Date(2025, 10, 8),
    time: '09:00 - 13:00',
    location: 'Salida desde Casa de la Cultura',
    description: 'Ruta guiada por los campos de olivos',
    category: 'Deportivo',
    image: 'https://images.unsplash.com/photo-1752941039844-cea74355bf34?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvbGl2ZSUyMGdyb3ZlcyUyMHNwYWlufGVufDF8fHx8MTc2MTI1NjgyN3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    details: 'Ruta de dificultad media que recorre los olivares centenarios de la zona. Incluye degustación de aceite al finalizar.'
  },
  {
    id: '4',
    name: 'Taller de Cerámica Tradicional',
    date: new Date(2025, 10, 15),
    time: '18:00 - 20:00',
    location: 'Casa de la Cultura',
    description: 'Aprende técnicas tradicionales de cerámica',
    category: 'Cultural',
    image: 'https://images.unsplash.com/photo-1759434613840-236d826a99e5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzcGFuaXNoJTIwdmlsbGFnZSUyMGFuZGFsdXNpYXxlbnwxfHx8fDE3NjEyNTY4MjV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    details: 'Taller impartido por artesanos locales donde aprenderás las técnicas tradicionales de alfarería de la zona.'
  },
  {
    id: '5',
    name: 'Concierto de Navidad',
    date: new Date(2025, 11, 22),
    time: '20:00 - 22:00',
    location: 'Iglesia de San Sebastián',
    description: 'Concierto de villancicos y música navideña',
    category: 'Cultural',
    image: 'https://images.unsplash.com/photo-1681238303048-8adc268098c9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzcGFuaXNoJTIwY2h1cmNoJTIwdG93ZXJ8ZW58MXx8fHwxNzYxMjU2ODI2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    details: 'Coro municipal y agrupación musical presentan un repertorio de villancicos tradicionales y música clásica navideña.'
  }
];

export function EventsTab() {
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date());
  const [selectedEvent, setSelectedEvent] = useState<Event | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const upcomingEvents = events
    .filter(event => event.date >= new Date())
    .sort((a, b) => a.date.getTime() - b.date.getTime());

  const eventDates = events.map(e => e.date);

  const handleEventClick = (event: Event) => {
    setSelectedEvent(event);
    setIsDialogOpen(true);
  };

  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-r from-emerald-600 to-teal-600 text-white p-6 rounded-xl">
        <h2>Eventos y Actividades</h2>
        <p className="text-emerald-50 mt-2">Próximas celebraciones y actividades en Gobernador</p>
      </div>

      <Card className="border-green-200">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <CalendarIcon className="w-5 h-5 text-primary" />
            Calendario de Eventos
          </CardTitle>
        </CardHeader>
        <CardContent className="flex justify-center">
          <Calendar
            mode="single"
            selected={selectedDate}
            onSelect={setSelectedDate}
            className="rounded-md border-green-200"
            modifiers={{
              event: eventDates
            }}
            modifiersClassNames={{
              event: 'bg-primary/20 font-bold'
            }}
          />
        </CardContent>
      </Card>

      <div>
        <h3 className="mb-4">Próximos Eventos</h3>
        <div className="grid gap-4">
          {upcomingEvents.map(event => (
            <Card 
              key={event.id} 
              className="overflow-hidden border-green-200 hover:shadow-lg transition-shadow cursor-pointer"
              onClick={() => handleEventClick(event)}
            >
              <div className="relative h-48">
                <ImageWithFallback
                  src={event.image}
                  alt={event.name}
                  className="w-full h-full object-cover"
                />
                <Badge className="absolute top-3 right-3 bg-primary">
                  {event.category}
                </Badge>
              </div>

              <CardHeader>
                <CardTitle>{event.name}</CardTitle>
                <CardDescription>{event.description}</CardDescription>
              </CardHeader>

              <CardContent className="space-y-3">
                <div className="flex items-center gap-3 text-muted-foreground">
                  <CalendarIcon className="w-5 h-5 text-primary" />
                  <span>
                    {event.date.toLocaleDateString('es-ES', {
                      weekday: 'long',
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric'
                    })}
                  </span>
                </div>

                <div className="flex items-center gap-3 text-muted-foreground">
                  <Clock className="w-5 h-5 text-primary" />
                  <span>{event.time}</span>
                </div>

                <div className="flex items-center gap-3 text-muted-foreground">
                  <MapPin className="w-5 h-5 text-primary" />
                  <span>{event.location}</span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {upcomingEvents.length === 0 && (
        <div className="text-center py-12">
          <CalendarIcon className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
          <h3 className="text-muted-foreground">No hay eventos próximos</h3>
          <p className="text-muted-foreground">Vuelve pronto para ver nuevas actividades</p>
        </div>
      )}

      <EventDetailDialog
        event={selectedEvent}
        isOpen={isDialogOpen}
        onClose={() => setIsDialogOpen(false)}
      />
    </div>
  );
}
