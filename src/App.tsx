import React, { useState, useEffect } from "react";
import SimplePortfolio from "./components/SimplePortfolio_fixed";
import StartupLoader from "./components/ui/startup-loader";
import "./App.css";

function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [showContent, setShowContent] = useState(false);

  const handleLoadingComplete = () => {
    setIsLoading(false);
    // Small delay to ensure smooth transition
    setTimeout(() => setShowContent(true), 100);
  };

  // Minimum loading time to show the loader properly
  useEffect(() => {
    const minLoadTime = setTimeout(() => {
      if (isLoading) {
        // Force complete loading after maximum 4 seconds
        handleLoadingComplete();
      }
    }, 4000);

    return () => clearTimeout(minLoadTime);
  }, [isLoading]);

  return (
    <div className="App min-h-screen bg-black">
      {isLoading && <StartupLoader onLoadingComplete={handleLoadingComplete} />}
      {showContent && <SimplePortfolio />}
    </div>
  );
}

export default App;
