import { useState } from "react";
import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Slider } from "@/components/ui/slider";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Sun, IndianRupee, Calculator } from "lucide-react";

const SolarCalculator = () => {
  const [roofArea, setRoofArea] = useState(500);
  const [sunHours, setSunHours] = useState(5);
  const [electricityRate, setElectricityRate] = useState(8);

  const systemSize = Math.round((roofArea / 100) * 1); // ~1kW per 100sqft
  const dailyGen = systemSize * sunHours;
  const monthlyGen = dailyGen * 30;
  const monthlySavings = monthlyGen * electricityRate;
  const annualSavings = monthlySavings * 12;
  const systemCost = systemSize * 60000; // ₹60,000/kW approx
  const payback = systemCost > 0 ? (systemCost / annualSavings).toFixed(1) : 0;

  return (
    <div className="space-y-6">
      <SliderField label="Roof Area" value={roofArea} unit="sq ft" min={100} max={5000} step={50} onChange={setRoofArea} />
      <SliderField label="Avg. Sun Hours/Day" value={sunHours} unit="hrs" min={3} max={8} step={0.5} onChange={setSunHours} />
      <SliderField label="Electricity Rate" value={electricityRate} unit="₹/kWh" min={3} max={15} step={0.5} onChange={setElectricityRate} />

      <div className="grid grid-cols-2 gap-4 pt-4">
        <ResultCard label="System Size" value={`${systemSize} kW`} />
        <ResultCard label="Monthly Generation" value={`${monthlyGen} kWh`} />
        <ResultCard label="Monthly Savings" value={`₹${monthlySavings.toLocaleString()}`} highlight />
        <ResultCard label="Payback Period" value={`${payback} years`} />
      </div>
    </div>
  );
};

const EMICalculator = () => {
  const [loanAmount, setLoanAmount] = useState(300000);
  const [interestRate, setInterestRate] = useState(8);
  const [tenure, setTenure] = useState(36);

  const monthlyRate = interestRate / 12 / 100;
  const emi = monthlyRate > 0
    ? (loanAmount * monthlyRate * Math.pow(1 + monthlyRate, tenure)) / (Math.pow(1 + monthlyRate, tenure) - 1)
    : loanAmount / tenure;
  const totalPayment = emi * tenure;
  const totalInterest = totalPayment - loanAmount;

  return (
    <div className="space-y-6">
      <SliderField label="Loan Amount" value={loanAmount} unit="₹" min={50000} max={2000000} step={10000} onChange={setLoanAmount} />
      <SliderField label="Interest Rate" value={interestRate} unit="%" min={5} max={18} step={0.5} onChange={setInterestRate} />
      <SliderField label="Tenure" value={tenure} unit="months" min={6} max={84} step={6} onChange={setTenure} />

      <div className="grid grid-cols-2 gap-4 pt-4">
        <ResultCard label="Monthly EMI" value={`₹${Math.round(emi).toLocaleString()}`} highlight />
        <ResultCard label="Total Interest" value={`₹${Math.round(totalInterest).toLocaleString()}`} />
        <ResultCard label="Total Payment" value={`₹${Math.round(totalPayment).toLocaleString()}`} />
        <ResultCard label="Tenure" value={`${tenure} months`} />
      </div>
    </div>
  );
};

const SliderField = ({ label, value, unit, min, max, step, onChange }: {
  label: string; value: number; unit: string; min: number; max: number; step: number; onChange: (v: number) => void;
}) => (
  <div>
    <div className="flex justify-between mb-2">
      <span className="text-sm font-medium text-foreground">{label}</span>
      <span className="text-sm font-semibold text-primary">{value.toLocaleString()} {unit}</span>
    </div>
    <Slider value={[value]} min={min} max={max} step={step} onValueChange={(v) => onChange(v[0])} />
  </div>
);

const ResultCard = ({ label, value, highlight }: { label: string; value: string; highlight?: boolean }) => (
  <div className={`rounded-lg p-4 ${highlight ? "bg-primary/10 border border-primary/20" : "bg-muted"}`}>
    <div className="text-xs text-muted-foreground mb-1">{label}</div>
    <div className={`text-lg font-display font-bold ${highlight ? "text-primary" : "text-foreground"}`}>{value}</div>
  </div>
);

const CalculatorsSection = () => {
  return (
    <section id="calculators" className="py-20 bg-muted/50">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-4">Interactive Calculators</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Estimate your savings and financing options instantly.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-2xl mx-auto"
        >
          <Card className="shadow-xl border-border">
            <CardContent className="pt-6">
              <Tabs defaultValue="solar">
                <TabsList className="w-full mb-6">
                  <TabsTrigger value="solar" className="flex-1 gap-2">
                    <Sun className="h-4 w-4" /> Solar Calculator
                  </TabsTrigger>
                  <TabsTrigger value="emi" className="flex-1 gap-2">
                    <Calculator className="h-4 w-4" /> EMI Calculator
                  </TabsTrigger>
                </TabsList>
                <TabsContent value="solar"><SolarCalculator /></TabsContent>
                <TabsContent value="emi"><EMICalculator /></TabsContent>
              </Tabs>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </section>
  );
};

export default CalculatorsSection;
