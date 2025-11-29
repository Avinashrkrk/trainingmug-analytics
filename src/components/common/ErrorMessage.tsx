/**
 * Error Message Component
 */

import { useQueryClient } from '@tanstack/react-query';
import { AlertCircle, RefreshCw } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { cn } from '@/lib/utils';

interface ErrorMessageProps {
  message?: string;
  onRetry?: () => void;
  className?: string;
  queryKeys?: string[][];
}

export default function ErrorMessage({
  message,
  onRetry,
  className,
  queryKeys,
}: ErrorMessageProps) {
  const queryClient = useQueryClient();

  const handleRetry = () => {
    if (queryKeys) {
      // Refetch all related queries
      queryKeys.forEach((key) => {
        queryClient.invalidateQueries({ queryKey: key });
      });
    }
    if (onRetry) {
      onRetry();
    }
  };

  // Check if it's a connection error
  const isConnectionError =
    message?.includes('Unable to connect') ||
    message?.includes('Failed to fetch') ||
    message?.includes('Network');

  return (
    <Card className={cn('border-destructive', className)}>
      <CardContent className="flex flex-col items-center justify-center gap-4 p-8">
        <AlertCircle className="h-12 w-12 text-destructive" />
        <div className="max-w-md text-center">
          <h3 className="mb-2 text-lg font-semibold text-foreground">Something went wrong</h3>
          <p className="mb-2 text-sm text-muted-foreground">
            {message || 'An unexpected error occurred. Please try again.'}
          </p>
          {isConnectionError && (
            <div className="mt-4 rounded-lg bg-muted p-3 text-left">
              <p className="mb-2 text-xs font-semibold text-muted-foreground">Troubleshooting:</p>
              <ul className="list-inside list-disc space-y-1 text-xs text-muted-foreground">
                <li>Ensure your backend API server is running</li>
                <li>Check that the API URL is correct in your .env file</li>
                <li>Verify CORS settings on your backend</li>
                <li>Check browser console for more details</li>
              </ul>
            </div>
          )}
        </div>
        {(onRetry || queryKeys) && (
          <Button onClick={handleRetry} variant="outline" className="gap-2">
            <RefreshCw className="h-4 w-4" />
            Try Again
          </Button>
        )}
      </CardContent>
    </Card>
  );
}
