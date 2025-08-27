import React from 'react';
import { Textarea } from './ui/textarea';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { FileText, CheckCircle, AlertCircle, Loader2 } from 'lucide-react';

interface TextEditorProps {
  text: string;
  onTextChange: (text: string) => void;
  onCheck: () => void;
  isChecking: boolean;
  hasChecked: boolean;
  suggestionCount: number;
}

export function TextEditor({ 
  text, 
  onTextChange, 
  onCheck, 
  isChecking, 
  hasChecked,
  suggestionCount 
}: TextEditorProps) {
  const wordCount = text.trim().split(/\s+/).filter(word => word.length > 0).length;
  const charCount = text.length;

  return (
    <Card className="h-full">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2">
            <FileText className="h-5 w-5" />
            Text Editor
          </CardTitle>
          <div className="flex items-center gap-2">
            {hasChecked && (
              <Badge variant={suggestionCount > 0 ? "destructive" : "default"}>
                {suggestionCount > 0 ? (
                  <>
                    <AlertCircle className="h-3 w-3 mr-1" />
                    {suggestionCount} issue{suggestionCount !== 1 ? 's' : ''}
                  </>
                ) : (
                  <>
                    <CheckCircle className="h-3 w-3 mr-1" />
                    No issues
                  </>
                )}
              </Badge>
            )}
            <Button
              onClick={onCheck}
              disabled={isChecking || !text.trim()}
              size="sm"
            >
              {isChecking ? (
                <>
                  <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                  Checking...
                </>
              ) : (
                'Check Grammar'
              )}
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent className="p-4">
        <div className="space-y-4">
          <Textarea
            value={text}
            onChange={(e) => onTextChange(e.target.value)}
            placeholder="Start typing or paste your text here to check for grammar and spelling errors..."
            className="min-h-[300px] resize-none"
          />
          
          <div className="flex justify-between text-xs text-muted-foreground">
            <span>{wordCount} words</span>
            <span>{charCount} characters</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}