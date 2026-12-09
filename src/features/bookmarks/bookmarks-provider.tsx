import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";

type BookmarksContextValue = {
  isSaved: (slug: string) => boolean;
  toggleSaved: (slug: string) => void;
  savedSlugs: string[];
};

const BookmarksContext = createContext<BookmarksContextValue | null>(null);

export function BookmarksProvider({ children }: { children: ReactNode }) {
  const [savedSlugs, setSavedSlugs] = useState<string[]>([]);

  const isSaved = useCallback(
    (slug: string) => savedSlugs.includes(slug),
    [savedSlugs],
  );
  const toggleSaved = useCallback((slug: string) => {
    setSavedSlugs((current) =>
      current.includes(slug)
        ? current.filter((savedSlug) => savedSlug !== slug)
        : [...current, slug],
    );
  }, []);

  const value = useMemo(
    () => ({ isSaved, toggleSaved, savedSlugs }),
    [isSaved, toggleSaved, savedSlugs],
  );

  return (
    <BookmarksContext.Provider value={value}>
      {children}
    </BookmarksContext.Provider>
  );
}

export function useBookmarks() {
  const context = useContext(BookmarksContext);
  if (!context) {
    throw new Error("useBookmarks must be used within a BookmarksProvider");
  }
  return context;
}
