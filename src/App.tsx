import { useState, useEffect, useRef } from 'react';
import { App as CapApp } from '@capacitor/app';
import { PluginListenerHandle } from '@capacitor/core';

import { LoginScreen } from './components/LoginScreen';
import { PlacesTab } from './components/PlacesTab';
import { EventsTab } from './components/EventsTab';
import { MapTab } from './components/MapTab';
import { NewsTab } from './components/NewsTab';
import { ProfileTab } from './components/ProfileTab';

import { Search, Newspaper, Bone, Settings, MapPinned } from 'lucide-react';
import { Toaster } from './components/ui/sonner';

import './i18n';

import LogoIMG from './assets/logo.jpg';
import DiputacionIMG from './assets/diputacion.jpg';
import LogoGranadaIMG from './assets/LOGOGRANADA.jpg';

type Tab = 'places' | 'events' | 'map' | 'news' | 'profile';

type NavigationState = {
  tab: Tab;
  profileSection?: string;
  openPlaceId?: string | null;
  openNewsId?: string | null; // 🔥 NUEVO: Añadimos esto al historial
};

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [activeTab, setActiveTab] = useState<Tab>('places');
  const [favorites, setFavorites] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const [openPlaceId, setOpenPlaceId] = useState<string | null>(null);
  const [openNewsId, setOpenNewsId] = useState<string | null>(null);
  const [openDelgadilloId, setOpenDelgadilloId] = useState<string | null>(null); // 🔥 NUEVO: Estado para noticias

  const [profileSection, setProfileSection] = useState<
    'menu' | 'edit-account' | 'favorites' | 'complete-profile' | 'privacy' | 'language' | 'policy' | 'redes'
  >('menu');

  const [history, setHistory] = useState<NavigationState[]>([]);

  // 1️⃣ REFS
  const activeTabRef = useRef(activeTab);
  const openPlaceIdRef = useRef(openPlaceId);
  const openNewsIdRef = useRef(openNewsId); // 🔥 NUEVO: Ref para noticias
  const profileSectionRef = useRef(profileSection);
  const historyRef = useRef(history);


useEffect(() => {
  window.history.pushState(null, '', window.location.href);
}, []);



  useEffect(() => {
    activeTabRef.current = activeTab;
    openPlaceIdRef.current = openPlaceId;
    openNewsIdRef.current = openNewsId; // 🔥 NUEVO
    profileSectionRef.current = profileSection;
    historyRef.current = history;
  }, [activeTab, openPlaceId, openNewsId, profileSection, history]);

  const pushHistory = (state: NavigationState) => {
    setHistory(prev => [...prev, state]);
  };




  useEffect(() => {
    const stored = localStorage.getItem('favorites');
    if (stored) setFavorites(JSON.parse(stored));
    setLoading(false);
  }, []);

