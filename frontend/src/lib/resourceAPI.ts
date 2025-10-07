import { ResourceType } from "@/components/ResourceCard";

export interface Resource {
  id: string;
  title: string;
  description: string;
  type: ResourceType;
  category: string;
  link: string;
  thumbnail?: string;
  author?: string;
  duration?: string;
  rating?: number;
  tags?: string[];
  language?: string;
  level?: string;
  created_at?: string;
  updated_at?: string;
}

export interface SearchFilters {
  query?: string;
  type?: ResourceType | "all";
  category?: string;
  limit?: number;
  offset?: number;
}

class ResourceAPIService {
  private baseURL = "https://api.example.com"; // This would be your actual API endpoint

  // Search resources from multiple APIs
  async searchResources(filters: SearchFilters): Promise<Resource[]> {
    const { query = "", type = "all", category = "", limit = 15, offset = 0 } = filters;
    
    try {
      // For now, we'll use the existing Supabase data and enhance it with mock API data
      const results: Resource[] = [];
      
      // Add YouTube videos if searching for videos
      if (type === "video" || type === "all") {
        const youtubeResults = await this.searchYouTube(query, category);
        results.push(...youtubeResults);
      }
      
      // Add books if searching for books
      if (type === "book" || type === "all") {
        const bookResults = await this.searchBooks(query, category);
        results.push(...bookResults);
      }
      
      // Add courses if searching for courses
      if (type === "course" || type === "all") {
        const courseResults = await this.searchCourses(query, category);
        results.push(...courseResults);
      }
      
      // Add documentation if searching for docs
      if (type === "docs" || type === "all") {
        const docsResults = await this.searchDocumentation(query, category);
        results.push(...docsResults);
      }
      
      return results.slice(offset, offset + limit);
    } catch (error) {
      console.error("Error searching resources:", error);
      return [];
    }
  }

  // YouTube API integration
  private async searchYouTube(query: string, category: string): Promise<Resource[]> {
    try {
      const apiKey = import.meta.env.VITE_YOUTUBE_API_KEY;
      if (!apiKey) {
        console.warn("YouTube API key not found, using mock data");
        return this.getMockYouTubeResults(query, category);
      }

      const response = await fetch(
        `https://www.googleapis.com/youtube/v3/search?part=snippet&q=${encodeURIComponent(query)}&type=video&maxResults=10&key=${apiKey}`
      );

      if (!response.ok) {
        console.warn("YouTube API error, using mock data");
        return this.getMockYouTubeResults(query, category);
      }

      const data = await response.json();
      
      if (!data.items) {
        return this.getMockYouTubeResults(query, category);
      }

      return data.items.map((item: any) => ({
        id: `yt-${item.id.videoId}`,
        title: item.snippet.title,
        description: item.snippet.description,
        type: "video" as const,
        category: category || "Video Tutorial",
        link: `https://www.youtube.com/watch?v=${item.id.videoId}`,
        thumbnail: item.snippet.thumbnails.high?.url || item.snippet.thumbnails.default?.url,
        author: item.snippet.channelTitle,
        duration: "Unknown",
        rating: 4.5
      }));
    } catch (error) {
      console.error("YouTube API error:", error);
      return this.getMockYouTubeResults(query, category);
    }
  }

  private getMockYouTubeResults(query: string, category: string): Resource[] {
    const mockVideos: Resource[] = [
      {
        id: `yt-${Date.now()}-1`,
        title: `React Tutorial: ${query || "Complete Guide"}`,
        description: "Learn React from scratch with this comprehensive tutorial covering hooks, components, and best practices.",
        type: "video",
        category: category || "React",
        link: "https://youtube.com/watch?v=example1",
        thumbnail: "https://img.youtube.com/vi/example1/maxresdefault.jpg",
        duration: "2:30:45",
        rating: 4.8
      },
      {
        id: `yt-${Date.now()}-2`,
        title: `JavaScript Fundamentals: ${query || "ES6+ Features"}`,
        description: "Master modern JavaScript with ES6+ features, async/await, and advanced patterns.",
        type: "video",
        category: category || "JavaScript",
        link: "https://youtube.com/watch?v=example2",
        thumbnail: "https://img.youtube.com/vi/example2/maxresdefault.jpg",
        duration: "1:45:20",
        rating: 4.7
      }
    ];
    
    return mockVideos.filter(video => 
      !query || video.title.toLowerCase().includes(query.toLowerCase()) ||
      video.description.toLowerCase().includes(query.toLowerCase())
    );
  }

