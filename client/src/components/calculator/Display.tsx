interface DisplayProps {
  displayValue: string;
  currentOperation: string;
  hasError: boolean;
  errorMessage: string;
}

export default function Display({ displayValue, currentOperation, hasError, errorMessage }: DisplayProps) {
  return (
    <div className="display rounded-2xl p-6 mb-6 min-h-[100px] flex flex-col justify-between" data-testid="calculator-display">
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
          className="text-4xl font-bold text-foreground font-mono break-all" 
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
