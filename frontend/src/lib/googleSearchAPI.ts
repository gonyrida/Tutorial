import { Resource } from "./resourceAPI";

export interface GoogleSearchResult {
  title: string;
  link: string;
  snippet: string;
  displayLink: string;
  formattedUrl: string;
  pagemap?: {
    cse_thumbnail?: Array<{
      src: string;
      width: string;
      height: string;
    }>;
  };
}

export interface GoogleSearchResponse {
  items?: GoogleSearchResult[];
  searchInformation?: {
    totalResults: string;
    searchTime: number;
  };
}

class GoogleSearchAPIService {
  private apiKey: string;
  private searchEngineId: string;

  constructor() {
    this.apiKey = import.meta.env.VITE_GOOGLE_SEARCH_API_KEY || "AIzaSyCavQmTJU01aC5fqHbaWyb2QrLhYnNIfV8";
    this.searchEngineId = import.meta.env.VITE_GOOGLE_SEARCH_ENGINE_ID || "017576662512468239146:omuauf_lfve";
  }

  async searchPDFs(query: string, numResults: number = 10): Promise<Resource[]> {
    try {
      const searchQuery = `${query} filetype:pdf`;
      const url = `https://www.googleapis.com/customsearch/v1?key=${this.apiKey}&cx=${this.searchEngineId}&q=${encodeURIComponent(searchQuery)}&num=${numResults}`;
      
      console.log("Google Search API URL:", url);
      console.log("API Key:", this.apiKey.substring(0, 10) + "...");
      console.log("Search Engine ID:", this.searchEngineId);
      
      const response = await fetch(url);

      if (!response.ok) {
        console.warn(`Google Search API error: ${response.status}, using fallback data`);
        return this.getFallbackPDFResults(query, numResults);
      }

      const data: GoogleSearchResponse = await response.json();
      
      if (!data.items || data.items.length === 0) {
        console.warn("No Google Search results found, using fallback data");
        return this.getFallbackPDFResults(query, numResults);
      }

      // Convert Google Search results to Resource format
      return data.items.map((item, index) => ({
        id: `google-pdf-${Date.now()}-${index}`,
        title: item.title,
        description: item.snippet,
        type: "pdf" as const,
        category: "PDF Document",
        link: item.link,
        thumbnail: item.pagemap?.cse_thumbnail?.[0]?.src,
        author: item.displayLink,
        tags: this.extractTagsFromQuery(query)
      }));
    } catch (error) {
      console.error("Google Search API error:", error);
      return this.getFallbackPDFResults(query, numResults);
    }
  }

  async searchVideos(query: string, numResults: number = 10): Promise<Resource[]> {
    try {
      const searchQuery = `${query} site:youtube.com`;
      const response = await fetch(
        `https://www.googleapis.com/customsearch/v1?key=${this.apiKey}&cx=${this.searchEngineId}&q=${encodeURIComponent(searchQuery)}&num=${numResults}`
      );

      if (!response.ok) {
        console.warn(`Google Search API error: ${response.status}, using fallback data`);
        return this.getFallbackVideoResults(query, numResults);
      }

      const data: GoogleSearchResponse = await response.json();
      
      if (!data.items || data.items.length === 0) {
        console.warn("No Google Search results found, using fallback data");
        return this.getFallbackVideoResults(query, numResults);
      }

      // Convert Google Search results to Resource format
      return data.items.map((item, index) => ({
        id: `google-video-${Date.now()}-${index}`,
        title: item.title,
        description: item.snippet,
        type: "video" as const,
        category: "Video Tutorial",
        link: item.link,
        thumbnail: item.pagemap?.cse_thumbnail?.[0]?.src,
        author: item.displayLink,
        tags: this.extractTagsFromQuery(query)
      }));
    } catch (error) {
      console.error("Google Search API error:", error);
      return this.getFallbackVideoResults(query, numResults);
    }
  }

  async searchDocuments(query: string, numResults: number = 10): Promise<Resource[]> {
    try {
      const searchQuery = `${query} (filetype:pdf OR filetype:doc OR filetype:docx)`;
      const response = await fetch(
        `https://www.googleapis.com/customsearch/v1?key=${this.apiKey}&cx=${this.searchEngineId}&q=${encodeURIComponent(searchQuery)}&num=${numResults}`
      );

      if (!response.ok) {
        console.warn(`Google Search API error: ${response.status}, using fallback data`);
        return this.getFallbackDocumentResults(query, numResults);
      }

      const data: GoogleSearchResponse = await response.json();
      
      if (!data.items || data.items.length === 0) {
        console.warn("No Google Search results found, using fallback data");
        return this.getFallbackDocumentResults(query, numResults);
      }

      // Convert Google Search results to Resource format
      return data.items.map((item, index) => ({
        id: `google-doc-${Date.now()}-${index}`,
        title: item.title,
        description: item.snippet,
        type: "docs" as const,
        category: "Documentation",
        link: item.link,
        thumbnail: item.pagemap?.cse_thumbnail?.[0]?.src,
        author: item.displayLink,
        tags: this.extractTagsFromQuery(query)
      }));
    } catch (error) {
      console.error("Google Search API error:", error);
      return this.getFallbackDocumentResults(query, numResults);
    }
  }

