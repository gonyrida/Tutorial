import { Search } from "lucide-react"; import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

interface HeroProps {
  searchQuery: string;
  onSearchChange: (value: string) => void;
  onSearchSubmit?: () => void;
}

export const Hero = ({ searchQuery, onSearchChange, onSearchSubmit }: HeroProps) => {
  return (
    <section className="relative min-h-[60vh] flex items-center justify-center px-4 py-20 overflow-hidden">
      {/* Gradient Background */}
      <div className="absolute inset-0 gradient-hero opacity-10" />
      
      {/* Animated Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,hsl(var(--border))_1px,transparent_1px),linear-gradient(to_bottom,hsl(var(--border))_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_110%)]" />
      
      <div className="relative z-10 max-w-4xl mx-auto text-center space-y-8">
        <div className="space-y-4">
          <h1 className="text-5xl md:text-7xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary via-accent to-primary bg-[length:200%_auto] animate-[shimmer_3s_linear_infinite]">
            Developer Resources Hub
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto">
            Discover tutorials, documentation, and learning resources powered by AI
          </p>
        </div>
        
        {/* Search Bar */}
        <div className="relative max-w-2xl mx-auto">
          <div className="relative group">
            <div className="absolute -inset-1 gradient-hero opacity-30 group-hover:opacity-50 blur-lg transition-smooth rounded-xl" />
            <div className="relative flex items-center gap-2 p-2 bg-card border border-border rounded-xl">
              <Search className="w-5 h-5 text-muted-foreground ml-2" />
              <Input
                type="text"
                placeholder="Search for tutorials, docs, videos..."
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    onSearchSubmit?.();
                  }
                }}
                className="flex-1 border-0 bg-transparent focus-visible:ring-0 focus-visible:ring-offset-0 text-lg"
              />
              <Button
                variant="default"
                size="lg"
                className="gradient-hero"
                onClick={() => onSearchSubmit?.()}
              >
                Search
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
