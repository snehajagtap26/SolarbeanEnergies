import { useState } from "react";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Slider } from "@/components/ui/slider";
import { Sun, Leaf, TreePine, Car, ArrowRight, MapPin, AlertCircle, MessageCircle } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";

const SERVICEABLE_PINCODES = [
  "411001", "411002", "411003", "411004", "411005", "411006", "411007", "411008", "411009",
  "411011", "411012", "411013", "411014", "411015", "411016", "411017", "411018", "411019",
  "411020", "411021", "411022", "411023", "411024", "411025", "411026", "411027", "411028",
  "411029", "411030", "411031", "411032", "411033", "411034", "411035", "411036", "411037",
  "411038", "411039", "411040", "411041", "411042", "411043", "411044", "411045", "411046",
  "411047", "411048", "411049", "411050", "411051", "411052", "411053", "411054", "411055",
  "411056", "411057", "411058", "411059", "411060", "411061", "411062",
  "412101", "412102", "412103", "412104", "412105", "412106", "412107", "412108",
  "412201", "412202", "412203", "412204", "412205", "412206", "412207",
  "413101", "413102",
];

const WHATSAPP_NUMBER = "919623244458";

const SolarCalculator = () => {
  const [pincode, setPincode] = useState("");
  const [bill, setBill] = useState(2500);
  const [showResults, setShowResults] = useState(false);
  const [notServiceable, setNotServiceable] = useState(false);

  const handlePincodeChange = (val: string) => {
    const cleaned = val.replace(/\D/g, "").slice(0, 6);
    setPincode(cleaned);
    setNotServiceable(false);
    setShowResults(false);
  };

  const handleCalculate = () => {
    if (pincode.length !== 6) return;
    if (!SERVICEABLE_PINCODES.includes(pincode)) {
      setNotServiceable(true);
      setShowResults(false);
      return;
    }
    setNotServiceable(false);
    setShowResults(true);
  };

  // Calculations based on bill
  const ratePerKwh = 8;
  const monthlyUnits = bill / ratePerKwh;
  const dailyUnits = monthlyUnits / 30;
  const sunHours = 5;
  const systemSize = parseFloat((dailyUnits / sunHours).toFixed(2));
  const roofArea = Math.round(systemSize * 60);

  const costPerKw = 65000;
  const totalCost = Math.round(systemSize * costPerKw);

  // Subsidy calculation (up to 3kW: ₹18,000/kW, 3-10kW: ₹9,000/kW beyond 3)
  let subsidy = 0;
  if (systemSize <= 3) {
    subsidy = Math.round(systemSize * 18000);
  } else {
    subsidy = 3 * 18000 + Math.round((systemSize - 3) * 9000);
  }
  const netCost = totalCost - subsidy;

  const monthlySavings = bill;
  const yearlySavings = monthlySavings * 12;
  const lifetimeSavings = yearlySavings * 25;
  const roi = netCost > 0 ? parseFloat(((yearlySavings / netCost) * 100).toFixed(2)) : 0;

  // EMI calculation
  const downPayment = subsidy;
  const netDownPayment = Math.max(0, downPayment - subsidy);
  const emiTenure = 5;
  const emiRate = 9 / 12 / 100;
  const loanAmount = netCost;
  const emi = loanAmount > 0
    ? Math.round((loanAmount * emiRate * Math.pow(1 + emiRate, emiTenure * 12)) / (Math.pow(1 + emiRate, emiTenure * 12) - 1))
    : 0;

  // Environmental impact (25 years)
  const annualGeneration = systemSize * sunHours * 365;
  const co2Mitigated = Math.round(annualGeneration * 0.82);
  const treesPlanted = Math.round(co2Mitigated / 30);
  const distanceKm = Math.round(co2Mitigated * 8.9);

  const whatsappMsg = encodeURIComponent(
    `Hi! I calculated my solar savings on your website. My bill is ₹${bill}/month, system size: ${systemSize}kW. I'd like a consultation.`
  );

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <section className="pt-24 pb-20">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-12"
          >
            <h1 className="text-3xl md:text-5xl font-display font-extrabold text-foreground mb-4">
              Calculate Your <span className="text-accent">Solar Savings</span> Now!
            </h1>
            <p className="text-muted-foreground max-w-xl mx-auto text-lg">
              Unlock savings, build that dream fund, and start ticking off your checklist.
            </p>
          </motion.div>

          <div className="max-w-2xl mx-auto">
            {/* Pincode */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
            >
              <Card className="shadow-xl border-border mb-6">
                <CardContent className="pt-6">
                  <label className="text-sm font-medium text-foreground mb-2 block">Pin Code</label>
                  <div className="relative">
                    <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      placeholder="Enter your pin code"
                      className="pl-10 text-lg"
                      value={pincode}
                      onChange={(e) => handlePincodeChange(e.target.value)}
                      maxLength={6}
                    />
                  </div>

                  {notServiceable && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="mt-4 p-4 rounded-lg bg-accent/10 border border-accent/20 flex items-start gap-3"
                    >
                      <AlertCircle className="h-5 w-5 text-accent mt-0.5 shrink-0" />
                      <div>
                        <p className="font-display font-semibold text-foreground">Oh! We haven't reached your location yet</p>
                        <p className="text-sm text-muted-foreground mt-1">We are not yet serviceable at your location but we will soon!</p>
                      </div>
                    </motion.div>
                  )}
                </CardContent>
              </Card>
            </motion.div>

            {/* Bill Slider */}
            {!notServiceable && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
              >
                <Card className="shadow-xl border-border mb-6">
                  <CardContent className="pt-6">
                    <div className="flex justify-between items-center mb-4">
                      <label className="text-sm font-medium text-foreground">Avg. Electricity Bill</label>
                      <span className="text-lg font-display font-bold text-primary">₹{bill.toLocaleString()}</span>
                    </div>
                    <Slider
                      value={[bill]}
                      min={500}
                      max={10000}
                      step={100}
                      onValueChange={(v) => { setBill(v[0]); setShowResults(false); }}
                    />
                    <div className="flex justify-between text-xs text-muted-foreground mt-2">
                      <span>Min. ₹500</span>
                      <span>Max ₹10,000</span>
                    </div>

                    <Button
                      variant="solar"
                      size="lg"
                      className="w-full mt-6"
                      onClick={handleCalculate}
                      disabled={pincode.length !== 6}
                    >
                      Calculate Savings <ArrowRight className="ml-2 h-5 w-5" />
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            )}

            {/* Results */}
            {showResults && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-6"
              >
                {/* Required System Size */}
                <Card className="shadow-lg border-border">
                  <CardContent className="pt-6">
                    <h3 className="font-display font-bold text-foreground mb-4 flex items-center gap-2">
                      <Sun className="h-5 w-5 text-accent" /> Required System Size
                    </h3>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="bg-primary/5 rounded-lg p-4 text-center">
                        <div className="text-xs text-muted-foreground mb-1">System Size</div>
                        <div className="text-2xl font-display font-bold text-primary">{systemSize}kW</div>
                      </div>
                      <div className="bg-primary/5 rounded-lg p-4 text-center">
                        <div className="text-xs text-muted-foreground mb-1">Roof Area</div>
                        <div className="text-2xl font-display font-bold text-primary">{roofArea} sq. ft.</div>
                      </div>
                    </div>
                    <div className="mt-4 p-3 rounded-lg bg-muted text-sm text-muted-foreground">
                      Do not have required roof area?{" "}
                      <a
                        href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hi! I need guidance regarding roof area for solar installation.")}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-primary font-medium hover:underline"
                      >
                        Our consultants will guide you, Get in touch
                      </a>
                    </div>
                  </CardContent>
                </Card>

                {/* Your Solar Savings */}
                <Card className="shadow-lg border-border">
                  <CardContent className="pt-6">
                    <h3 className="font-display font-bold text-foreground mb-4">Your Solar Savings</h3>
                    <p className="text-sm text-muted-foreground mb-4">Your savings with Solarbean Energies</p>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="bg-accent/10 border border-accent/20 rounded-lg p-4 text-center">
                        <div className="text-xs text-muted-foreground mb-1">Monthly</div>
                        <div className="text-2xl font-display font-bold text-accent">₹{monthlySavings.toLocaleString()}</div>
                      </div>
                      <div className="bg-accent/10 border border-accent/20 rounded-lg p-4 text-center">
                        <div className="text-xs text-muted-foreground mb-1">Yearly</div>
                        <div className="text-2xl font-display font-bold text-accent">₹{yearlySavings.toLocaleString()}</div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Your Investment */}
                <Card className="shadow-lg border-border">
                  <CardContent className="pt-6">
                    <h3 className="font-display font-bold text-foreground mb-4">Your Investment</h3>
                    <div className="space-y-3">
                      <div className="flex justify-between py-2 border-b border-border">
                        <span className="text-sm text-muted-foreground">Total cost of plant</span>
                        <span className="font-display font-semibold text-foreground">₹{totalCost.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between py-2 border-b border-border">
                        <span className="text-sm text-muted-foreground">Central Subsidy</span>
                        <span className="font-display font-semibold text-primary">-₹{subsidy.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between py-2 border-b border-border">
                        <span className="text-sm font-medium text-foreground">Net Cost</span>
                        <span className="font-display font-bold text-foreground text-lg">₹{netCost.toLocaleString()}</span>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4 mt-4">
                      <div className="bg-primary/5 rounded-lg p-4 text-center">
                        <div className="text-xs text-muted-foreground mb-1">Lifetime Savings</div>
                        <div className="text-xl font-display font-bold text-primary">₹{lifetimeSavings.toLocaleString()}</div>
                      </div>
                      <div className="bg-primary/5 rounded-lg p-4 text-center">
                        <div className="text-xs text-muted-foreground mb-1">Return on Investment</div>
                        <div className="text-xl font-display font-bold text-primary">{roi}% p.a.</div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* EMI Option */}
                <Card className="shadow-lg border-border bg-secondary text-secondary-foreground">
                  <CardContent className="pt-6">
                    <h3 className="font-display font-bold mb-4">Get your solar at ₹0 investment</h3>
                    <div className="space-y-3">
                      <div className="flex justify-between py-2 border-b border-secondary-foreground/10">
                        <span className="text-sm text-secondary-foreground/70">Minimum Down Payment</span>
                        <span className="font-display font-semibold">₹{downPayment.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between py-2 border-b border-secondary-foreground/10">
                        <span className="text-sm text-secondary-foreground/70">Subsidy</span>
                        <span className="font-display font-semibold text-accent">-₹{subsidy.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between py-2 border-b border-secondary-foreground/10">
                        <span className="text-sm text-secondary-foreground/70">Net Down Payment</span>
                        <span className="font-display font-bold text-accent">₹{netDownPayment.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between py-2 border-b border-secondary-foreground/10">
                        <span className="text-sm text-secondary-foreground/70">EMI tenure</span>
                        <span className="font-display font-semibold">{emiTenure} year</span>
                      </div>
                      <div className="flex justify-between py-2">
                        <span className="text-sm text-secondary-foreground/70">EMI</span>
                        <span className="font-display font-bold text-accent text-lg">₹{emi.toLocaleString()}</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Environmental Impact */}
                <Card className="shadow-lg border-border">
                  <CardContent className="pt-6">
                    <h3 className="font-display font-bold text-foreground mb-4 flex items-center gap-2">
                      <Leaf className="h-5 w-5 text-primary" /> Your Solar Saves More Than Money
                    </h3>
                    <div className="grid grid-cols-3 gap-4">
                      <div className="text-center p-4 bg-primary/5 rounded-lg">
                        <Leaf className="h-6 w-6 text-primary mx-auto mb-2" />
                        <div className="text-xs text-muted-foreground mb-1">CO₂ Mitigated</div>
                        <div className="font-display font-bold text-foreground">{co2Mitigated.toLocaleString()} Kg</div>
                      </div>
                      <div className="text-center p-4 bg-primary/5 rounded-lg">
                        <TreePine className="h-6 w-6 text-primary mx-auto mb-2" />
                        <div className="text-xs text-muted-foreground mb-1">Trees Planted</div>
                        <div className="font-display font-bold text-foreground">{treesPlanted}</div>
                      </div>
                      <div className="text-center p-4 bg-primary/5 rounded-lg">
                        <Car className="h-6 w-6 text-primary mx-auto mb-2" />
                        <div className="text-xs text-muted-foreground mb-1">Distance</div>
                        <div className="font-display font-bold text-foreground">{distanceKm.toLocaleString()} Kms</div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* WhatsApp CTA */}
                <a
                  href={`https://wa.me/${WHATSAPP_NUMBER}?text=${whatsappMsg}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Button variant="solar" size="lg" className="w-full gap-2">
                    <MessageCircle className="h-5 w-5" /> Get Free Consultation on WhatsApp
                  </Button>
                </a>
              </motion.div>
            )}
          </div>
        </div>
      </section>

      <Footer />
      <WhatsAppButton />
    </div>
  );
};

export default SolarCalculator;
