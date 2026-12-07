import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { services as localServices } from '../data/services';
import { professionals as localProfessionals } from '../data/professionals';
import { api } from '../services/api';

const CatalogContext = createContext({ services: localServices, professionals: localProfessionals });

// Os dados locais (src/data) funcionam sozinhos. Se o backend estiver no ar,
// ele pode atualizar nomes, descrições, preços e durações; imagens e ícones
// continuam vindo do frontend.
export function CatalogProvider({ children }) {
  const [remote, setRemote] = useState({ services: null, professionals: null });

  useEffect(() => {
    let alive = true;
    Promise.allSettled([api.getServices(), api.getProfessionals()]).then(([s, p]) => {
      if (!alive) return;
      setRemote({
        services: s.status === 'fulfilled' && Array.isArray(s.value) && s.value.length ? s.value : null,
        professionals: p.status === 'fulfilled' && Array.isArray(p.value) ? p.value : null,
      });
    });
    return () => {
      alive = false;
    };
  }, []);

  const value = useMemo(() => {
    const services = remote.services
      ? remote.services.map((item) => {
          const local = localServices.find((l) => l.id === item.id) || {};
          return { ...local, ...item, image: local.image, icon: local.icon };
        })
      : localServices;
    const professionals = remote.professionals ?? localProfessionals;
    return { services, professionals };
  }, [remote]);

  return <CatalogContext.Provider value={value}>{children}</CatalogContext.Provider>;
}

export function useCatalog() {
  return useContext(CatalogContext);
}
