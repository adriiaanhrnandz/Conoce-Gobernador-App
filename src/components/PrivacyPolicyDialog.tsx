import { Shield, Cookie } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from './ui/dialog';
import { Button } from './ui/button';
import { ScrollArea } from './ui/scroll-area';



interface PrivacyPolicyDialogProps {
  isOpen: boolean;
  onAccept: () => void;
  onReject: () => void;
  showActions?: boolean;
}

export function PrivacyPolicyDialog({ isOpen, onAccept, onReject, showActions = true }: PrivacyPolicyDialogProps) {
  return (
    <Dialog open={isOpen} onOpenChange={showActions ? undefined : onReject}>
      <DialogContent className="max-w-3xl max-h-[90vh]">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Shield className="w-5 h-5 text-primary" />
            Política de Privacidad y Cookies
          </DialogTitle>
        </DialogHeader>

        <ScrollArea className="h-[60vh] pr-4">
          <div className="space-y-6">
            <section>
              <h3 className="mb-3">1. Información General</h3>
              <p className="text-muted-foreground">
                La aplicación "Conoce Gobernador" respeta su privacidad y se compromete a proteger sus datos personales.
                Esta política de privacidad le informará sobre cómo tratamos sus datos personales cuando usa nuestra aplicación.
              </p>
            </section>

            <section>
              <h3 className="mb-3">2. Datos que Recopilamos</h3>
              <p className="text-muted-foreground mb-2">
                Podemos recopilar, usar, almacenar y transferir diferentes tipos de datos personales sobre usted:
              </p>
              <ul className="list-disc list-inside space-y-1 text-muted-foreground ml-4">
                <li>Datos de identidad: nombre, apellidos</li>
                <li>Datos de contacto: dirección de correo electrónico</li>
                <li>Datos de perfil: fecha de nacimiento, género, nacionalidad, ciudad de residencia</li>
                <li>Datos de uso: información sobre cómo utiliza nuestra aplicación</li>
                <li>Preferencias: lugares, eventos y noticias favoritas</li>
              </ul>
            </section>

            <section>
              <h3 className="mb-3">3. Cómo Usamos sus Datos</h3>
              <p className="text-muted-foreground mb-2">
                Utilizamos sus datos personales para:
              </p>
              <ul className="list-disc list-inside space-y-1 text-muted-foreground ml-4">
                <li>Gestionar su cuenta y proporcionarle acceso a las funcionalidades de la aplicación</li>
                <li>Personalizar su experiencia en la aplicación</li>
                <li>Enviarle notificaciones sobre eventos y noticias (si ha dado su consentimiento)</li>
                <li>Mejorar nuestros servicios</li>
              </ul>
            </section>

            <section>
              <h3 className="mb-3">4. Seguridad de los Datos</h3>
              <p className="text-muted-foreground">
                Hemos implementado medidas de seguridad apropiadas para prevenir que sus datos personales sean
                accidentalmente perdidos, usados o accedidos de manera no autorizada, alterados o divulgados.
                Sus datos están almacenados de forma segura utilizando servicios de Supabase.
              </p>
            </section>

            <section>
              <h3 className="mb-3 flex items-center gap-2">
                <Cookie className="w-5 h-5 text-primary" />
                5. Política de Cookies
              </h3>
              <p className="text-muted-foreground mb-2">
                Nuestra aplicación utiliza cookies y tecnologías similares para:
              </p>
              <ul className="list-disc list-inside space-y-1 text-muted-foreground ml-4">
                <li>Mantener su sesión activa</li>
                <li>Recordar sus preferencias de idioma</li>
                <li>Mejorar el rendimiento de la aplicación</li>
              </ul>
            </section>

            <section>
              <h3 className="mb-3">6. Sus Derechos</h3>
              <p className="text-muted-foreground mb-2">
                Según el RGPD, usted tiene derecho a:
              </p>
              <ul className="list-disc list-inside space-y-1 text-muted-foreground ml-4">
                <li>Acceder a sus datos personales</li>
                <li>Rectificar datos incorrectos</li>
                <li>Solicitar la eliminación de sus datos</li>
                <li>Oponerse al procesamiento de sus datos</li>
                <li>Solicitar la portabilidad de sus datos</li>
                <li>Retirar su consentimiento en cualquier momento</li>
              </ul>
            </section>

            <section>
              <h3 className="mb-3">7. Retención de Datos</h3>
              <p className="text-muted-foreground">
                Conservaremos sus datos personales solo durante el tiempo que sea necesario para cumplir con los
                fines para los que los recopilamos, incluidos los fines de satisfacer cualquier requisito legal,
                contable o de informes.
              </p>
            </section>

            <section>
              <h3 className="mb-3">8. Contacto</h3>
              <p className="text-muted-foreground">
                Si tiene alguna pregunta sobre esta política de privacidad o nuestras prácticas de privacidad,
                póngase en contacto con nosotros en: ayuntamiento@gobernador.es
              </p>
            </section>

            <section>
              <h3 className="mb-3">9. Cambios en la Política</h3>
              <p className="text-muted-foreground">
                Nos reservamos el derecho de actualizar esta política de privacidad en cualquier momento.
                Le notificaremos cualquier cambio publicando la nueva política en esta aplicación.
              </p>
            </section>

            <p className="text-muted-foreground mt-6">
              <strong>Última actualización:</strong> 24 de octubre de 2025
            </p>
          </div>
        </ScrollArea>

        {showActions && (
          <DialogFooter className="flex gap-2 sm:gap-2">
            <Button
              variant="outline"
              onClick={onReject}
              className="flex-1 border-red-200 text-red-600 hover:bg-red-50"
            >
              Rechazar
            </Button>
            <Button
              onClick={onAccept}
              className="flex-1 bg-primary hover:bg-primary/90"
            >
              Aceptar
            </Button>
          </DialogFooter>
        )}
      </DialogContent>
    </Dialog>
  );
}




    description: '\n\n Delgadillo es una pequeña localidad del municipio de Gobernador, situada en los Montes Orientales de Granada. Rodeada de cerros, ramblas y paisajes propios del Geoparque de Granada, destaca por su tranquilidad y su entorno natural. \n\nEs un punto ideal para senderistas y viajeros que buscan rutas rurales, parajes como el Zurraero y un ambiente auténtico de montaña andaluza.',


        description: '\n\n El municipio de Gobernador se integra dentro del Geoparque de Granada como un enclave privilegiado para observar y disfrutar de su riqueza natural. En su entorno pueden encontrarse formaciones geológicas singulares, paisajes abiertos y rutas que permiten conocer el valor científico y educativo del territorio.\n\nAdemás del interés geológico, el entorno de Gobernador ofrece rutas naturales, hitos paisajísticos y espacios ideales para el senderismo, donde el visitante puede descubrir la conexión entre la naturaleza y la vida rural tradicional.\n\nEste equilibrio entre patrimonio natural y cultural convierte a Gobernador en un lugar idóneo para el turismo sostenible, educativo y de naturaleza.',


            description: '\n\n El Zurraero de Delgadillo es un enclave natural situado en los Montes Orientales de Granada, famoso por su pequeña cascada y su entorno de ramblas, tajos y vegetación mediterránea.\n\n Este paraje destaca como punto de interés dentro de las rutas de senderismo que conectan Delgadillo con los cortijos y paisajes del municipio de Gobernador. Su cascada, especialmente vistosa tras épocas de lluvia, ofrece un rincón refrescante y fotogénico en un ambiente semiárido. \n\nEs un lugar perfecto para los amantes de la naturaleza, el senderismo y la exploración de paisajes singulares del Geoparque de Granada.',
