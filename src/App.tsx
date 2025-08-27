import React from 'react';
import { GrammarChecker } from './components/GrammarChecker';
import { TextEditor } from './components/TextEditor';
import { SuggestionsPanel } from './components/SuggestionsPanel';
import { Card, CardContent, CardHeader, CardTitle } from './components/ui/card';
import { PenTool, Shield, Zap } from 'lucide-react';

export default function App() {
  const {
    text,
    setText,
    suggestions,
    isChecking,
    hasChecked,
    checkGrammar,
    applySuggestion,
    getIssueTypeColor,
  } = GrammarChecker();

  const handleCheck = () => {
    checkGrammar(text);
  };

  const handleIgnoreSuggestion = (suggestionId: string) => {
    // This is handled in the SuggestionsPanel component
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="border-b bg-card">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="flex items-center justify-center w-10 h-10 bg-primary text-primary-foreground rounded-lg">
                <PenTool className="h-5 w-5" />
              </div>
              <div>
                <h1 className="text-2xl">Grammar Assistant</h1>
                <p className="text-sm text-muted-foreground">
                  Powered by UmairAzhar
                </p>
              </div>
            </div>
            
            <div className="flex items-center gap-4 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <Shield className="h-4 w-4" />
                <span>Privacy-focused</span>
              </div>
              <div className="flex items-center gap-2">
                <Zap className="h-4 w-4" />
                <span>Real-time</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 h-[calc(100vh-200px)]">
          {/* Text Editor */}
          <div className="flex flex-col">
            <TextEditor
              text={text}
              onTextChange={setText}
              onCheck={handleCheck}
              isChecking={isChecking}
              hasChecked={hasChecked}
              suggestionCount={suggestions.length}
            />
          </div>

          {/* Suggestions Panel */}
          <div className="flex flex-col">
            <SuggestionsPanel
              suggestions={suggestions}
              onApplySuggestion={applySuggestion}
              onIgnoreSuggestion={handleIgnoreSuggestion}
              getIssueTypeColor={getIssueTypeColor}
              hasChecked={hasChecked}
            />
          </div>
        </div>

        {/* Footer */}
        <div className="mt-8 pt-6 border-t text-center text-sm text-muted-foreground">
          <p>
            This tool uses the{' '}
            <a 
              href="https://languagetool.org/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-primary hover:underline"
            >
              LanguageTool API
            </a>
            {' '}for grammar and spell checking. Text is not stored on our servers.
          </p>
        </div>
      </div>
    </div>
  );
}