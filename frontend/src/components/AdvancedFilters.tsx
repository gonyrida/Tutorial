import { Button } from "@/components/ui/button";
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from "@/components/ui/select";
import { Filter } from "lucide-react";

interface AdvancedFiltersProps {
  selectedLanguage: string;
  selectedLevel: string;
  onLanguageChange: (language: string) => void;
  onLevelChange: (level: string) => void;
}

const languages = [
  "All Languages",
  "JavaScript",
  "TypeScript", 
  "Python",
  "Java",
  "C++",
  "C#",
  "Go",
  "Rust",
  "PHP",
  "Ruby",
  "Swift",
  "Kotlin",
  "React",
  "Vue.js",
  "Angular",
  "Node.js",
  "Express",
  "Django",
  "Flask",
  "Spring Boot",
  "Laravel",
  "Rails"
];

const levels = [
  "All Levels",
  "Beginner",
  "Intermediate", 
  "Advanced",
  "Expert"
];

export const AdvancedFilters = ({
  selectedLanguage,
  selectedLevel,
  onLanguageChange,
  onLevelChange
}: AdvancedFiltersProps) => {
  return (
    <div className="flex flex-wrap gap-4 justify-center py-6 bg-muted/30 rounded-lg mx-4">
      <div className="flex items-center gap-2">
        <Filter className="w-4 h-4 text-muted-foreground" />
        <span className="text-sm font-medium text-muted-foreground">Advanced Filters:</span>
      </div>
      
      <div className="flex flex-wrap gap-3">
        <Select value={selectedLanguage} onValueChange={onLanguageChange}>
          <SelectTrigger className="w-[180px]">
            <SelectValue placeholder="Select Language" />
          </SelectTrigger>
          <SelectContent>
            {languages.map((language) => (
              <SelectItem key={language} value={language}>
                {language}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Select value={selectedLevel} onValueChange={onLevelChange}>
          <SelectTrigger className="w-[150px]">
            <SelectValue placeholder="Select Level" />
          </SelectTrigger>
          <SelectContent>
            {levels.map((level) => (
              <SelectItem key={level} value={level}>
                {level}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

      </div>
    </div>
  );
};