  // Books API integration (Google Books + Open Library Covers)
  private async searchBooks(query: string, category: string): Promise<Resource[]> {
    try {
      const apiKey = import.meta.env.VITE_GOOGLE_BOOKS_API_KEY;
      const url = `https://www.googleapis.com/books/v1/volumes?q=${encodeURIComponent(query || "programming")}${apiKey ? `&key=${apiKey}` : ""}&maxResults=10`;
      const response = await fetch(url);
      if (!response.ok) {
        console.warn("Google Books API error, returning empty results");
        return [];
      }
      const data = await response.json();
      if (!data.items) return [];

      const results: Resource[] = data.items.map((item: any, idx: number) => {
        const info = item.volumeInfo || {};
        const title: string = info.title || "Untitled";
        const description: string = info.description || (info.subtitle || "");
        const authors: string[] = info.authors || [];
        const identifiers: any[] = info.industryIdentifiers || [];
        const imageLinks = info.imageLinks || {};
        const thumbnail: string | undefined = imageLinks.thumbnail || imageLinks.smallThumbnail;
        const infoLink: string = info.infoLink || item.selfLink;
        const languageCode: string | undefined = info.language;
        const pageCount: number | undefined = info.pageCount;

        // Try to get ISBN for Open Library cover
        const isbn13 = identifiers.find((id) => id.type === "ISBN_13")?.identifier;
        const isbn10 = identifiers.find((id) => id.type === "ISBN_10")?.identifier;
        const openLibraryCover = (isbn13 || isbn10)
          ? `https://covers.openlibrary.org/b/ISBN/${isbn13 || isbn10}-L.jpg`
          : undefined;

        const finalThumb = openLibraryCover || thumbnail;

        const resource: Resource = {
          id: `book-${item.id || idx}`,
          title,
          description,
          type: "book",
          category: category || "Book",
          link: infoLink,
          thumbnail: finalThumb,
          author: authors.join(", ") || "Unknown",
          rating: info.averageRating || undefined,
          tags: this.composeTagsFromBook(info),
          language: this.normalizeLanguage(languageCode),
          level: this.estimateLevelFromDescription(description),
        };
        // Ensure tags include All defaults for robust filtering
        if (!resource.tags || resource.tags.length === 0) {
          resource.tags = ["All Languages", "All Levels"];
        }
        return resource;
      });

      return results;
    } catch (error) {
      console.error("Books API error:", error);
      return [];
    }
  }

  // Public method to search books from the app
  async searchBooksAPI(query: string, category: string, limit: number = 10): Promise<Resource[]> {
    const results = await this.searchBooks(query, category);
    return results.slice(0, limit);
  }

  private composeTagsFromBook(info: any): string[] {
    const tags: string[] = [];
    if (Array.isArray(info.categories)) tags.push(...info.categories);
    if (Array.isArray(info.authors)) tags.push(...info.authors);
    // Add language and an estimated level tag to support filtering
    if (info.language) tags.push(this.normalizeLanguage(info.language));
    const level = this.estimateLevelFromDescription(info.description || info.subtitle || "");
    if (level) tags.push(level);
    return tags;
  }

  private normalizeLanguage(lang?: string): string {
    if (!lang) return "All Languages";
    const map: Record<string, string> = {
      en: "English",
      es: "Spanish",
      fr: "French",
      de: "German",
      it: "Italian",
      pt: "Portuguese",
      zh: "Chinese",
      ja: "Japanese",
      ko: "Korean",
    };
    return map[lang] || lang;
  }

  private estimateLevelFromDescription(description: string): string {
    const lower = description.toLowerCase();
    if (/(beginner|getting\s+started|introduct)/.test(lower)) return "Beginner";
    if (/(intermediate|practic|hands-on)/.test(lower)) return "Intermediate";
    if (/(advanced|expert|deep\s+dive)/.test(lower)) return "Advanced";
    return "All Levels";
  }

  // Mock Courses API integration
  private async searchCourses(query: string, category: string): Promise<Resource[]> {
    const mockCourses: Resource[] = [
      {
        id: `course-${Date.now()}-1`,
        title: `Complete ${query || "Web Development"} Bootcamp`,
        description: "Learn full-stack web development with HTML, CSS, JavaScript, React, Node.js, and more.",
        type: "course",
        category: category || "Web Development",
        link: "https://www.udemy.com/course/complete-web-development-bootcamp/",
        duration: "55 hours",
        rating: 4.7
      },
      {
        id: `course-${Date.now()}-2`,
        title: `Python for Data Science`,
        description: "Master Python programming for data analysis, machine learning, and data visualization.",
        type: "course",
        category: category || "Python",
        link: "https://www.coursera.org/specializations/python",
        duration: "40 hours",
        rating: 4.8
      }
    ];
    
    return mockCourses.filter(course => 
      !query || course.title.toLowerCase().includes(query.toLowerCase()) ||
      course.description.toLowerCase().includes(query.toLowerCase())
    );
  }

  // Mock Documentation API integration
  private async searchDocumentation(query: string, category: string): Promise<Resource[]> {
    const mockDocs: Resource[] = [
      {
        id: `docs-${Date.now()}-1`,
        title: `React Official Documentation`,
        description: "Comprehensive guide to React with hooks, components, and best practices.",
        type: "docs",
        category: category || "React",
        link: "https://react.dev",
        rating: 4.9
      },
      {
        id: `docs-${Date.now()}-2`,
        title: `MDN Web Docs`,
        description: "Mozilla's comprehensive web development documentation for HTML, CSS, and JavaScript.",
        type: "docs",
        category: category || "Web Development",
        link: "https://developer.mozilla.org/en-US/",
        rating: 4.8
      }
    ];
    
    return mockDocs.filter(doc => 
      !query || doc.title.toLowerCase().includes(query.toLowerCase()) ||
      doc.description.toLowerCase().includes(query.toLowerCase())
    );
  }

  // Get categories for filtering
  async getCategories(): Promise<string[]> {
    return [
      "React", "JavaScript", "Python", "Node.js", "TypeScript", 
      "CSS", "HTML", "Web Development", "Mobile Development", 
      "Data Science", "Machine Learning", "DevOps", "General"
    ];
  }

  // Get resource types
  getResourceTypes(): ResourceType[] {
    return ["book", "pdf", "video", "docs", "course"];
  }
}

export const resourceAPI = new ResourceAPIService();
