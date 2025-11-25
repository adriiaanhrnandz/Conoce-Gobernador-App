import { useState, useEffect } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { MapPin } from 'lucide-react';
import { toast } from 'sonner';
import { PrivacyPolicyDialog } from './PrivacyPolicyDialog';
import logo from '../assets/logo.jpg';


interface LoginScreenProps {
  onGuestMode: () => void;
}

export function LoginScreen({ onGuestMode }: LoginScreenProps) {
  const [showPrivacyDialog, setShowPrivacyDialog] = useState(false);
  const [privacyAccepted, setPrivacyAccepted] = useState(false);

  useEffect(() => {
    const accepted = localStorage.getItem('privacy_accepted');
    if (!accepted) {
      setShowPrivacyDialog(true);
    } else {
      setPrivacyAccepted(true);
    }
  }, []);

  const handlePrivacyAccept = () => {
    localStorage.setItem('privacy_accepted', 'true');
    setPrivacyAccepted(true);
    setShowPrivacyDialog(false);
    toast.success('Política de privacidad aceptada');
  };

  const handlePrivacyReject = () => {
    toast.error('Debes aceptar la política de privacidad para usar la aplicación');
  };

  return (
    <>
      <PrivacyPolicyDialog
        isOpen={showPrivacyDialog}
        onAccept={handlePrivacyAccept}
        onReject={handlePrivacyReject}
        showActions={true}
      />

      <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-green-50 to-teal-50 flex items-center justify-center p-4">
        <Card className="w-full max-w-md shadow-xl border-green-200">
          <CardHeader className="text-center space-y-2">
            <div className="flex justify-center mb-4">
             <img 
                  src={logo} 
                  alt="Logo" 
                  className="w-28 h-28 object-cover rounded-full border border-green-300 shadow-lg"
                  />
            </div>

            <CardTitle className="text-primary">Conoce Gobernador</CardTitle>
            <CardDescription>
              Descubre los encantos de nuestro pueblo
            </CardDescription>
          </CardHeader>

          <CardContent className="space-y-4">
            <Button
              variant="ghost"
              onClick={onGuestMode}
              disabled={!privacyAccepted}
              className="w-full text-primary hover:bg-green-50"
            >
              Entrar
            </Button>

            <button
              onClick={() => setShowPrivacyDialog(true)}
              className="text-muted-foreground hover:text-primary transition-colors block w-full"
            >
              Ver política de privacidad
            </button>
          </CardContent>
        </Card>
      </div>
    </>
  );
}
