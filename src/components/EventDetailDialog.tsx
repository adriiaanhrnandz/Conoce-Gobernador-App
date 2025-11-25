import { Calendar, MapPin, Clock, Users } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from './ui/dialog';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { ImageWithFallback } from './figma/ImageWithFallback';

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

interface EventDetailDialogProps {
  event: Event | null;
  isOpen: boolean;
  onClose: () => void;
}

export function EventDetailDialog({ event, isOpen, onClose }: EventDetailDialogProps) {
  if (!event) return null;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center justify-between pr-8">
            <span>{event.name}</span>
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          <div className="relative h-96 rounded-lg overflow-hidden">
            <ImageWithFallback
              src={event.image}
              alt={event.name}
              className="w-full h-full object-cover"
            />
            <Badge className="absolute top-4 right-4 bg-primary">
              {event.category}
            </Badge>
          </div>

          <div>
            <h3 className="mb-2">Descripción</h3>
            <p className="text-muted-foreground mb-4">{event.description}</p>
            <p className="text-foreground">{event.details}</p>
          </div>

          <div className="space-y-4 bg-muted/50 p-4 rounded-lg">
            <div className="flex items-center gap-3">
              <Calendar className="w-5 h-5 text-primary" />
              <div>
                <p className="text-muted-foreground">Fecha</p>
                <p>
                  {event.date.toLocaleDateString('es-ES', {
                    weekday: 'long',
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric'
                  })}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <Clock className="w-5 h-5 text-primary" />
              <div>
                <p className="text-muted-foreground">Horario</p>
                <p>{event.time}</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <MapPin className="w-5 h-5 text-primary" />
              <div>
                <p className="text-muted-foreground">Ubicación</p>
                <p>{event.location}</p>
              </div>
            </div>
          </div>

          <Button className="w-full bg-primary hover:bg-primary/90">
            <Users className="w-4 h-4 mr-2" />
            Más información
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
