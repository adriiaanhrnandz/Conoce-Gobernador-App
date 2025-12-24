import { useState } from 'react';
import { User, Heart, Settings, Globe, Lock, Shield, LogOut, ChevronRight, Edit2, Trash2, Key, Instagram, Facebook, Languages } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Badge } from './ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Switch } from './ui/switch';
import { createClient } from '@supabase/supabase-js';
import { projectId, publicAnonKey } from '../utils/supabase/info';
import { toast } from 'sonner';
import { PrivacyPolicyDialog } from './PrivacyPolicyDialog';
import { useTranslation } from 'react-i18next';



import FmayoIMG from '../assets/Fmayo.jpg';
import FagostoIMG from '../assets/Fagosto.jpg';
import FoctubreIMG from '../assets/Foctubre.jpg';
import FrssIMG from '../assets/Frss.jpg';
import FSSIMG from '../assets/FSS.png';



import AyuntamientoIMG from '../assets/ayuntamiento.jpg'; // usa la que quieras
import IglesiaIMG from '../assets/iglesia.jpg';
import ConsultorioIMG from '../assets/Consultorio.png';
import FarmaciaIMG from '../assets/Farmacia.png';
import CasaCulturaIMG from '../assets/casa-cultura.png';
import BarIMG from '../assets/BAR.png';
import FunerariaIMG from '../assets/funeraria.jpeg';
import ParqueIMG from '../assets/ParqueInfantil.png';
import PiscinaIMG from '../assets/Fpiscina.png';

const placeImages: Record<string, string> = {
  '1': 'https://static.grupojoly.com/clip/3569f575-729a-4b1f-b15e-f1e384f21ae8_16-9-aspect-ratio_1600w_0.webp',
  '2': 'https://old.consvega.com/wp-content/uploads/2019/11/iglesia-de-gobernador.jpg',
  '3': ConsultorioIMG,
  '4': FarmaciaIMG,
  '5': CasaCulturaIMG,
  '6': BarIMG,
  '7': FunerariaIMG,
  '8': ParqueIMG,
  '9': PiscinaIMG,
};




interface ProfileTabProps {
  user: any;
  accessToken: string;
  isGuest: boolean;
  favorites: string[];
  onLogout: () => void;
  onOpenFavorite: (placeId: string) => void;

  // 👇 AÑADIR
  activeSection: ProfileSection;
  setActiveSection: (section: ProfileSection) => void;
  onOpenNews: (newsId: string) => void;

}




type ProfileSection = 'menu' | 'edit-account' | 'favorites' | 'complete-profile' | 'privacy' | 'language' | 'policy' | 'redes';

const placesData = [
  { id: '1', name: 'Ayuntamiento', type: 'place' },
  { id: '2', name: 'Iglesia parroquial de Nuestra Señora de la Anunciación', type: 'place' },
  { id: '3', name: 'Consultorio Médico', type: 'place' },
  { id: '4', name: 'Farmacia', type: 'place' },
  { id: '5', name: 'Edificio Multiusos', type: 'place' },
  { id: '6', name: 'Bar Los Mayorales casa Puri', type: 'place' },
  { id: '7', name: 'Funeriaria', type: 'place' },
  { id: '8', name: 'Parque Infantil', type: 'place' },
  { id: '9', name: 'Piscina Municipal', type: 'place' }
];



