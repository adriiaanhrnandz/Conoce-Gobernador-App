import { useState } from 'react';
import { Newspaper, Calendar, TrendingUp } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Heart } from 'lucide-react';
import { Button } from './ui/button';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { NewsDetailDialog } from './NewsDetailDialog';
import FagostoIMG from '../assets/Fagosto.jpg';
import FoctubreIMG from '../assets/Foctubre.jpg';
import FmayoIMG from '../assets/Fmayo.jpg';
import FrssIMG from '../assets/Frss.jpg';
import FSSIMG from '../assets/FSS.png';

interface NewsItem {
  id: string;
  title: string;
  summary: string;
  content: string;
  category: string;
  date: Date;
  image: string;
  featured: boolean;
}

// 🔥 NUEVO: Añadimos las props para controlar el dialogo desde fuera
interface NewsTabProps {
  favorites: string[];
  onToggleFavorite: (id: string) => void;
  openNewsId: string | null;
  onOpenNews: (id: string) => void;
  onCloseNews: () => void;
}

const news: NewsItem[] = [
  {
    id: '1',
    title: 'Fiestas de mayo',
    summary: 'Fiestas de mayo',
    content: 'Se celebra el día 13 de mayo, en honor de la Virgen de Fátima. La organizan las mayordomas, elegidas cada año entre las vecinas del pueblo.',
    category: 'Municipal',
    date: new Date(2026, 5, 13),
    image: FmayoIMG,
    featured: false
  },
  {
    id: '2',
    title: 'Fiestas de agosto',
    summary: 'Fiestas de Agosto',
    content: 'Son las fiestas más importantes del municipio. Se  celebran el 14, 15 y 16 de agosto, en honor a la  Virgen del Rosario, Patrona del pueblo.',
    category: 'Municipal',
    date: new Date(2026, 8, 14),
    image: FagostoIMG,
    featured: true
  },
  {
    id: '3',
    title: 'Fiestas de octubre',
    summary: 'Fiestas de octubre',
    content: 'Antiguamente eran las fiestas más importantes del pueblo. Se celebran el día 7 de octubre, día de la Virgen del Rosario. A pesar de que las fiestas se cambiaron a agosto, se ha mantenido el día 7 de octubre como festivo.',
    category: 'Municipal',
    date: new Date(2026, 10, 7),
    image: FoctubreIMG,
    featured: false
  },
  {
    id: '4',
    title: 'Romería de San Sebastián',
    summary: 'Romería de San Sebastián',
    content: 'La Romería de San Sebastián se celebró por primera vez en abril de 2010, para recuperar la tradición de celebrar una fiesta en honor a San Sebastián, primer patrón del pueblo.',
    category: 'Municipal',
    date: new Date(2026, 4, 1),
    image: FrssIMG,
    featured: false
  },
  {
    id: '5',
    title: 'Semana Santa',
    summary: 'Semana Santa',
    content: 'La Semana Santa de este municipio se caracteriza por la ausencia de salidas procesionales de las imágenes. En su lugar, se conserva la tradición de celebrar diversos cultos religiosos, como el lavatorio de los pies y el traslado del Cuerpo de Cristo desde el Sagrario hasta el Monumento.',
    category: 'Municipal',
    date: new Date(2026, 3, 29),
    image: FSSIMG,
    featured: false
  },
];

