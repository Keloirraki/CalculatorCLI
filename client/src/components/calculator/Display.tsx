interface DisplayProps {
  displayValue: string;
  currentOperation: string;
  hasError: boolean;
  errorMessage: string;
}

export default function Display({ displayValue, currentOperation, hasError, errorMessage }: DisplayProps) {
  return (
    <div className="display rounded-lg p-4 mb-4 min-h-[80px] flex flex-col justify-between" data-testid="calculator-display">
      {/* Current Operation Display */}
      <div className="text-right">
        <span 
          className="text-sm text-muted-foreground font-mono" 
          data-testid="text-operation"
        >
          {currentOperation}
        </span>
      </div>
      
      {/* Main Result Display */}
      <div className="text-right">
        <span 
          className="text-3xl font-bold text-foreground font-mono break-all" 
          data-testid="text-result"
        >
          {displayValue}
        </span>
      </div>
      
      {/* Error Display */}
      {hasError && (
        <div className="text-right" data-testid="error-display">
          <span className="text-sm text-destructive">
            {errorMessage}
          </span>
        </div>
      )}
    </div>
  );
}
