import { Button } from "@/components/ui/button";
import { BookOpen, FileText, Video, Globe } from "lucide-react";
import { ResourceType } from "./ResourceCard";

interface FilterBarProps {
  activeFilter: ResourceType | "all";
  onFilterChange: (filter: ResourceType | "all") => void;
}

const filters: { label: string; value: ResourceType | "all"; icon: React.ReactNode }[] = [
  { label: "All", value: "all", icon: null },
  { label: "Books", value: "book", icon: <BookOpen className="w-4 h-4" /> },
  { label: "PDFs", value: "pdf", icon: <FileText className="w-4 h-4" /> },
  { label: "Videos", value: "video", icon: <Video className="w-4 h-4" /> },
  { label: "Docs", value: "docs", icon: <Globe className="w-4 h-4" /> },
];

export const FilterBar = ({ activeFilter, onFilterChange }: FilterBarProps) => {
  return (
    <div className="flex flex-wrap gap-2 justify-center py-8">
      {filters.map((filter) => (
        <Button
          key={filter.value}
          variant={activeFilter === filter.value ? "default" : "outline"}
          size="lg"
          onClick={() => onFilterChange(filter.value)}
          className={
            activeFilter === filter.value
              ? "gradient-hero glow-primary"
              : "hover:border-primary/50"
          }
        >
          {filter.icon}
          <span className="ml-2">{filter.label}</span>
        </Button>
      ))}
    </div>
  );
};
