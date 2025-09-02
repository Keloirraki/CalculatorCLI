import { cn } from "@/lib/utils";

interface ButtonGridProps {
  calculator: {
    inputNumber: (num: string) => void;
    setOperation: (op: string) => void;
    calculate: () => void;
    clear: () => void;
    delete: () => void;
    inputDecimal: () => void;
    percentage: () => void;
    pressedButton: string | null;
  };
}

export default function ButtonGrid({ calculator }: ButtonGridProps) {
  const handleButtonPress = (action: string, value?: string) => {
    if (value) {
      calculator.inputNumber(value);
    } else {
      switch (action) {
        case 'clear':
          calculator.clear();
          break;
        case 'delete':
          calculator.delete();
          break;
        case 'percentage':
          calculator.percentage();
          break;
        case 'divide':
          calculator.setOperation('divide');
          break;
        case 'multiply':
          calculator.setOperation('multiply');
          break;
        case 'subtract':
          calculator.setOperation('subtract');
          break;
        case 'add':
          calculator.setOperation('add');
          break;
        case 'decimal':
          calculator.inputDecimal();
          break;
        case 'equals':
          calculator.calculate();
          break;
      }
    }
  };

  const getButtonClass = (type: string, action?: string) => {
    const baseClass = "calculator-button h-14 rounded-lg font-semibold text-lg transition-all duration-150 ease-in-out active:scale-95";
    const pressed = calculator.pressedButton === action ? "pressed" : "";
    
    switch (type) {
      case 'number':
        return cn(baseClass, "number-button", pressed);
      case 'operator':
        return cn(baseClass, "operator-button", pressed);
      case 'function':
        return cn(baseClass, "function-button", pressed);
      case 'equals':
        return cn(baseClass, "equals-button", pressed);
      default:
        return baseClass;
    }
  };

  return (
    <div className="grid grid-cols-4 gap-3" data-testid="button-grid">
      {/* Row 1: Clear, Delete, Percentage, Division */}
      <button 
        className={getButtonClass('function', 'clear')}
        onClick={() => handleButtonPress('clear')}
        data-testid="button-clear"
      >
        C
      </button>
      <button 
        className={getButtonClass('function', 'delete')}
        onClick={() => handleButtonPress('delete')}
        data-testid="button-delete"
      >
        ⌫
      </button>
      <button 
        className={getButtonClass('function', 'percentage')}
        onClick={() => handleButtonPress('percentage')}
        data-testid="button-percentage"
      >
        %
      </button>
      <button 
        className={getButtonClass('operator', 'divide')}
        onClick={() => handleButtonPress('divide')}
        data-testid="button-divide"
      >
        ÷
      </button>

      {/* Row 2: 7, 8, 9, Multiplication */}
      <button 
        className={getButtonClass('number', '7')}
        onClick={() => handleButtonPress('number', '7')}
        data-testid="button-7"
      >
        7
      </button>
      <button 
        className={getButtonClass('number', '8')}
        onClick={() => handleButtonPress('number', '8')}
        data-testid="button-8"
      >
        8
      </button>
      <button 
        className={getButtonClass('number', '9')}
        onClick={() => handleButtonPress('number', '9')}
        data-testid="button-9"
      >
        9
      </button>
      <button 
        className={getButtonClass('operator', 'multiply')}
        onClick={() => handleButtonPress('multiply')}
        data-testid="button-multiply"
      >
        ×
      </button>

      {/* Row 3: 4, 5, 6, Subtraction */}
      <button 
        className={getButtonClass('number', '4')}
        onClick={() => handleButtonPress('number', '4')}
        data-testid="button-4"
      >
        4
      </button>
      <button 
        className={getButtonClass('number', '5')}
        onClick={() => handleButtonPress('number', '5')}
        data-testid="button-5"
      >
        5
      </button>
      <button 
        className={getButtonClass('number', '6')}
        onClick={() => handleButtonPress('number', '6')}
        data-testid="button-6"
      >
        6
      </button>
      <button 
        className={getButtonClass('operator', 'subtract')}
        onClick={() => handleButtonPress('subtract')}
        data-testid="button-subtract"
      >
        −
      </button>

      {/* Row 4: 1, 2, 3, Addition */}
      <button 
        className={getButtonClass('number', '1')}
        onClick={() => handleButtonPress('number', '1')}
        data-testid="button-1"
      >
        1
      </button>
      <button 
        className={getButtonClass('number', '2')}
        onClick={() => handleButtonPress('number', '2')}
        data-testid="button-2"
      >
        2
      </button>
      <button 
        className={getButtonClass('number', '3')}
        onClick={() => handleButtonPress('number', '3')}
        data-testid="button-3"
      >
        3
      </button>
      <button 
        className={cn(getButtonClass('operator', 'add'), "row-span-2")}
        onClick={() => handleButtonPress('add')}
        data-testid="button-add"
      >
        +
      </button>

      {/* Row 5: 0, Decimal, Equals */}
      <button 
        className={cn(getButtonClass('number', '0'), "col-span-2")}
        onClick={() => handleButtonPress('number', '0')}
        data-testid="button-0"
      >
        0
      </button>
      <button 
        className={getButtonClass('number', 'decimal')}
        onClick={() => handleButtonPress('decimal')}
        data-testid="button-decimal"
      >
        .
      </button>
      <div className="col-start-4 row-start-5">
        <button 
          className={cn(getButtonClass('equals', 'equals'), "h-14 w-full")}
          onClick={() => handleButtonPress('equals')}
          data-testid="button-equals"
        >
          =
        </button>
      </div>
    </div>
  );
}
