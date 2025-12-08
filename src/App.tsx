import { useState, useEffect } from 'react';
import { App as CapApp } from '@capacitor/app';

import { LoginScreen } from './components/LoginScreen';
import { PlacesTab } from './components/PlacesTab';
import { EventsTab } from './components/EventsTab';
import { MapTab } from './components/MapTab';
import { NewsTab } from './components/NewsTab';
     {/*  import { AboutTab } from './components/AboutTab';  */}
import { ProfileTab } from './components/ProfileTab';
import { Search, Calendar, Newspaper, Users, UserCircle, Bone, Settings, MapPinned } from 'lucide-react';
import { Toaster } from './components/ui/sonner';
import './i18n';
import LogoIMG from './assets/logo.jpg';
import DiputacionIMG from './assets/diputacion.jpg';
import LogoGranadaIMG from './assets/LOGOGRANADA.jpg';
import { PluginListenerHandle } from '@capacitor/core';


type Tab = 'places' | 'events' | 'map' | 'news' | 'about' | 'profile';

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [activeTab, setActiveTab] = useState<Tab>('places');
  const [favorites, setFavorites] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const stored = localStorage.getItem("favorites");
    if (stored) setFavorites(JSON.parse(stored));
    setLoading(false);
  }, []);


  useEffect(() => {
  let listener: PluginListenerHandle | null = null;

  CapApp.addListener("backButton", () => {
    if (activeTab !== "places") {
      setActiveTab("places");
    } else {
      CapApp.exitApp();
    }
  }).then(l => {
    listener = l;
  });

  return () => {
    if (listener) listener.remove();
  };
}, [activeTab]);


  const handleGuestMode = () => {
    setIsLoggedIn(true);
  };

  const handleToggleFavorite = (placeId: string) => {
    let updated;
    if (favorites.includes(placeId)) {
      updated = favorites.filter(id => id !== placeId);
    } else {
      updated = [...favorites, placeId];
    }
    setFavorites(updated);
    localStorage.setItem("favorites", JSON.stringify(updated));
  };

  if (loading) return <div>Cargando...</div>;

  if (!isLoggedIn) {
    return (
      <>
        <LoginScreen onGuestMode={handleGuestMode} />
        <Toaster />
      </>
    );
  }

  const tabs = [
    { id: 'places' as Tab, label: 'Lugares', icon: Search },
    { id: 'events' as Tab, label: 'Delgadillo', icon: MapPinned },
    { id: 'map' as Tab, label: 'GeoParque', icon: Bone },
    { id: 'news' as Tab, label: 'Noticias', icon: Newspaper },
    { id: 'profile' as Tab, label: 'General', icon: Settings },
  ];







  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-green-50 to-teal-50">
      
      <header className="bg-white border-b border-green-200 sticky top-0 z-10 shadow-sm">
  <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-center gap-3">
    
    
    <img 
      src={DiputacionIMG} 
      alt="Logo Diputacion"
      style={{ height: "80px", width: "auto" }}
    />

    <img 
          src={LogoIMG} 
          alt="Logo Gobernador"
          style={{ height: "90px", width: "auto" }}
    />
    <br></br>

    <img 
      src={LogoGranadaIMG} 
      alt="Logo Granada"
      style={{ height: "70px", width: "auto" }}
    />

  </div>
</header>

      <main className="max-w-7xl mx-auto px-4 py-6 pb-24">
        {activeTab === 'places' && (
          <PlacesTab favorites={favorites} onToggleFavorite={handleToggleFavorite} />
        )}
        {activeTab === 'events' && <EventsTab />}
        {activeTab === 'map' && <MapTab />}
        {activeTab === 'news' && <NewsTab />}
      {/*  {activeTab === 'about' && <AboutTab />}   */}
        {activeTab === 'profile' && (
          <ProfileTab
            user={null}
            accessToken={''}
            isGuest={true}
            favorites={favorites}
            onLogout={() => {}}
          />
        )}
      </main>

      <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-green-200 shadow-lg z-20 bottom-nav">
  <div className="flex justify-around px-2 py-2">
    {tabs.map(tab => {
      const Icon = tab.icon;
      const isActive = activeTab === tab.id;

      return (
        <button
          key={tab.id}
          onClick={() => setActiveTab(tab.id)}
          className={`flex flex-col items-center flex-1 py-2 ${isActive ? 'text-primary' : 'text-muted-foreground'}`}
        >
          <Icon className="w-6 h-6 mb-1" />
          <span className="text-xs">{tab.label}</span>
        </button>
      );
    })}
  </div>
</nav>

      <Toaster />
    </div>
  );
}
