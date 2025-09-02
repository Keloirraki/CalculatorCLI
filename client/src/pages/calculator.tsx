import Calculator from "@/components/calculator/Calculator";

export default function CalculatorPage() {
  return (
    <div className="bg-background min-h-screen flex items-center justify-center p-6">
      <div className="w-full max-w-md mx-auto">
        {/* Calculator Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-3" data-testid="heading-title">
            Calculator
          </h1>
          <p className="text-muted-foreground text-lg" data-testid="text-subtitle">
            Modern Calculator App
          </p>
        </div>

        <Calculator />

        {/* Calculator Info */}
        <div className="mt-8 text-center space-y-3 px-4">
          <div className="text-sm text-muted-foreground leading-relaxed" data-testid="text-arabic-instructions">
            <span className="font-semibold">مفاتيح مدعومة:</span><br />
            0-9 للأرقام • + - * / للعمليات • Enter للنتيجة • C للمسح
          </div>
          <div className="text-sm text-muted-foreground leading-relaxed" data-testid="text-english-instructions">
            <span className="font-semibold">Supported keys:</span><br />
            0-9 for numbers • + - * / for operations • Enter for result • C to clear
          </div>
        </div>
      </div>
    </div>
  );
}
