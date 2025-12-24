import { useState, useEffect } from "react";
import { App as CapApp } from '@capacitor/app';

import ZurraeroIMG from "../assets/Zurraero_Delgadillo.png";
import CerroIMG from "../assets/Cerro_Delgadillo.png";
import MuralIMG from "../assets/Mural_Delgadillo.png";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { PlaceDetailDialog } from './PlaceDetailDialog';
import { MapPin, Clock, Phone, X } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from './ui/dialog';
import { Badge } from './ui/badge';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface DelgadilloSection {
  id: string;
  title: string;
  category: string;
  description: string;
  image: string;
  imageUrl: string;
}

const DelgadilloData: DelgadilloSection[] = [
  {
    id: "1",
    title: "¿Qué es Delgadillo?",
    category: "Descubre el pueblo",
    description: "Delgadillo es una pequeña localidad del municipio de Gobernador, situada en los Montes Orientales de Granada. Rodeada de cerros, ramblas y paisajes propios del Geoparque de Granada, destaca por su tranquilidad y su entorno natural.\n\nEs un punto ideal para senderistas y viajeros que buscan rutas rurales, parajes como el Zurraero y un ambiente auténtico de montaña andaluza.\n\n",
    image: MuralIMG,
    imageUrl: "",
  },
  {
    id: "2",
    title: "Cerrillo Delgadillo",
    category: "Entorno Natural",
    description: "El Cerrillo de Delgadillo es una pequeña elevación situada junto a la localidad de Delgadillo, en los Montes Orientales de Granada. Desde su parte alta se obtienen vistas panorámicas del valle, los paisajes semiáridos típicos de la zona. \n\nEs un lugar frecuentado por senderistas y vecinos para pasear, observar el atardecer o disfrutar de la tranquilidad del entorno. Gracias a su acceso sencillo y a su cercanía al núcleo urbano, el Cerrillo de Delgadillo se ha convertido en un punto natural destacado para quienes visitan la zona.\n\n",
    image: CerroIMG,
    imageUrl: "",
  },
  {
    id: "3",
    title: "Zurraero de Delgadillo",
    category: "Lugar destacado",
    description: "El Zurraero es un enclave natural famoso por su pequeña cascada, visible especialmente tras lluvias.\n\nRodeado de ramblas, cortijos y paisajes montañosos, es un destino perfecto para senderistas y amantes de la naturaleza.\n\n",
    image: ZurraeroIMG,
    imageUrl: "",
  },
];






export function EventsTab({ onOpenSection }: { onOpenSection: (id: string) => void }) {
  const [selected, setSelected] = useState<DelgadilloSection | null>(null);
  useEffect(() => {
  const handler = () => {
    if (selected) {
      setSelected(null);
    }
  };

  CapApp.addListener('backButton', handler);

  return () => {
    CapApp.removeAllListeners();
  };
}, [selected]);

  const createSummary = (text: string) =>
    text.split("\n\n")[0].slice(0, 80) + "...";

  return (
    <div className="space-y-6 pb-20">
      <div className="bg-gradient-to-r from-emerald-600 to-teal-600 text-white p-6 rounded-xl">
        <h2 className="text-2xl font-bold">Delgadillo Gobernador</h2>
        <p className="text-emerald-50 mt-2">Explora las maravillas geológicas de nuestro municipio</p>
      </div>

      <div className="px-4 mt-5 space-y-4">
        {DelgadilloData.map((section) => (
          <div
            key={section.id}
            onClick={() => {
              setSelected(section);
              onOpenSection(section.id);
            }}

            className="bg-white rounded-2xl shadow-md p-4 flex gap-4 active:scale-[0.98] transition-all cursor-pointer border border-gray-100"
          >
            <img src={section.image} alt={section.title} className="w-24 h-24 rounded-xl object-cover" />
            <div className="flex flex-col justify-center">
              <span className="text-emerald-700 text-xs font-semibold tracking-wide">{section.category}</span>
              <h2 className="text-lg font-bold text-gray-900">{section.title}</h2>
              <p className="text-sm text-gray-500">{createSummary(section.description)}</p>
              <p className="text-xs text-emerald-600 font-semibold mt-1">Pulsa para más información →</p>
            </div>
          </div>
        ))}
      </div>

      {/* MODAL DELGADILLO IGUAL QUE PLACEDETAILDIALOG */}
      {/* MODAL DELGADILLO IGUAL QUE PLACEDETAILDIALOG */}
{selected && (
  <Dialog open={true} onOpenChange={() => setSelected(null)}>
    <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
      <DialogHeader>
        <DialogTitle className="flex items-center justify-between pr-8">
          <span>{selected.title}</span>
        </DialogTitle>
      </DialogHeader>

      <div className="space-y-6">
        {/* Imagen */}
        <div className="relative h-96 rounded-lg overflow-hidden">
          <ImageWithFallback
            src={selected.image}
            alt={selected.title}
            className="w-full h-full object-cover"
          />
          <Badge className="absolute top-4 right-4 bg-primary">
            {selected.category}
          </Badge>
        </div>

        {/* Descripción */}
        <div>
          <h3 className="mb-2">Descripción</h3>
          {selected.description.split("\n\n").map((p, i) => (
            <p key={i} className="text-gray-500 mb-2">{p}</p> // Descripciones en gris suave
          ))}
          
        </div>
      </div>
    </DialogContent>
  </Dialog>
  )}
  <style>
        {`
          @keyframes slide-up {
            from { transform: translateY(40px); opacity: 0; }
            to { transform: translateY(0); opacity: 1; }
          }
          .animate-slide-up { animation: slide-up 0.25s ease-out forwards; }
        `}
      </style>
    </div>
  );

}
