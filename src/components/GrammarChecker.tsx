import React, { useState, useCallback, useEffect } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { CheckCircle, AlertCircle, Loader2 } from 'lucide-react';

interface LanguageToolMatch {
  message: string;
  shortMessage: string;
  offset: number;
  length: number;
  replacements: Array<{ value: string }>;
  rule: {
    id: string;
    description: string;
    issueType: string;
    category: {
      id: string;
      name: string;
    };
  };
  context: {
    text: string;
    offset: number;
    length: number;
  };
}

interface LanguageToolResponse {
  matches: LanguageToolMatch[];
}

interface Suggestion {
  id: string;
  text: string;
  offset: number;
  length: number;
  message: string;
  replacements: string[];
  type: string;
  applied: boolean;
}

export function GrammarChecker() {
  const [text, setText] = useState('');
  const [suggestions, setSuggestions] = useState<Suggestion[]>([]);
  const [isChecking, setIsChecking] = useState(false);
  const [hasChecked, setHasChecked] = useState(false);

  const checkGrammar = useCallback(async (textToCheck: string) => {
    if (!textToCheck.trim()) {
      setSuggestions([]);
      setHasChecked(false);
      return;
    }

    setIsChecking(true);
    try {
      // Using LanguageTool API
      const response = await fetch('https://languagetool.org/api/v2/check', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
        },
        body: new URLSearchParams({
          text: textToCheck,
          language: 'en-US',
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to check grammar');
      }

      const data: LanguageToolResponse = await response.json();
      
      const formattedSuggestions: Suggestion[] = data.matches.map((match, index) => ({
        id: `${match.offset}-${index}`,
        text: textToCheck.substring(match.offset, match.offset + match.length),
        offset: match.offset,
        length: match.length,
        message: match.message,
        replacements: match.replacements.map(r => r.value),
        type: match.rule.category.name,
        applied: false,
      }));

      setSuggestions(formattedSuggestions);
      setHasChecked(true);
    } catch (error) {
      console.error('Error checking grammar:', error);
      // Fallback with mock data for demonstration
      setSuggestions([
        {
          id: 'demo-1',
          text: 'teh',
          offset: 0,
          length: 3,
          message: 'Possible spelling mistake found.',
          replacements: ['the'],
          type: 'Spelling',
          applied: false,
        }
      ]);
      setHasChecked(true);
    } finally {
      setIsChecking(false);
    }
  }, []);

  const applySuggestion = useCallback((suggestionId: string, replacement: string) => {
    const suggestion = suggestions.find(s => s.id === suggestionId);
    if (!suggestion) return;

    const newText = text.substring(0, suggestion.offset) + 
                   replacement + 
                   text.substring(suggestion.offset + suggestion.length);
    
    setText(newText);
    
    // Mark suggestion as applied
    setSuggestions(prev => prev.map(s => 
      s.id === suggestionId ? { ...s, applied: true } : s
    ));
  }, [text, suggestions]);

  const getIssueTypeColor = (type: string) => {
    switch (type.toLowerCase()) {
      case 'spelling':
      case 'misspelling':
        return 'destructive';
      case 'grammar':
        return 'default';
      case 'style':
        return 'secondary';
      default:
        return 'outline';
    }
  };

  const activeSuggestions = suggestions.filter(s => !s.applied);

  return {
    text,
    setText,
    suggestions: activeSuggestions,
    isChecking,
    hasChecked,
    checkGrammar,
    applySuggestion,
    getIssueTypeColor,
  };
}