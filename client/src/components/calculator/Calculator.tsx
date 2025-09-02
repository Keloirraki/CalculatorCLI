import { useEffect } from "react";
import Display from "./Display";
import ButtonGrid from "./ButtonGrid";
import { useCalculator } from "@/hooks/useCalculator";

export default function Calculator() {
  const calculator = useCalculator();

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      e.preventDefault();
      
      // Numbers
      if (e.key >= '0' && e.key <= '9') {
        calculator.inputNumber(e.key);
      }
      // Operators
      else if (e.key === '+') {
        calculator.setOperation('add');
      }
      else if (e.key === '-') {
        calculator.setOperation('subtract');
      }
      else if (e.key === '*') {
        calculator.setOperation('multiply');
      }
      else if (e.key === '/') {
        calculator.setOperation('divide');
      }
      // Special keys
      else if (e.key === 'Enter' || e.key === '=') {
        calculator.calculate();
      }
      else if (e.key === 'Escape' || e.key.toLowerCase() === 'c') {
        calculator.clear();
      }
      else if (e.key === 'Backspace') {
        calculator.delete();
      }
      else if (e.key === '.') {
        calculator.inputDecimal();
      }
      else if (e.key === '%') {
        calculator.percentage();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [calculator]);

  return (
    <div className="bg-card rounded-lg shadow-xl p-6 border border-border" data-testid="calculator-container">
      <Display
        displayValue={calculator.displayValue}
        currentOperation={calculator.currentOperation}
        hasError={calculator.hasError}
        errorMessage={calculator.errorMessage}
      />
      <ButtonGrid calculator={calculator} />
    </div>
  );
}
