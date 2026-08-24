/**
 * Portfolio routing and theme setup: a clear four-page experience with a persistent,
 * user-controlled light and dark presentation.
 */
import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { useEffect } from "react";
import { Route, Switch, useLocation } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import About from "./pages/About";
import BagSenseDetail from "./pages/BagSenseDetail";
import Contact from "./pages/Contact";
import DriveXDetail from "./pages/DriveXDetail";
import EbookDetail from "./pages/EbookDetail";
import Home from "./pages/Home";
import MediCleanDetail from "./pages/MediCleanDetail";
import NexEventDetail from "./pages/NexEventDetail";
import NotFound from "./pages/NotFound";
import Projects from "./pages/Projects";

function ScrollToTop() {
  const [location] = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
  }, [location]);
  return null;
}

function Router() {
  return <><ScrollToTop /><Switch><Route path="/" component={Home} /><Route path="/about" component={About} /><Route path="/projects/bagsense-ai" component={BagSenseDetail} /><Route path="/projects/ebook-app" component={EbookDetail} /><Route path="/projects/mediclean-hospital-data-cleaning" component={MediCleanDetail} /><Route path="/projects/drivex-premium-rental" component={DriveXDetail} /><Route path="/projects/nexevent-ems" component={NexEventDetail} /><Route path="/projects" component={Projects} /><Route path="/contact" component={Contact} /><Route path="/404" component={NotFound} /><Route component={NotFound} /></Switch></>;
}

export default function App() {
  return <ErrorBoundary><ThemeProvider defaultTheme="light" switchable><TooltipProvider><Toaster position="bottom-right" richColors /><Router /></TooltipProvider></ThemeProvider></ErrorBoundary>;
}
