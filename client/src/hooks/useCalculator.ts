import { useState, useCallback } from "react";

export interface CalculatorState {
  displayValue: string;
  previousValue: string;
  operation: string | null;
  waitingForNewValue: boolean;
  hasError: boolean;
  errorMessage: string;
  currentOperation: string;
  pressedButton: string | null;
}

export function useCalculator() {
  const [state, setState] = useState<CalculatorState>({
    displayValue: "0",
    previousValue: "",
    operation: null,
    waitingForNewValue: false,
    hasError: false,
    errorMessage: "",
    currentOperation: "",
    pressedButton: null,
  });

  const setButtonPressed = useCallback((button: string | null) => {
    setState(prev => ({ ...prev, pressedButton: button }));
    if (button) {
      setTimeout(() => setState(prev => ({ ...prev, pressedButton: null })), 150);
    }
  }, []);

  const clearError = useCallback(() => {
    setState(prev => ({ ...prev, hasError: false, errorMessage: "" }));
  }, []);

  const setError = useCallback((message: string) => {
    setState(prev => ({
      ...prev,
      hasError: true,
      errorMessage: message,
      displayValue: "Error",
      currentOperation: "",
    }));
  }, []);

  const formatNumber = useCallback((num: number): string => {
    if (!isFinite(num)) {
      return "Error";
    }
    
    // Handle very large or very small numbers
    if (Math.abs(num) > 1e15 || (Math.abs(num) < 1e-10 && num !== 0)) {
      return num.toExponential(5);
    }
    
    // Remove unnecessary decimal places
    const str = num.toString();
    if (str.includes('.')) {
      return parseFloat(num.toFixed(10)).toString();
    }
    return str;
  }, []);

  const performCalculation = useCallback((prev: number, current: number, operation: string): number => {
    switch (operation) {
      case 'add':
        return prev + current;
      case 'subtract':
        return prev - current;
      case 'multiply':
        return prev * current;
      case 'divide':
        if (current === 0) {
          throw new Error("لا يمكن القسمة على صفر • Cannot divide by zero");
        }
        return prev / current;
      default:
        return current;
    }
  }, []);

  const inputNumber = useCallback((num: string) => {
    setButtonPressed(num);
    clearError();
    
    setState(prev => {
      if (prev.waitingForNewValue) {
        return {
          ...prev,
          displayValue: num,
          waitingForNewValue: false,
        };
      }
      
      if (prev.displayValue === "0" || prev.displayValue === "Error") {
        return {
          ...prev,
          displayValue: num,
        };
      }
      
      // Prevent extremely long numbers
      if (prev.displayValue.replace('.', '').length >= 15) {
        return prev;
      }
      
      return {
        ...prev,
        displayValue: prev.displayValue + num,
      };
    });
  }, [clearError, setButtonPressed]);

  const inputDecimal = useCallback(() => {
    setButtonPressed('decimal');
    clearError();
    
    setState(prev => {
      if (prev.waitingForNewValue) {
        return {
          ...prev,
          displayValue: "0.",
          waitingForNewValue: false,
        };
      }
      
      if (prev.displayValue.includes('.') || prev.displayValue === "Error") {
        return prev;
      }
      
      return {
        ...prev,
        displayValue: prev.displayValue + '.',
      };
    });
  }, [clearError, setButtonPressed]);

  const setOperation = useCallback((newOperation: string) => {
    setButtonPressed(newOperation);
    clearError();
    
    setState(prev => {
      if (prev.hasError) {
        return prev;
      }
      
      const currentValue = parseFloat(prev.displayValue);
      
      if (prev.operation && !prev.waitingForNewValue) {
        try {
          const previousValue = parseFloat(prev.previousValue);
          const result = performCalculation(previousValue, currentValue, prev.operation);
          const formattedResult = formatNumber(result);
          
          return {
            ...prev,
            displayValue: formattedResult,
            previousValue: formattedResult,
            operation: newOperation,
            waitingForNewValue: true,
            currentOperation: `${formattedResult} ${getOperatorSymbol(newOperation)}`,
          };
        } catch (error) {
          setError((error as Error).message);
          return prev;
        }
      }
      
      return {
        ...prev,
        previousValue: prev.displayValue,
        operation: newOperation,
        waitingForNewValue: true,
        currentOperation: `${prev.displayValue} ${getOperatorSymbol(newOperation)}`,
      };
    });
  }, [clearError, setButtonPressed, performCalculation, formatNumber, setError]);

  const calculate = useCallback(() => {
    setButtonPressed('equals');
    
    setState(prev => {
      if (!prev.operation || prev.hasError) {
        return prev;
      }
      
      try {
        const previousValue = parseFloat(prev.previousValue);
        const currentValue = parseFloat(prev.displayValue);
        const result = performCalculation(previousValue, currentValue, prev.operation);
        const formattedResult = formatNumber(result);
        
        return {
          ...prev,
          displayValue: formattedResult,
          previousValue: "",
          operation: null,
          waitingForNewValue: true,
          currentOperation: `${prev.previousValue} ${getOperatorSymbol(prev.operation)} ${prev.displayValue} =`,
        };
      } catch (error) {
        setError((error as Error).message);
        return prev;
      }
    });
  }, [setButtonPressed, performCalculation, formatNumber, setError]);

  const clear = useCallback(() => {
    setButtonPressed('clear');
    setState({
      displayValue: "0",
      previousValue: "",
      operation: null,
      waitingForNewValue: false,
      hasError: false,
      errorMessage: "",
      currentOperation: "",
      pressedButton: null,
    });
  }, [setButtonPressed]);

  const deleteChar = useCallback(() => {
    setButtonPressed('delete');
    clearError();
    
    setState(prev => {
      if (prev.hasError || prev.waitingForNewValue) {
        return {
          ...prev,
          displayValue: "0",
          waitingForNewValue: false,
        };
      }
      
      if (prev.displayValue.length === 1 || prev.displayValue === "Error") {
        return {
          ...prev,
          displayValue: "0",
        };
      }
      
      return {
        ...prev,
        displayValue: prev.displayValue.slice(0, -1),
      };
    });
  }, [clearError, setButtonPressed]);

  const percentage = useCallback(() => {
    setButtonPressed('percentage');
    clearError();
    
    setState(prev => {
      if (prev.hasError) {
        return prev;
      }
      
      const currentValue = parseFloat(prev.displayValue);
      const result = currentValue / 100;
      const formattedResult = formatNumber(result);
      
      return {
        ...prev,
        displayValue: formattedResult,
        waitingForNewValue: true,
        currentOperation: `${prev.displayValue}% =`,
      };
    });
  }, [clearError, setButtonPressed, formatNumber]);

  return {
    ...state,
    inputNumber,
    inputDecimal,
    setOperation,
    calculate,
    clear,
    delete: deleteChar,
    percentage,
  };
}

function getOperatorSymbol(operation: string): string {
  switch (operation) {
    case 'add':
      return '+';
    case 'subtract':
      return '−';
    case 'multiply':
      return '×';
    case 'divide':
      return '÷';
    default:
      return '';
  }
}