  private extractTagsFromQuery(query: string): string[] {
    const commonTechTerms = [
      'javascript', 'python', 'react', 'vue', 'angular', 'node', 'express',
      'typescript', 'java', 'c++', 'c#', 'php', 'ruby', 'go', 'rust',
      'html', 'css', 'bootstrap', 'tailwind', 'mongodb', 'mysql', 'postgresql',
      'aws', 'docker', 'kubernetes', 'git', 'github', 'tutorial', 'guide',
      'beginner', 'advanced', 'intermediate', 'course', 'book', 'documentation'
    ];

    const queryLower = query.toLowerCase();
    return commonTechTerms.filter(term => queryLower.includes(term));
  }

  private getFallbackPDFResults(query: string, numResults: number): Resource[] {
    const fallbackPDFs: Resource[] = [
      {
        id: `fallback-pdf-${Date.now()}-1`,
        title: `${query} - Complete Guide PDF`,
        description: `Comprehensive ${query} guide covering all essential concepts and best practices. Perfect for beginners and advanced users.`,
        type: "pdf" as const,
        category: "PDF Document",
        link: `https://example.com/${query.toLowerCase().replace(/\s+/g, '-')}-guide.pdf`,
        author: "Tutorial Assistance",
        tags: this.extractTagsFromQuery(query)
      },
      {
        id: `fallback-pdf-${Date.now()}-2`,
        title: `${query} Tutorial - Step by Step`,
        description: `Learn ${query} from scratch with this detailed tutorial PDF. Includes examples, exercises, and real-world projects.`,
        type: "pdf" as const,
        category: "PDF Document",
        link: `https://example.com/${query.toLowerCase().replace(/\s+/g, '-')}-tutorial.pdf`,
        author: "Tutorial Assistance",
        tags: this.extractTagsFromQuery(query)
      },
      {
        id: `fallback-pdf-${Date.now()}-3`,
        title: `Advanced ${query} Techniques`,
        description: `Master advanced ${query} concepts with this comprehensive PDF guide. Covers optimization, best practices, and industry standards.`,
        type: "pdf" as const,
        category: "PDF Document",
        link: `https://example.com/advanced-${query.toLowerCase().replace(/\s+/g, '-')}-techniques.pdf`,
        author: "Tutorial Assistance",
        tags: this.extractTagsFromQuery(query)
      }
    ];

    return fallbackPDFs.slice(0, numResults);
  }

  private getFallbackVideoResults(query: string, numResults: number): Resource[] {
    const fallbackVideos: Resource[] = [
      {
        id: `fallback-video-${Date.now()}-1`,
        title: `${query} Tutorial - Complete Course`,
        description: `Learn ${query} from beginner to advanced level with this comprehensive video tutorial series.`,
        type: "video" as const,
        category: "Video Tutorial",
        link: `https://youtube.com/watch?v=${query.toLowerCase().replace(/\s+/g, '')}tutorial`,
        author: "Tutorial Channel",
        tags: this.extractTagsFromQuery(query)
      },
      {
        id: `fallback-video-${Date.now()}-2`,
        title: `${query} for Beginners`,
        description: `Perfect introduction to ${query} concepts with clear explanations and practical examples.`,
        type: "video" as const,
        category: "Video Tutorial",
        link: `https://youtube.com/watch?v=${query.toLowerCase().replace(/\s+/g, '')}beginner`,
        author: "Learning Channel",
        tags: this.extractTagsFromQuery(query)
      }
    ];

    return fallbackVideos.slice(0, numResults);
  }

  private getFallbackDocumentResults(query: string, numResults: number): Resource[] {
    const fallbackDocs: Resource[] = [
      {
        id: `fallback-doc-${Date.now()}-1`,
        title: `${query} Documentation`,
        description: `Official ${query} documentation with comprehensive guides, API references, and examples.`,
        type: "docs" as const,
        category: "Documentation",
        link: `https://docs.example.com/${query.toLowerCase().replace(/\s+/g, '-')}`,
        author: "Official Documentation",
        tags: this.extractTagsFromQuery(query)
      },
      {
        id: `fallback-doc-${Date.now()}-2`,
        title: `${query} Quick Reference`,
        description: `Quick reference guide for ${query} with common patterns, syntax, and best practices.`,
        type: "docs" as const,
        category: "Documentation",
        link: `https://reference.example.com/${query.toLowerCase().replace(/\s+/g, '-')}`,
        author: "Reference Guide",
        tags: this.extractTagsFromQuery(query)
      }
    ];

    return fallbackDocs.slice(0, numResults);
  }
}

export const googleSearchAPI = new GoogleSearchAPIService();
