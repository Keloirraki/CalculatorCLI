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

      </div>
    </div>
  );
}