export function ProfileTab({
  user,
  accessToken,
  isGuest,
  favorites,
  onLogout,
  onOpenFavorite,
  activeSection,
  setActiveSection,
  onOpenNews
}: ProfileTabProps) {


  const [showPolicyDialog, setShowPolicyDialog] = useState(false);
  const news = [
  { id: '1', title: 'Fiestas de mayo', image: FmayoIMG },
  { id: '2', title: 'Fiestas de agosto', image: FagostoIMG },
  { id: '3', title: 'Fiestas de octubre', image: FoctubreIMG },
  { id: '4', title: 'Romería de San Sebastián', image: FrssIMG },
  { id: '5', title: 'Semana Santa', image: FSSIMG },
];



  // Edit Account
  const [name, setName] = useState(user?.user_metadata?.name || '');
  const [lastName, setLastName] = useState(user?.user_metadata?.lastName || '');
  const [email, setEmail] = useState(user?.email || '');
  const [loading, setLoading] = useState(false);

  
  // Complete Profile
  const [birthDate, setBirthDate] = useState(user?.user_metadata?.birthDate || '');
  const [gender, setGender] = useState(user?.user_metadata?.gender || '');
  const [nationality, setNationality] = useState(user?.user_metadata?.nationality || '');
  const [city, setCity] = useState(user?.user_metadata?.city || '');
  
  // Privacy
  const [isPrivate, setIsPrivate] = useState(user?.user_metadata?.isPrivate || false);
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  
  // Language
    const { t, i18n } = useTranslation(); // <-- AQUÍ traes t
const [selectedLanguage, setSelectedLanguage] = useState<'es' | 'en' | 'fr'>('es');

  const handleSaveLanguage = (lang: string) => {
 if (!selectedLanguage) return; // evita undefined
  i18n.changeLanguage(selectedLanguage);
  toast.success('Idioma actualizado');
  setActiveSection('menu');
};

const supabase = createClient(
  `https://${projectId}.supabase.co`,
  publicAnonKey
);

  const getInitials = (name: string) => {
    if (!name) return 'IN';
    return name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
  };


interface LikeItem {
  id: string;
  type: 'place' | 'news';
  title: string;
  image: string;
}

const allFavorites: LikeItem[] = [
  ...placesData.map(p => ({
    id: `place-${p.id}`,
    type: 'place' as const,
    title: p.name,
    image: placeImages[p.id]
  })),
  ...news.map(n => ({
    id: `news-${n.id}`,
    type: 'news' as const,
    title: n.title,
    image: n.image
  }))
];


  const favoriteItems = allFavorites.filter(item =>
  favorites.includes(item.id)
);
const placeFavorites = favoriteItems.filter(item => item.type === 'place');
const newsFavorites = favoriteItems.filter(item => item.type === 'news');



  const handleSaveAccount = async () => {
    if (isGuest) {
      toast.error('Debes iniciar sesión para editar tu perfil');
      return;
    }

    setLoading(true);
    try {
      const response = await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-cd542a07/update-profile`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${accessToken}`,
          },
          body: JSON.stringify({ name, lastName }),
        }
      );

      const result = await response.json();

      if (!response.ok) {
        toast.error('Error al actualizar perfil');
        return;
      }

      toast.success('Datos de cuenta actualizados');
      setActiveSection('menu');
    } catch (error) {
      console.error('Error:', error);
      toast.error('Error al actualizar');
    } finally {
      setLoading(false);
    }
  };

  const handleCompleteProfile = async () => {
    if (isGuest) {
      toast.error('Debes iniciar sesión para completar tu perfil');
      return;
    }

    setLoading(true);
    try {
      const response = await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-cd542a07/update-profile`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${accessToken}`,
          },
          body: JSON.stringify({ birthDate, gender, nationality, city }),
        }
      );

      const result = await response.json();

      if (!response.ok) {
        toast.error('Error al actualizar perfil');
        return;
      }

      toast.success('Perfil completado');
      setActiveSection('menu');
    } catch (error) {
      console.error('Error:', error);
      toast.error('Error al actualizar');
    } finally {
      setLoading(false);
    }
  };





  const handleSavePrivacy = async () => {
    if (isGuest) {
      toast.error('Debes iniciar sesión');
      return;
    }

    setLoading(true);
    try {
      const response = await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-cd542a07/update-profile`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${accessToken}`,
          },
          body: JSON.stringify({ isPrivate }),
        }
      );

      if (response.ok) {
        toast.success('Configuración de privacidad actualizada');
      }
    } catch (error) {
      console.error('Error:', error);
      toast.error('Error al actualizar');
    } finally {
      setLoading(false);
    }
  };

  const handleChangePassword = async () => {
    if (isGuest) {
      toast.error('Debes iniciar sesión');
      return;
    }

    if (newPassword !== confirmPassword) {
      toast.error('Las contraseñas no coinciden');
      return;
    }

    if (newPassword.length < 6) {
      toast.error('La contraseña debe tener al menos 6 caracteres');
      return;
    }

    setLoading(true);
    try {
      const { error } = await supabase.auth.updateUser({
        password: newPassword
      });

      if (error) {
        toast.error('Error al cambiar contraseña');
        return;
      }

      toast.success('Contraseña actualizada correctamente');
      setNewPassword('');
      setConfirmPassword('');
    } catch (error) {
      console.error('Error:', error);
      toast.error('Error al cambiar contraseña');
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteAccount = async () => {
    if (isGuest) return;

    const confirmed = confirm('¿Estás seguro de que deseas eliminar tu cuenta? Esta acción no se puede deshacer.');
    if (!confirmed) return;

    toast.error('Funcionalidad de eliminación de cuenta no implementada. Contacta con el administrador.');
  };

  {/*const handleSaveLanguage = () => {
    toast.success('Idioma actualizado (funcionalidad pendiente de implementación)');
    setActiveSection('menu');
  };*/}

  if (activeSection === 'menu') {
    return (
      <div className="space-y-6 pb-20">
        <div className="bg-gradient-to-r from-emerald-600 to-teal-600 text-white p-6 rounded-xl">
          <h2>General</h2>
          <p className="text-emerald-50 mt-2">Más información</p>
        </div>

        {/* Profile Card */}
         {/* <Card className="border-green-200">
          <CardContent className="pt-6">
            <div className="flex flex-col items-center gap-4">
              <Avatar className="w-24 h-24">
                <AvatarImage src={user?.user_metadata?.avatarUrl} />
                <AvatarFallback className="bg-primary text-white text-2xl">
                  {getInitials(name)}
                </AvatarFallback>
              </Avatar>
              <div className="text-center">
                <h3>{isGuest ? 'Invitado' : name || 'Usuario'}</h3>
                <p className="text-muted-foreground">{email || 'invitado@gobernador.es'}</p>
                
              </div>
            </div>
          </CardContent>
        </Card>  */}

        {/* Menu Options */}
        <div className="space-y-3">
          <Card
            className="border-green-200 cursor-pointer hover:shadow-md transition-shadow"
            onClick={() => !isGuest && setActiveSection('edit-account')}
          >
            {/* <CardContent className="p-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="bg-primary/10 p-2 rounded-lg">
                  <Edit2 className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h4>Editar Datos de la Cuenta</h4>
                  <p className="text-muted-foreground">Nombre, apellidos y email</p>
                </div>
              </div>
              <ChevronRight className="w-5 h-5 text-muted-foreground" />
            </CardContent>*/}
          </Card> 

          <Card
            className="border-green-200 cursor-pointer hover:shadow-md transition-shadow"
            onClick={() => setActiveSection('favorites')}
          >
            <CardContent className="p-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="bg-primary/10 p-2 rounded-lg">
                  <Heart className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h4>Mis Favoritos</h4>
                  <p className="text-muted-foreground">
                    {placeFavorites.length} lugares guardados
                  </p>
                  <p className="text-muted-foreground">
                    {newsFavorites.length} noticias guardadas
                  </p>

                  
                </div>
              </div>
              <ChevronRight className="w-5 h-5 text-muted-foreground" />
            </CardContent>
          </Card>


          
          <Card
  className="border-green-200 cursor-pointer hover:shadow-md transition-shadow"
  onClick={() => setActiveSection('redes')}
>
  <CardContent className="p-4 flex items-center justify-between">
    <div className="flex items-center gap-3">
      <div className="bg-primary/10 p-2 rounded-lg">
        <Globe className="w-5 h-5 text-primary" />
      </div>
      <div>
        <h4>Redes Sociales</h4>
        <p className="text-muted-foreground">Visita nuestras páginas oficiales</p>
      </div>
    </div>
    <ChevronRight className="w-5 h-5 text-muted-foreground" />
  </CardContent>
</Card>

        {/*   <Card
            className="border-green-200 cursor-pointer hover:shadow-md transition-shadow"
            onClick={() => !isGuest && setActiveSection('complete-profile')}
          >
            <CardContent className="p-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="bg-primary/10 p-2 rounded-lg">
                  <User className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h4>Completa tu Perfil</h4>
                  <p className="text-muted-foreground">Información adicional</p>
                </div>
              </div>
              <ChevronRight className="w-5 h-5 text-muted-foreground" />
            </CardContent>
          </Card> */}

       {/*   <Card
            className="border-green-200 cursor-pointer hover:shadow-md transition-shadow"
            onClick={() => setActiveSection('privacy')}
          >
            <CardContent className="p-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="bg-primary/10 p-2 rounded-lg">
                  <Lock className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h4>Privacidad y Opciones</h4>
                  <p className="text-muted-foreground">Seguridad y privacidad</p>
                </div>
              </div>
              <ChevronRight className="w-5 h-5 text-muted-foreground" />
            </CardContent>
          </Card> */}

          <Card
            className="border-green-200 cursor-pointer hover:shadow-md transition-shadow"
            onClick={() => setActiveSection('language')}
          >
            <CardContent className="p-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="bg-primary/10 p-2 rounded-lg">
                  <Languages className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h4>Selecciona Idioma</h4>
                  <p className="text-muted-foreground">Cambia el idioma de la app</p>
                </div>
              </div>
              <ChevronRight className="w-5 h-5 text-muted-foreground" />
            </CardContent>
          </Card>

          <Card
            className="border-green-200 cursor-pointer hover:shadow-md transition-shadow"
            onClick={() => setShowPolicyDialog(true)}
          >
            <CardContent className="p-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="bg-primary/10 p-2 rounded-lg">
                  <Shield className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h4>Política de Privacidad y Cookies</h4>
                  <p className="text-muted-foreground">Lee nuestras políticas</p>
                </div>
              </div>
              <ChevronRight className="w-5 h-5 text-muted-foreground" />
            </CardContent>
          </Card>
        </div>

       
         {/* {isGuest && (
          <Card className="bg-amber-50 border-amber-200">
            <CardContent className="p-4">
              <p className="text-amber-800">
                Estás usando la aplicación en modo invitado. Algunas funciones están limitadas.
                Inicia sesión para acceder a todas las características.
              </p>
            </CardContent>
          </Card>
        )}  */}

        <PrivacyPolicyDialog
          isOpen={showPolicyDialog}
          onAccept={() => setShowPolicyDialog(false)}
          onReject={() => setShowPolicyDialog(false)}
          showActions={false}
        />
      </div>
    );
  }

  if (activeSection === 'edit-account') {
    return (
      <div className="space-y-6 pb-20">
        <Button
          variant="ghost"
          onClick={() => setActiveSection('menu')}
          className="mb-4"
        >
          ← Volver
        </Button>

        <div className="bg-gradient-to-r from-emerald-600 to-teal-600 text-white p-6 rounded-xl">
          <h2>Editar Datos de la Cuenta</h2>
          <p className="text-emerald-50 mt-2">Actualiza tu información personal</p>
        </div>

        <Card className="border-green-200">
          <CardContent className="pt-6 space-y-4">
            <div className="space-y-2">
              <Label>Nombre</Label>
              <Input
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Tu nombre"
                className="border-green-200"
              />
            </div>

            <div className="space-y-2">
              <Label>Apellidos</Label>
              <Input
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
                placeholder="Tus apellidos"
                className="border-green-200"
              />
            </div>

            <div className="space-y-2">
              <Label>Email</Label>
              <Input
                value={email}
                disabled
                className="border-green-200 bg-muted"
              />
              <p className="text-sm text-muted-foreground">
                El email no se puede modificar
              </p>
            </div>

            <Button
              onClick={handleSaveAccount}
              disabled={loading}
              className="w-full bg-primary hover:bg-primary/90"
            >
              {loading ? 'Guardando...' : 'Guardar Información'}
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (activeSection === 'favorites') {
    return (
      <div className="space-y-6 pb-20">
        <Button
          variant="ghost"
          onClick={() => setActiveSection('menu')}
          className="mb-4"
        >
          ← Volver
        </Button>

        <div className="bg-gradient-to-r from-emerald-600 to-teal-600 text-white p-6 rounded-xl">
          <h2>Mis Favoritos</h2>
          <p className="text-emerald-50 mt-2">
            {placeFavorites.length} lugares y {newsFavorites.length} noticias guardadas
          </p>
        </div>


        {favoriteItems.length > 0 ? (

          <div className="space-y-3">
            {favoriteItems.map(item => (
              <Card
                key={item.id}
                className="border-green-200 cursor-pointer hover:shadow-md"
                onClick={() => {
                  if (item.type === 'place') {
                    onOpenFavorite(item.id.replace('place-', ''));
                  }

                  if (item.type === 'news') {
                    onOpenNews(item.id.replace('news-', ''));
                  }

                }}

              >


                <CardContent className="p-4 flex items-center justify-between gap-3">
  <div className="flex items-center gap-3">
    <Heart className="w-5 h-5 fill-red-500 text-red-500" />
    <div>
      <h4 className="leading-tight">{item.title}</h4>
      <Badge variant="secondary" className="mt-1">
        {item.type === 'place' ? 'Lugar' : 'Noticia'}
      </Badge>
    </div>
  </div>

  <img
    src={item.image}
    alt={item.title}
    className="w-12 h-12 rounded-lg object-cover border border-green-200"
  />
</CardContent>



              </Card>
            ))}
          </div>
        ) : (
          <Card className="border-green-200">
            <CardContent className="p-12 text-center">
              <Heart className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-muted-foreground mb-2">No tienes favoritos</h3>
              <p className="text-muted-foreground">
                Explora lugares y añádelos a favoritos
              </p>
            </CardContent>
          </Card>
        )}
      </div>
    );
  }

  if (activeSection === 'redes') {
  return (
    <div className="space-y-6 pb-20">
      <Button
        variant="ghost"
        onClick={() => setActiveSection('menu')}
        className="mb-4"
      >
        ← Volver
      </Button>

      <div className="bg-gradient-to-r from-emerald-600 to-teal-600 text-white p-6 rounded-xl">
        <h2>Redes Sociales del Pueblo</h2>
        <p className="text-emerald-50 mt-2">Síguenos y conoce más</p>
      </div>

      <div className="space-y-3">
        <Card
          className="border-green-200 cursor-pointer hover:shadow-md transition-shadow"
          onClick={() => window.open('https://www.gobernador.es/', '_blank')}
        >
          <CardContent className="p-4 flex items-center gap-3">
            <Globe className="w-5 h-5 text-primary" />
            <span>Página Web</span>
          </CardContent>
        </Card>

        <Card
          className="border-green-200 cursor-pointer hover:shadow-md transition-shadow"
          onClick={() => window.open('https://www.instagram.com/ayto_gobernador/', '_blank')}
        >
          <CardContent className="p-4 flex items-center gap-3">
            <Instagram className="w-5 h-5 text-pink-500" />
            <span>Instagram</span>
          </CardContent>
        </Card>

        <Card
          className="border-green-200 cursor-pointer hover:shadow-md transition-shadow"
          onClick={() => window.open('https://www.facebook.com/ayuntamientodegobernador', '_blank')}
        >
          <CardContent className="p-4 flex items-center gap-3">
            <Facebook className="w-5 h-5 text-blue-600" />
            <span>Facebook</span>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}


  if (activeSection === 'complete-profile') {
    return (
      <div className="space-y-6 pb-20">
        <Button
          variant="ghost"
          onClick={() => setActiveSection('menu')}
          className="mb-4"
        >
          ← Volver
        </Button>

        <div className="bg-gradient-to-r from-emerald-600 to-teal-600 text-white p-6 rounded-xl">
          <h2>Completa tu Perfil</h2>
          <p className="text-emerald-50 mt-2">Añade información adicional</p>
        </div>

        <Card className="border-green-200">
          <CardContent className="pt-6 space-y-4">
            <div className="space-y-2">
              <Label>Fecha de Nacimiento</Label>
              <Input
                type="date"
                value={birthDate}
                onChange={(e) => setBirthDate(e.target.value)}
                className="border-green-200"
              />
            </div>

            <div className="space-y-2">
              <Label>Género</Label>
              <Select value={gender} onValueChange={setGender}>
                <SelectTrigger className="border-green-200">
                  <SelectValue placeholder="Selecciona tu género" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="hombre">Hombre</SelectItem>
                  <SelectItem value="mujer">Mujer</SelectItem>
                  <SelectItem value="otro">Otro</SelectItem>
                  <SelectItem value="prefiero-no-decir">Prefiero no decirlo</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label>Nacionalidad</Label>
              <Input
                value={nationality}
                onChange={(e) => setNationality(e.target.value)}
                placeholder="Ej: Española"
                className="border-green-200"
              />
            </div>

            <div className="space-y-2">
              <Label>Ciudad de Residencia</Label>
              <Input
                value={city}
                onChange={(e) => setCity(e.target.value)}
                placeholder="Ej: Granada"
                className="border-green-200"
              />
            </div>

            <Button
              onClick={handleCompleteProfile}
              disabled={loading}
              className="w-full bg-primary hover:bg-primary/90"
            >
              {loading ? 'Guardando...' : 'Guardar Información'}
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (activeSection === 'privacy') {
    return (
      <div className="space-y-6 pb-20">
        <Button
          variant="ghost"
          onClick={() => setActiveSection('menu')}
          className="mb-4"
        >
          ← Volver
        </Button>

        <div className="bg-gradient-to-r from-emerald-600 to-teal-600 text-white p-6 rounded-xl">
          <h2>Privacidad y Opciones</h2>
          <p className="text-emerald-50 mt-2">Gestiona la seguridad de tu cuenta</p>
        </div>

        <Card className="border-green-200">
          <CardHeader>
            <CardTitle>Privacidad de la Cuenta</CardTitle>
            <CardDescription>
              Si tu cuenta es privada, nadie podrá ver tus datos
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h4>Cuenta Privada</h4>
                <p className="text-muted-foreground">Ocultar mis datos</p>
              </div>
              <Switch
                checked={isPrivate}
                onCheckedChange={setIsPrivate}
              />
            </div>

            <Button
              onClick={handleSavePrivacy}
              disabled={loading}
              className="w-full bg-primary hover:bg-primary/90"
            >
              Guardar Configuración
            </Button>
          </CardContent>
        </Card>

        <Card className="border-green-200">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Key className="w-5 h-5 text-primary" />
              Cambiar Contraseña
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label>Nueva Contraseña</Label>
              <Input
                type="password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                placeholder="••••••••"
                className="border-green-200"
              />
            </div>

            <div className="space-y-2">
              <Label>Confirmar Contraseña</Label>
              <Input
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="••••••••"
                className="border-green-200"
              />
            </div>

            <Button
              onClick={handleChangePassword}
              disabled={loading || !newPassword || !confirmPassword}
              className="w-full bg-primary hover:bg-primary/90"
            >
              Cambiar Contraseña
            </Button>
          </CardContent>
        </Card>

        <Card className="border-red-200 bg-red-50/50">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-red-600">
              <Trash2 className="w-5 h-5" />
              Eliminar Cuenta
            </CardTitle>
            <CardDescription>
              Esta acción no se puede deshacer
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button
              onClick={handleDeleteAccount}
              variant="destructive"
              className="w-full"
            >
              Eliminar mi Cuenta
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (activeSection === 'language') {
  return (
    <div className="space-y-6 pb-20">
      <Button
        variant="ghost"
        onClick={() => setActiveSection('menu')}
        className="mb-4"
      >
        ← {t('back')}
      </Button>

      <div className="bg-gradient-to-r from-emerald-600 to-teal-600 text-white p-6 rounded-xl">
        <h2>{t('select_language')}</h2>
        <p className="text-emerald-50 mt-2">{t('change_app_language')}</p>
      </div>

      <Card className="border-green-200">
        <CardContent className="pt-6 space-y-4">
          <div className="space-y-2">
            <Label>{t('language')}</Label>
            <Select value={selectedLanguage} onValueChange={setSelectedLanguage}>
              
              <SelectTrigger className="border-green-200">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="es">Español</SelectItem>
                <SelectItem value="en">English</SelectItem>
                <SelectItem value="fr">Français</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <Button
            onClick={handleSaveLanguage} // <-- usa la función única
            className="w-full bg-primary hover:bg-primary/90"
          >
            {t('save_language')}
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}



  return null;
}
