import React from 'react';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Check, X } from 'lucide-react';

interface SuggestionItemProps {
  suggestion: {
    id: string;
    text: string;
    message: string;
    replacements: string[];
    type: string;
  };
  onApply: (suggestionId: string, replacement: string) => void;
  onIgnore: (suggestionId: string) => void;
  getIssueTypeColor: (type: string) => string;
}

export function SuggestionItem({ 
  suggestion, 
  onApply, 
  onIgnore, 
  getIssueTypeColor 
}: SuggestionItemProps) {
  return (
    <Card className="mb-3">
      <CardContent className="p-4">
        <div className="flex items-start justify-between mb-2">
          <div className="flex items-center gap-2">
            <Badge variant={getIssueTypeColor(suggestion.type) as any}>
              {suggestion.type}
            </Badge>
            <span className="bg-red-100 px-2 py-1 rounded text-sm line-through">
              {suggestion.text}
            </span>
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onIgnore(suggestion.id)}
            className="h-6 w-6 p-0"
          >
            <X className="h-3 w-3" />
          </Button>
        </div>
        
        <p className="text-sm text-muted-foreground mb-3">
          {suggestion.message}
        </p>
        
        {suggestion.replacements.length > 0 && (
          <div className="space-y-2">
            <p className="text-xs uppercase tracking-wide text-muted-foreground">
              Suggestions:
            </p>
            <div className="flex flex-wrap gap-2">
              {suggestion.replacements.slice(0, 3).map((replacement, index) => (
                <Button
                  key={index}
                  variant="outline"
                  size="sm"
                  onClick={() => onApply(suggestion.id, replacement)}
                  className="h-8 text-xs"
                >
                  <Check className="h-3 w-3 mr-1" />
                  {replacement}
                </Button>
              ))}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}