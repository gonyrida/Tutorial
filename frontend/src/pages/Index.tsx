import { useState, useEffect } from "react";
import { Hero } from "@/components/Hero";
import { FilterBar } from "@/components/FilterBar";
import { ResourceCard, ResourceType } from "@/components/ResourceCard";
import { ChatbotButton } from "@/components/ChatbotButton";
import { Footer } from "@/components/Footer";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import { resourceAPI, Resource, SearchFilters } from "@/lib/resourceAPI";
import { googleSearchAPI } from "@/lib/googleSearchAPI";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight } from "lucide-react";

const Index = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeFilter, setActiveFilter] = useState<ResourceType | "all">("all");
  const [resources, setResources] = useState<Resource[]>([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [categories, setCategories] = useState<string[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>("");
  const [selectedLanguage, setSelectedLanguage] = useState<string>("All Languages");
  const [selectedLevel, setSelectedLevel] = useState<string>("All Levels");
  const { toast } = useToast();

  const ITEMS_PER_PAGE = 15;

  useEffect(() => {
    fetchResources();
    fetchCategories();
  }, []);

  useEffect(() => {
    searchResources();
  }, [searchQuery, activeFilter, selectedCategory, selectedLanguage, selectedLevel, currentPage]);

  const handleSearchSubmit = () => {
    setCurrentPage(1);
    searchResources();
  };

  const fetchResources = async () => {
    try {
      const { data, error } = await supabase
        .from("resources")
        .select("*")
        .order("created_at", { ascending: false });

      if (error) throw error;
      setResources((data || []) as Resource[]);
    } catch (error: any) {
      console.error("Error fetching resources:", error);
      toast({
        title: "Error",
        description: "Failed to load resources",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const fetchCategories = async () => {
    try {
      const cats = await resourceAPI.getCategories();
      setCategories(cats);
    } catch (error) {
      console.error("Error fetching categories:", error);
    }
  };

  const searchResources = async () => {
    setLoading(true);
    try {
      // First, fetch all resources from Supabase
      const { data: allResources, error } = await supabase
        .from("resources")
        .select("*")
        .order("created_at", { ascending: false });

      if (error) throw error;

      // Apply filters to the fetched resources
      let filteredResources = (allResources || []).filter((resource) => {
        const matchesSearch = !searchQuery || 
          resource.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          resource.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
          resource.category.toLowerCase().includes(searchQuery.toLowerCase());
        
        const matchesFilter = activeFilter === "all" || resource.type === activeFilter;
        const matchesCategory = !selectedCategory || resource.category === selectedCategory;
        const resourceTags: string[] = ((resource as any).tags || ["All Languages", "All Levels"]).map((t: string) => t.toLowerCase());
        const matchesLanguage = selectedLanguage === "All Languages" || resourceTags.some((t: string) => t.includes(selectedLanguage.toLowerCase()));
        const matchesLevel = selectedLevel === "All Levels" || resourceTags.some((t: string) => t.includes(selectedLevel.toLowerCase()));
        
        return matchesSearch && matchesFilter && matchesCategory && matchesLanguage && matchesLevel;
      });

      // Convert to Resource type and add tags if missing
      let typedResources: Resource[] = filteredResources.map(resource => ({
        ...resource,
        type: resource.type as ResourceType,
        tags: (resource as any).tags && (resource as any).tags.length > 0 ? (resource as any).tags : ["All Languages", "All Levels"],
        language: (resource as any).language,
        level: (resource as any).level,
      }));

      // Add Google Search results for PDFs
      if (activeFilter === "pdf" && searchQuery) {
        try {
          const googleResults = await googleSearchAPI.searchPDFs(searchQuery, 5);
          typedResources = [...typedResources, ...googleResults];
        } catch (error) {
          console.error("Google Search API error:", error);
        }
      }

      // Add Google Search results for videos
      if (activeFilter === "video" && searchQuery) {
        try {
          const googleResults = await googleSearchAPI.searchVideos(searchQuery, 5);
          typedResources = [...typedResources, ...googleResults];
        } catch (error) {
          console.error("Google Search API error:", error);
        }
      }

      // Add Google Search results for docs
      if (activeFilter === "docs" && searchQuery) {
        try {
          const googleResults = await googleSearchAPI.searchDocuments(searchQuery, 5);
          typedResources = [...typedResources, ...googleResults];
        } catch (error) {
          console.error("Google Search API error:", error);
        }
      }

      // Add Google Books / Open Library results for books
      if (activeFilter === "book" && searchQuery) {
        try {
          const bookResults = await resourceAPI.searchBooksAPI(searchQuery, selectedCategory || "Book", 10);
          typedResources = [...typedResources, ...bookResults];
        } catch (error) {
          console.error("Books API error:", error);
        }
      }

      // Remove duplicates
      const uniqueResults = typedResources.filter((resource, index, self) => 
        index === self.findIndex(r => r.id === resource.id)
      );

      setResources(uniqueResults);
      setTotalPages(Math.ceil(uniqueResults.length / ITEMS_PER_PAGE));
    } catch (error) {
      console.error("Error searching resources:", error);
      toast({
        title: "Error",
        description: "Failed to search resources",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const paginatedResources = resources.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <Hero
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onSearchSubmit={handleSearchSubmit}
      />

      {/* Filter Bar */}
      <div className="container mx-auto px-4">
        <FilterBar activeFilter={activeFilter} onFilterChange={setActiveFilter} />
        
        
        {/* Category Filter */}
        {/* {categories.length > 0 && (
          <div className="flex flex-wrap gap-2 justify-center py-4">
            <Button
              variant={selectedCategory === "" ? "default" : "outline"}
              size="sm"
              onClick={() => setSelectedCategory("")}
              className={selectedCategory === "" ? "bg-primary text-primary-foreground" : ""}
            >
              All Categories
            </Button>
            {categories.map((category) => (
              <Button
                key={category}
                variant={selectedCategory === category ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedCategory(category)}
                className={selectedCategory === category ? "bg-primary text-primary-foreground" : ""}
              >
                {category}
              </Button>
            ))}
          </div>
        )} */}

        {/* Resources Grid */}
        <div className="py-12">
          {loading ? (
            <div className="text-center py-20">
              <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
              <p className="text-muted-foreground mt-4">Loading resources...</p>
            </div>
          ) : paginatedResources.length === 0 ? (
            <div className="text-center py-20">
              <p className="text-muted-foreground text-lg">
                No resources found. Try adjusting your search or filters.
              </p>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {paginatedResources.map((resource) => (
                  <ResourceCard key={resource.id} id={resource.id} {...resource} />
                ))}
              </div>
              
              {/* Pagination */}
              {totalPages > 1 && (
                <div className="flex flex-col items-center gap-4 mt-12">
                  <div className="flex justify-center items-center gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handlePageChange(currentPage - 1)}
                      disabled={currentPage === 1}
                    >
                      <ChevronLeft className="w-4 h-4" />
                      Previous
                    </Button>
                    
                    <div className="flex gap-1">
                      {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                        <Button
                          key={page}
                          variant={currentPage === page ? "default" : "outline"}
                          size="sm"
                          onClick={() => handlePageChange(page)}
                          className={currentPage === page ? "bg-primary text-primary-foreground" : ""}
                        >
                          {page}
                        </Button>
                      ))}
                    </div>
                    
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handlePageChange(currentPage + 1)}
                      disabled={currentPage === totalPages}
                    >
                      Next
                      <ChevronRight className="w-4 h-4" />
                    </Button>
                  </div>
                  
                  <div className="text-sm text-muted-foreground">
                    Page {currentPage} of {totalPages} • Showing {paginatedResources.length} resources
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </div>

      {/* Chatbot */}
      <ChatbotButton />

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default Index;
