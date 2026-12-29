import { useEffect, useState } from "react";
import MainLayout from "./components/layout/MainLayout";
import PageLoader from "./components/ui/PageLoader";
import Home from "./pages/home/Home";
import { PAGE_ASSET_URLS } from "./pages/home/data/pageAssets";
import { loadPageAssets } from "./pages/home/loadPageAssets";

export default function App() {
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    let cancelled = false;

    void loadPageAssets(PAGE_ASSET_URLS).then(() => {
      if (!cancelled) {
        setIsReady(true);
      }
    });

    return () => {
      cancelled = true;
    };
  }, []);

  if (!isReady) {
    return <PageLoader />;
  }

  return (
    <MainLayout>
      <Home />
    </MainLayout>
  );
}
