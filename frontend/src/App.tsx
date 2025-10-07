import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "@/hooks/useAuth";
import { ThemeProvider } from "@/hooks/useTheme";
import { useEffect, useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/useAuth";
import { Navbar } from "@/components/Navbar";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import { LoginPage } from "./pages/Login";
import { RegisterPage } from "./pages/Register";
import { FAQPage } from "./pages/FAQ";
import { ContactPage } from "./pages/Contact";
import { UploadResourcePage } from "./pages/UploadResource";
import { SettingsPage } from "./pages/Settings";
import Resources from "./pages/Resources";

const queryClient = new QueryClient();

const AppShell = () => {
  const [showLoginPrompt, setShowLoginPrompt] = useState(false);
  const { user } = useAuth();

  useEffect(() => {
    const alreadyShown = sessionStorage.getItem("loginPromptShown");
    if (!user && !alreadyShown) {
      setShowLoginPrompt(true);
      sessionStorage.setItem("loginPromptShown", "1");
    }
  }, [user]);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className={showLoginPrompt ? "blur-sm" : ""}>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/resources" element={<Resources />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/faq" element={<FAQPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/upload" element={<UploadResourcePage />} />
          <Route path="/settings" element={<SettingsPage />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>

      {/* Login Prompt Dialog */}
      <Dialog open={showLoginPrompt} onOpenChange={setShowLoginPrompt}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Welcome to Rida's Assistance</DialogTitle>
            <DialogDescription>
              Log in or create an account to bookmark resources and sync your history.
            </DialogDescription>
          </DialogHeader>
          <div className="flex justify-end gap-2 pt-4">
            <Button variant="outline" onClick={() => setShowLoginPrompt(false)}>Continue as guest</Button>
            <Button asChild>
              <a href="/login">Log in</a>
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};

const App = () => (
  <QueryClientProvider client={queryClient}>
    <ThemeProvider defaultTheme="system" storageKey="tutorial-assistance-theme">
      <AuthProvider>
        <TooltipProvider>
          <Toaster />
          <Sonner />
          <BrowserRouter>
            <AppShell />
          </BrowserRouter>
        </TooltipProvider>
      </AuthProvider>
    </ThemeProvider>
  </QueryClientProvider>
);

export default App;
