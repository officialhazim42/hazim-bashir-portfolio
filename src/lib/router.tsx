import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type AnchorHTMLAttributes,
  type MouseEvent,
  type ReactNode,
} from 'react';

interface RouterContextValue {
  pathname: string;
  navigate: (to: string) => void;
}

const RouterContext = createContext<RouterContextValue>({
  pathname: '/',
  navigate: () => {},
});

export const BASENAME = import.meta.env.BASE_URL.replace(/\/+$/, '');

function stripBasename(rawPath: string): string {
  let p = rawPath || '/';
  if (BASENAME && (p === BASENAME || p.startsWith(`${BASENAME}/`))) {
    p = p.slice(BASENAME.length) || '/';
  }
  if (!p || p === '/') return '/';
  const cleaned = p.replace(/\/+$/, '');
  return cleaned.startsWith('/') ? cleaned : `/${cleaned}`;
}

export function withBasename(appPath: string): string {
  const norm = appPath === '/' ? '/' : appPath.replace(/\/+$/, '');
  if (!BASENAME) return norm;
  return norm === '/' ? `${BASENAME}/` : `${BASENAME}${norm}`;
}

export function RouterProvider({ children }: { children: ReactNode }) {
  const [pathname, setPathname] = useState<string>(() => {
    if (typeof window === 'undefined') return '/';
    return stripBasename(window.location.pathname);
  });

  const navigate = useCallback((to: string) => {
    const nextAppPath = stripBasename(to);
    const nextFullPath = withBasename(nextAppPath);
    if (nextFullPath !== window.location.pathname) {
      window.history.pushState({}, '', nextFullPath);
    }
    setPathname(nextAppPath);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  useEffect(() => {
    const handlePopState = () => {
      setPathname(stripBasename(window.location.pathname));
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  return (
    <RouterContext.Provider value={{ pathname, navigate }}>
      {children}
    </RouterContext.Provider>
  );
}

export function useRouter() {
  return useContext(RouterContext);
}

interface LinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  to: string;
}

export function Link({ to, onClick, children, ...props }: LinkProps) {
  const { navigate } = useRouter();
  const href = withBasename(to);

  const handleClick = (e: MouseEvent<HTMLAnchorElement>) => {
    if (
      e.defaultPrevented ||
      e.button !== 0 ||
      e.metaKey ||
      e.altKey ||
      e.ctrlKey ||
      e.shiftKey ||
      props.target === '_blank'
    ) {
      onClick?.(e);
      return;
    }
    e.preventDefault();
    onClick?.(e);
    navigate(to);
  };

  return (
    <a href={href} onClick={handleClick} {...props}>
      {children}
    </a>
  );
}
