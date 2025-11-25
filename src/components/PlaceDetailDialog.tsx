import { MapPin, Clock, Phone, X } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from './ui/dialog';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { ImageWithFallback } from './figma/ImageWithFallback';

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

interface PlaceDetailDialogProps {
  place: Place | null;
  isOpen: boolean;
  onClose: () => void;
}

export function PlaceDetailDialog({ place, isOpen, onClose }: PlaceDetailDialogProps) {
  if (!place) return null;

  const openInMaps = (coordinates: { lat: number; lng: number }) => {
    window.open(`https://www.google.com/maps?q=${coordinates.lat},${coordinates.lng}`, '_blank');
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center justify-between pr-8">
            <span>{place.name}</span>
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          <div className="relative h-96 rounded-lg overflow-hidden">
            <ImageWithFallback
              src={place.image}
              alt={place.name}
              className="w-full h-full object-cover"
            />
            <Badge className="absolute top-4 right-4 bg-primary">
              {place.category}
            </Badge>
          </div>

          <div>
            <h3 className="mb-2">Descripción</h3>
            <p className="text-muted-foreground mb-4">{place.description}</p>
            <p className="text-foreground">{place.details}</p>
          </div>

          <div className="space-y-4 bg-muted/50 p-4 rounded-lg">
            <div className="flex items-start gap-3">
              <MapPin className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
              <div className="flex-1">
                <p className="text-muted-foreground">Dirección</p>
                <p>{place.address}</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Clock className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
              <div className="flex-1">
                <p className="text-muted-foreground">Horario</p>
                <p>{place.hours}</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Phone className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
              <div className="flex-1">
                <p className="text-muted-foreground">Teléfono</p>
                <p>{place.phone}</p>
              </div>
            </div>
          
          </div>

          <Button
            onClick={() => openInMaps(place.coordinates)}
            className="w-full bg-primary hover:bg-primary/90"
          >
            <MapPin className="w-4 h-4 mr-2" />
            Ver en Google Maps
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
