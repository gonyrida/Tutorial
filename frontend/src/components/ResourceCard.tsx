import { BookOpen, FileText, Video, Globe, ExternalLink, Bookmark, BookmarkCheck } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import { useIsMobile } from "@/hooks/use-mobile";
import { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";

export type ResourceType = "book" | "pdf" | "video" | "docs";

interface ResourceCardProps {
  id?: string;
  title: string;
  description: string;
  type: ResourceType;
  category: string;
  link: string;
  tags?: string[];
  language?: string;
  level?: string;
}

const typeIcons: Record<ResourceType, React.ReactNode> = {
  book: <BookOpen className="w-5 h-5" />,
  pdf: <FileText className="w-5 h-5" />,
  video: <Video className="w-5 h-5" />,
  docs: <Globe className="w-5 h-5" />,
};

const typeColors: Record<ResourceType, string> = {
  book: "bg-primary/10 text-primary border-primary/20",
  pdf: "bg-destructive/10 text-destructive border-destructive/20",
  video: "bg-accent/10 text-accent border-accent/20",
  docs: "bg-secondary text-secondary-foreground border-secondary",
};

const languageColors: Record<string, string> = {
  javascript: "bg-yellow-100 text-yellow-800 border-yellow-200",
  typescript: "bg-blue-100 text-blue-800 border-blue-200",
  python: "bg-green-100 text-green-800 border-green-200",
  java: "bg-orange-100 text-orange-800 border-orange-200",
  react: "bg-cyan-100 text-cyan-800 border-cyan-200",
  vue: "bg-emerald-100 text-emerald-800 border-emerald-200",
  angular: "bg-red-100 text-red-800 border-red-200",
  node: "bg-lime-100 text-lime-800 border-lime-200",
  express: "bg-gray-100 text-gray-800 border-gray-200",
  django: "bg-green-100 text-green-800 border-green-200",
  flask: "bg-gray-100 text-gray-800 border-gray-200",
  spring: "bg-green-100 text-green-800 border-green-200",
  laravel: "bg-red-100 text-red-800 border-red-200",
  rails: "bg-red-100 text-red-800 border-red-200",
  go: "bg-blue-100 text-blue-800 border-blue-200",
  rust: "bg-orange-100 text-orange-800 border-orange-200",
  php: "bg-purple-100 text-purple-800 border-purple-200",
  ruby: "bg-red-100 text-red-800 border-red-200",
  swift: "bg-orange-100 text-orange-800 border-orange-200",
  kotlin: "bg-purple-100 text-purple-800 border-purple-200",
  cpp: "bg-blue-100 text-blue-800 border-blue-200",
  csharp: "bg-purple-100 text-purple-800 border-purple-200"
};

export const ResourceCard = ({ id, title, description, type, category, link, tags = [], language, level }: ResourceCardProps) => {
  const { user } = useAuth();
  const { toast } = useToast();
  const isMobile = useIsMobile();
  const [isBookmarked, setIsBookmarked] = useState(false);

  useEffect(() => {
    if (user && id) {
      checkBookmarkStatus();
    }
  }, [user, id]);

  const checkBookmarkStatus = async () => {
    if (!user || !id) return;

    try {
      const { data } = await supabase
        .from("bookmarks")
        .select("id")
        .eq("user_id", user.id)
        .eq("resource_id", id)
        .single();

      setIsBookmarked(!!data);
    } catch (error) {
      // Bookmark doesn't exist, which is fine
      setIsBookmarked(false);
    }
  };

  const handleBookmark = async () => {
    if (!user) {
      toast({
        title: "Authentication required",
        description: "Please log in to bookmark resources.",
        variant: "destructive",
      });
      return;
    }

    if (!id) {
      toast({
        title: "Cannot bookmark",
        description: "This resource cannot be bookmarked.",
        variant: "destructive",
      });
      return;
    }

    try {
      if (isBookmarked) {
        // Remove bookmark
        await supabase
          .from("bookmarks")
          .delete()
          .eq("user_id", user.id)
          .eq("resource_id", id);
        
        setIsBookmarked(false);
        toast({
          title: "Bookmark removed",
          description: "Resource removed from your bookmarks.",
        });
      } else {
        // Add bookmark
        await supabase
          .from("bookmarks")
          .insert({
            user_id: user.id,
            resource_id: id,
            title,
            description,
            type,
            category,
            link
          });
        
        setIsBookmarked(true);
        toast({
          title: "Bookmarked!",
          description: "Resource added to your bookmarks.",
        });
      }
    } catch (error) {
      console.error("Bookmark error:", error);
      toast({
        title: "Error",
        description: "Failed to update bookmark. Please try again.",
        variant: "destructive",
      });
    }
  };

  const handleResourceClick = async () => {
    if (!user || !id) return;

    try {
      // Add to history
      await supabase
        .from("user_history")
        .upsert({
          user_id: user.id,
          resource_id: id,
          title,
          description,
          type,
          category,
          link,
          viewed_at: new Date().toISOString()
        }, {
          onConflict: 'user_id,resource_id'
        });
    } catch (error) {
      console.error("History tracking error:", error);
      // Don't show error to user as this is background functionality
    }
  };

  return (
    <Card className={`group relative overflow-hidden transition-smooth gradient-card ${
      !isMobile ? 'hover:border-primary/50' : ''
    }`}>
      <div className={`absolute inset-0 gradient-hero opacity-0 transition-smooth ${
        !isMobile ? 'group-hover:opacity-5' : ''
      }`} />
      
      <CardHeader className="relative">
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1 space-y-2">
            <div className="flex items-center gap-2 flex-wrap">
              <Badge variant="outline" className={typeColors[type]}>
                {typeIcons[type]}
                <span className="ml-1 capitalize">{type}</span>
              </Badge>
              <Badge variant="secondary">{category}</Badge>
            {/* Language and Level badges (hide when set to All) */}
            {language && language.toLowerCase() !== "all languages" && (
              <Badge variant="outline" className="bg-gray-100 text-gray-800 border-gray-200">
                {language}
              </Badge>
            )}
            {level && level.toLowerCase() !== "all levels" && (
              <Badge variant="outline" className="bg-gray-100 text-gray-800 border-gray-200">
                {level}
              </Badge>
            )}
              {tags.slice(0, 3).map((tag, index) => {
                const normalizedTag = tag.toLowerCase().replace(/[^a-z]/g, '');
                const colorClass = languageColors[normalizedTag] || "bg-gray-100 text-gray-800 border-gray-200";
                return (
                  <Badge key={index} variant="outline" className={colorClass}>
                    {tag}
                  </Badge>
                );
              })}
              {tags.length > 3 && (
                <Badge variant="outline" className="bg-gray-100 text-gray-800 border-gray-200">
                  +{tags.length - 3} more
                </Badge>
              )}
            </div>
            <CardTitle className={`text-xl transition-smooth ${
              !isMobile ? 'group-hover:text-primary' : ''
            }`}>
              {title}
            </CardTitle>
          </div>
          {user && id && (
            <Button
              variant="ghost"
              size="sm"
              onClick={handleBookmark}
              className={`transition-opacity ${
                isMobile 
                  ? 'opacity-100' 
                  : 'opacity-0 group-hover:opacity-100'
              }`}
            >
              {isBookmarked ? (
                <BookmarkCheck className="w-4 h-4 text-primary" />
              ) : (
                <Bookmark className="w-4 h-4" />
              )}
            </Button>
          )}
        </div>
        <CardDescription className="text-base clamp-2">{description}</CardDescription>
      </CardHeader>
      
      <CardContent className="relative">
        <a
          href={link}
          target="_blank"
          rel="noopener noreferrer"
          onClick={handleResourceClick}
          className={`inline-flex items-center gap-2 text-sm font-medium text-primary transition-smooth ${
            !isMobile ? 'hover:text-accent' : ''
          }`}
        >
          View Resource
          <ExternalLink className="w-4 h-4" />
        </a>
      </CardContent>
    </Card>
  );
};
