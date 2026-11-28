
import { useState, useEffect } from "react";
import ScrollIndicator from "./components/ScrollIndicator";
import PageContent from "./components/PageContent";

function App() {
  const [scrollProgress, setScrollProgress] = useState(0);

  const indicatorHeight = 200;
  const availableHeight = window.innerHeight - indicatorHeight;

  const handleScroll = () => {
    const scrollTop = window.scrollY;

    const scrollHeight =
      document.documentElement.scrollHeight - window.innerHeight;

    const progress =
      scrollHeight > 0 ? (scrollTop / scrollHeight) * 100 : 0;

    setScrollProgress(Math.min(100, Math.max(0, progress)));
  };

  useEffect(() => {
    window.addEventListener("scroll", handleScroll);
    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <div className="bg-pink-200 min-h-screen">
      <ScrollIndicator
        scrollProgress={scrollProgress}
        availableHeight={availableHeight}
      />

      <PageContent />
    </div>
  );
}

export default App;
