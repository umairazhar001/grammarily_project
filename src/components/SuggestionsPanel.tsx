import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { ScrollArea } from './ui/scroll-area';
import { SuggestionItem } from './SuggestionItem';
import { CheckCircle, AlertCircle, BookOpen } from 'lucide-react';

interface Suggestion {
  id: string;
  text: string;
  message: string;
  replacements: string[];
  type: string;
}

interface SuggestionsPanelProps {
  suggestions: Suggestion[];
  onApplySuggestion: (suggestionId: string, replacement: string) => void;
  onIgnoreSuggestion: (suggestionId: string) => void;
  getIssueTypeColor: (type: string) => string;
  hasChecked: boolean;
}

export function SuggestionsPanel({ 
  suggestions, 
  onApplySuggestion, 
  onIgnoreSuggestion, 
  getIssueTypeColor,
  hasChecked 
}: SuggestionsPanelProps) {
  const [ignoredSuggestions, setIgnoredSuggestions] = React.useState<Set<string>>(new Set());

  const handleIgnore = (suggestionId: string) => {
    setIgnoredSuggestions(prev => new Set(prev).add(suggestionId));
    onIgnoreSuggestion(suggestionId);
  };

  const visibleSuggestions = suggestions.filter(s => !ignoredSuggestions.has(s.id));

  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <BookOpen className="h-5 w-5" />
          Suggestions
          {hasChecked && (
            <Badge variant={visibleSuggestions.length > 0 ? "secondary" : "default"}>
              {visibleSuggestions.length}
            </Badge>
          )}
        </CardTitle>
      </CardHeader>
      <CardContent className="p-4">
        <ScrollArea className="h-[400px]">
          {!hasChecked ? (
            <div className="flex flex-col items-center justify-center h-full text-center text-muted-foreground">
              <AlertCircle className="h-12 w-12 mb-4 opacity-50" />
              <p>Click "Check Grammar" to analyze your text</p>
            </div>
          ) : visibleSuggestions.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center text-muted-foreground">
              <CheckCircle className="h-12 w-12 mb-4 text-green-500" />
              <p>Great! No grammar issues found.</p>
            </div>
          ) : (
            <div className="space-y-1">
              {visibleSuggestions.map((suggestion) => (
                <SuggestionItem
                  key={suggestion.id}
                  suggestion={suggestion}
                  onApply={onApplySuggestion}
                  onIgnore={handleIgnore}
                  getIssueTypeColor={getIssueTypeColor}
                />
              ))}
            </div>
          )}
        </ScrollArea>
      </CardContent>
    </Card>
  );
}