export function NewsTab({ 
  favorites = [], 
  onToggleFavorite,
  openNewsId,   // 🔥 Recibimos el ID
  onOpenNews,   // 🔥 Función para abrir
  onCloseNews   // 🔥 Función para cerrar
}: NewsTabProps) {

  const [selectedCategory, setSelectedCategory] = useState<string>('Todas');
  
  // 🔥 YA NO NECESITAMOS ESTADO LOCAL PARA EL DIÁLOGO
  // Calculamos la noticia activa basándonos en la prop 'openNewsId'
  const selectedNews = openNewsId ? news.find(n => n.id === openNewsId) || null : null;
  const isDialogOpen = !!selectedNews; // Si hay noticia seleccionada, el dialogo está abierto

  const categories = ['Todas', ...Array.from(new Set(news.map(n => n.category)))];
  
  const filteredNews = news
    .filter(item => selectedCategory === 'Todas' || item.category === selectedCategory)
    .sort((a, b) => b.date.getTime() - a.date.getTime());

  const featuredNews = news.filter(item => item.featured);

  const handleNewsClick = (newsItem: NewsItem) => {
    // 🔥 En lugar de setState local, avisamos al padre (App.tsx)
    onOpenNews(newsItem.id);
  };
  
  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-r from-emerald-600 to-teal-600 text-white p-6 rounded-xl">
        <h2>Noticias y Novedades</h2>
        <p className="text-emerald-50 mt-2">Mantente informado sobre lo que pasa en Gobernador</p>
      </div>

      {featuredNews.length > 0 && (
        <div>
          <div className="flex items-center gap-2 mb-4">
            <TrendingUp className="w-5 h-5 text-primary" />
            <h3>Destacadas</h3>
          </div>
          <div className="grid gap-4">
            {featuredNews.map(item => (
              <Card 
                key={item.id} 
                className="overflow-hidden border-green-200 shadow-lg cursor-pointer hover:shadow-xl transition-shadow"
                onClick={() => handleNewsClick(item)}
              >
                <div className="relative h-64">
                  <ImageWithFallback
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover"
                  />
                  
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4 text-white">
                    <Badge className="mb-2 bg-primary">Destacada</Badge>
                    <h3 className="text-white">{item.title}</h3>
                  </div>
                </div>
                <CardContent className="p-4">
                  <p className="text-muted-foreground mb-4">{item.summary}</p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Calendar className="w-4 h-4" />
                      <span>
                        {item.date.toLocaleDateString('es-ES', {
                          day: 'numeric',
                          month: 'long',
                          year: 'numeric'
                        })}
                      </span>
                    </div>
                    <Badge variant="outline" className="border-green-200">
                      {item.category}
                    </Badge>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      )}

      <div>
        <div className="flex gap-2 overflow-x-auto pb-2 mb-4">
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

        <div className="grid gap-4">
          {filteredNews.map(item => (
            <Card 
              key={item.id} 
              className="border-green-200 hover:shadow-md transition-shadow cursor-pointer"
              onClick={() => handleNewsClick(item)}
            >
              <CardHeader>
                <div className="flex items-start relative justify-between gap-3">
                 <Button
                  variant="secondary"
                  size="icon"
                  className="absolute top-3 right-3 bg-white/90 hover:bg-white"
                  onClick={(e) => {
                    e.stopPropagation();
                    onToggleFavorite(`news-${item.id}`);
                  }}
                >
                  <Heart
                    className={`w-5 h-5 cursor-pointer ${
                      favorites.includes(`news-${item.id}`)
                        ? 'fill-red-500 text-red-500'
                        : 'text-gray-500'
                    }`}
                  />
                </Button>

                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <Newspaper className="w-5 h-5 text-primary" />
                      <Badge variant="outline" className="border-green-200">
                        {item.category}
                      </Badge>
                    </div>
                    <CardTitle>{item.title}</CardTitle>
                    <CardDescription className="flex items-center gap-2 mt-2">
                      <Calendar className="w-4 h-4" />
                      {item.date.toLocaleDateString('es-ES', {
                        day: 'numeric',
                        month: 'long',
                        year: 'numeric'
                      })}
                    </CardDescription>
                  </div>
                </div>
              </CardHeader>

              <CardContent>
                <p className="text-muted-foreground">{item.summary}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {filteredNews.length === 0 && (
        <div className="text-center py-12">
          <Newspaper className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
          <h3 className="text-muted-foreground">No hay noticias en esta categoría</h3>
          <p className="text-muted-foreground">Selecciona otra categoría para ver más noticias</p>
        </div>
      )}

      {/* 🔥 Usamos onCloseNews que viene de las props */}
      <NewsDetailDialog
        news={selectedNews}
        isOpen={isDialogOpen}
        onClose={onCloseNews} 
      />
    </div>
  );
}