import { CatalogProvider } from './hooks/CatalogContext';
import { useSmoothScroll } from './hooks/useSmoothScroll';
import StructuredData from './components/StructuredData';
import Home from './sections/Home';

export default function App() {
  useSmoothScroll();

  return (
    <CatalogProvider>
      <StructuredData />
      <Home />
    </CatalogProvider>
  );
}
