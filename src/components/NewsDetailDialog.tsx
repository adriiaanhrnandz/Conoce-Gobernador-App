import { Calendar } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "./ui/dialog";
import { Badge } from "./ui/badge";
import { ImageWithFallback } from "./figma/ImageWithFallback";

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

interface NewsDetailDialogProps {
  news: NewsItem | null;
  isOpen: boolean;
  onClose: () => void;
}

export function NewsDetailDialog({
  news,
  isOpen,
  onClose,
}: NewsDetailDialogProps) {
  if (!news) return null;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center justify-between pr-8">
            {news.title}
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          <div className="relative h-96 rounded-lg overflow-hidden">
            <ImageWithFallback
              src={news.image}
              alt={news.title}
              className="w-full h-full object-cover"
            />
            {news.featured && (
              <Badge className="absolute top-4 right-4 bg-primary">
                Destacada
              </Badge>
            )}
          </div>

          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 text-muted-foreground">
              <Calendar className="w-4 h-4" />
              <span>
                {news.date.toLocaleDateString("es-ES", {
                  day: "numeric",
                  month: "long",
                  year: "numeric",
                })}
              </span>
            </div>
            <Badge variant="outline" className="border-green-200">
              {news.category}
            </Badge>
          </div>

          <div>
            <h3 className="mb-2">Resumen</h3>
            <p className="text-muted-foreground mb-4">{news.summary}</p>
          </div>

          <div>
            <h3 className="mb-2">Noticia Completa</h3>
            <p className="text-foreground leading-relaxed">{news.content}</p>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
