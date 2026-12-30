import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from 'react';

interface RouterContextValue {
  path: string;
  navigate: (to: string) => void;
}

const RouterContext = createContext<RouterContextValue>({
  path: '/',
  navigate: () => {},
});

function jumpToSection(id: string) {
  if (!id || id === 'home') {
    window.scrollTo({ top: 0, behavior: 'auto' });
    return;
  }
  const el = document.getElementById(id);
  if (el) {
    el.scrollIntoView({ behavior: 'auto', block: 'start' });
  }
}

export function RouterProvider({ children }: { children: ReactNode }) {
  const [path, setPath] = useState<string>(() => window.location.pathname || '/');

  useEffect(() => {
    const handlePopState = () => {
      setPath(window.location.pathname || '/');
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigate = useCallback(
    (to: string) => {
      // Handle single-page section links (#home, #projects, #experience, #about, #contact)
      if (to.startsWith('#')) {
        const targetId = to.slice(1);
        if (path !== '/') {
          try {
            window.history.pushState({}, '', '/');
          } catch {
            window.location.hash = '';
          }
          setPath('/');
          window.setTimeout(() => jumpToSection(targetId), 40);
        } else {
          jumpToSection(targetId);
        }
        return;
      }

      const normalized = to.startsWith('/') ? to : `/${to}`;
      if (normalized === path) {
        window.scrollTo({ top: 0, behavior: 'auto' });
        return;
      }
      try {
        window.history.pushState({}, '', normalized);
      } catch {
        window.location.hash = normalized;
      }
      setPath(normalized);
      window.scrollTo({ top: 0, behavior: 'auto' });
    },
    [path]
  );

  return (
    <RouterContext.Provider value={{ path, navigate }}>
      {children}
    </RouterContext.Provider>
  );
}

export const useRouter = () => {
  return useContext(RouterContext);
};
