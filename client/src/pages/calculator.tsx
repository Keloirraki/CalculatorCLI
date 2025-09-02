import Calculator from "@/components/calculator/Calculator";

export default function CalculatorPage() {
  return (
    <div className="bg-background min-h-screen flex items-center justify-center p-4">
      <div className="w-full max-w-sm mx-auto">
        {/* Calculator Header */}
        <div className="text-center mb-6">
          <h1 className="text-2xl font-bold text-foreground mb-2" data-testid="heading-title">
            آلة حاسبة
          </h1>
          <p className="text-muted-foreground text-sm" data-testid="text-subtitle">
            Calculator
          </p>
        </div>

        <Calculator />

        {/* Calculator Info */}
        <div className="mt-6 text-center space-y-2">
          <div className="text-xs text-muted-foreground" data-testid="text-arabic-instructions">
            <span className="font-medium">مفاتيح مدعومة:</span> 
            0-9 للأرقام • + - * / للعمليات • Enter للنتيجة • C للمسح
          </div>
          <div className="text-xs text-muted-foreground" data-testid="text-english-instructions">
            <span className="font-medium">Supported keys:</span> 
            0-9 for numbers • + - * / for operations • Enter for result • C to clear
          </div>
        </div>
      </div>
    </div>
  );
}