useEffect(() => {
  let backButtonListener: PluginListenerHandle | null = null;

  const initListener = async () => {
    backButtonListener = await CapApp.addListener('backButton', () => {

      if (openPlaceIdRef.current) {
        setOpenPlaceId(null);
        return;
      }

      if (openNewsIdRef.current) {
        setOpenNewsId(null);
        return;
      }

      if (activeTabRef.current === 'profile' &&
          profileSectionRef.current !== 'menu') {
        setProfileSection('menu');
        return;
      }

      if (activeTabRef.current !== 'places') {
        setActiveTab('places');
        return;
      }

      // 👉 AHORA SÍ
      CapApp.exitApp();
    });
  };

  initListener();

  return () => {
    backButtonListener?.remove();
  };
}, []);




  if (loading) return <div>Cargando...</div>;

  if (!isLoggedIn) {
    return (
      <>
        <LoginScreen onGuestMode={() => setIsLoggedIn(true)} />
        <Toaster />
      </>
    );
  }

  const tabs = [
    { id: 'places' as Tab, label: 'Lugares', icon: Search },
    { id: 'map' as Tab, label: 'GeoParque', icon: Bone },
    { id: 'news' as Tab, label: 'Noticias', icon: Newspaper },
    { id: 'events' as Tab, label: 'Delgadillo', icon: MapPinned },
    { id: 'profile' as Tab, label: 'General', icon: Settings },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-green-50 to-teal-50">

      {/* HEADER ... (Igual que antes) ... */}
       <header className="bg-white border-b border-green-200 sticky top-0 z-10 shadow-sm">
        <div className="max-w-7xl mx-auto px-3 py-3 flex items-center justify-center gap-4">
          <img src={DiputacionIMG} style={{ maxHeight: 'clamp(50px,12vw,80px)' }} />
          <img src={LogoIMG} style={{ maxHeight: 'clamp(60px,14vw,90px)' }} />
          <img src={LogoGranadaIMG} style={{ maxHeight: 'clamp(45px,11vw,70px)' }} />
        </div>
      </header>

      {/* MAIN */}
      <main className="max-w-7xl mx-auto px-4 py-6 pb-24">
        {activeTab === 'places' && (
          <PlacesTab
            favorites={favorites}
            openPlaceId={openPlaceId}
            onToggleFavorite={(id) => {
              setFavorites(prev => {
                const updated = prev.includes(id)
                  ? prev.filter(f => f !== id)
                  : [...prev, id];
                localStorage.setItem('favorites', JSON.stringify(updated));
                return updated;
              });
            }}

                onOpenPlace={(id) => {
                  if (id) {
                    pushHistory({ tab: 'places', openPlaceId: null });
                  }
                  setOpenPlaceId(id);
                }}

          />
        )}

{activeTab === 'events' && (
  <EventsTab
    onOpenSection={(id) => {
      pushHistory({ tab: 'events' });
      // no guardes openDelgadilloId
    }}
  />
)}


        {activeTab === 'map' && <MapTab />}
        
        {/* 🔥 NUEVO: Pasamos el control al componente NewsTab */}
       {activeTab === 'news' && (
        <NewsTab 
          favorites={favorites}
         onToggleFavorite={(id) => {
            setFavorites(prev => {
              const updated = prev.includes(id)
                ? prev.filter(f => f !== id)
                : [...prev, id];
              localStorage.setItem('favorites', JSON.stringify(updated));
              return updated;
            });
          }}

          openNewsId={openNewsId}
          onOpenNews={(id) => {
            pushHistory({ tab: 'news', openNewsId: null });
            setOpenNewsId(id);
          }}
          onCloseNews={() => setOpenNewsId(null)}
        />
      )}

        {activeTab === 'profile' && (
          <ProfileTab
            user={null}
            accessToken=""
            isGuest={true}
            favorites={favorites}
            onLogout={() => {}}
            activeSection={profileSection}
            setActiveSection={(section) => {
              if (section !== 'menu') {
                pushHistory({
                  tab: 'profile',
                  profileSection
                });
              }
              setProfileSection(section);
            }}

            onOpenFavorite={(placeId) => {
              pushHistory({ tab: 'profile', profileSection });
              setActiveTab('places');
              setOpenPlaceId(placeId);
            }}

            onOpenNews={(id) => {
              pushHistory({ tab: 'profile', profileSection });
              setActiveTab('news');
              setOpenNewsId(id);
            }}
          />

        )}
      </main>

      {/* NAV */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white border-t shadow-lg">
        <div className="flex justify-around px-2 py-2">
          {tabs.map(tab => (
            <button
              key={tab.id}
              onClick={() => {
                if (activeTab !== tab.id) {
                  setActiveTab(tab.id);

                  // Limpieza visual (ESTO SÍ ESTÁ BIEN)
                  setOpenPlaceId(null);
                  setOpenNewsId(null);
                  setProfileSection('menu');
                }
              }}

              className="flex flex-col items-center flex-1 py-2"
            >
              <tab.icon className="w-6 h-6 mb-1" />
              <span className="text-xs">{tab.label}</span>
            </button>
          ))}
        </div>
      </nav>
      <Toaster />
    </div>
  );
}