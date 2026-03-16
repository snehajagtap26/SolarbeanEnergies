import { useState } from "react";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Send, MapPin, Phone, Mail, Home, Building2 } from "lucide-react";
import { toast } from "sonner";

export interface ConsultationSubmission {
  id: string;
  name: string;
  email: string;
  phone: string;
  solutionType: string;
  gridType: string;
  message: string;
  status: "new" | "contacted" | "closed";
  createdAt: string;
  // Residential fields
  monthlyBill?: string;
  pincode?: string;
  city?: string;
  // Commercial fields
  companyName?: string;
  companyPincode?: string;
  avgMonthlyBill?: string;
}

const STORAGE_KEY = "solarstream_submissions";

export const getSubmissions = (): ConsultationSubmission[] => {
  const data = localStorage.getItem(STORAGE_KEY);
  return data ? JSON.parse(data) : [];
};

export const saveSubmission = (sub: ConsultationSubmission) => {
  const subs = getSubmissions();
  subs.push(sub);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(subs));
};

export const updateSubmissionStatus = (id: string, status: ConsultationSubmission["status"]) => {
  const subs = getSubmissions();
  const updated = subs.map((s) => (s.id === id ? { ...s, status } : s));
  localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
};

const billOptions = [
  "Less than ₹1500",
  "₹1500 - ₹2500",
  "₹2500 - ₹4000",
  "₹4000 - ₹8000",
  "More than ₹8000",
];

const ContactSection = () => {
  const [solutionType, setSolutionType] = useState<"residential" | "commercial">("residential");
  const [resForm, setResForm] = useState({
    name: "",
    phone: "",
    monthlyBill: "",
    pincode: "",
    city: "",
  });
  const [comForm, setComForm] = useState({
    name: "",
    companyName: "",
    phone: "",
    city: "",
    companyPincode: "",
    avgMonthlyBill: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (solutionType === "residential") {
      if (!resForm.name || !resForm.phone || !resForm.monthlyBill) {
        toast.error("Please fill in all required fields");
        return;
      }
      const submission: ConsultationSubmission = {
        id: crypto.randomUUID(),
        name: resForm.name,
        email: "",
        phone: resForm.phone,
        solutionType: "residential",
        gridType: "",
        message: "",
        status: "new",
        createdAt: new Date().toISOString(),
        monthlyBill: resForm.monthlyBill,
        pincode: resForm.pincode,
        city: resForm.city,
      };
      saveSubmission(submission);
    } else {
      if (!comForm.name || !comForm.companyName || !comForm.phone) {
        toast.error("Please fill in all required fields");
        return;
      }
      const submission: ConsultationSubmission = {
        id: crypto.randomUUID(),
        name: comForm.name,
        email: "",
        phone: comForm.phone,
        solutionType: "commercial",
        gridType: "",
        message: "",
        status: "new",
        createdAt: new Date().toISOString(),
        companyName: comForm.companyName,
        city: comForm.city,
        companyPincode: comForm.companyPincode,
        avgMonthlyBill: comForm.avgMonthlyBill,
      };
      saveSubmission(submission);
    }

    toast.success("Consultation request submitted! We'll contact you soon.");
    setResForm({ name: "", phone: "", monthlyBill: "", pincode: "", city: "" });
    setComForm({ name: "", companyName: "", phone: "", city: "", companyPincode: "", avgMonthlyBill: "" });
  };

  return (
    <section id="contact" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-4">Book a Free Consultation</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Share your requirements and our solar experts will get back to you within 24 hours.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {/* Contact Info */}
          <div className="space-y-6">
            {[
              { icon: MapPin, label: "Visit Us", value: "Pune, Maharashtra" },
              { icon: Phone, label: "Call Us", value: "+91 96232 44458" },
              { icon: Mail, label: "Email Us", value: "Solarbeanenergies@gmail.com" },
            ].map((c) => (
              <div key={c.label} className="flex items-start gap-4">
                <div className="p-2 rounded-lg bg-primary/10">
                  <c.icon className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="font-display font-semibold text-foreground">{c.label}</p>
                  <p className="text-sm text-muted-foreground">{c.value}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Form */}
          <div className="lg:col-span-2">
            <Card className="border-border shadow-lg">
              <CardContent className="pt-6">
                {/* Solution Type Toggle */}
                <div className="grid grid-cols-2 gap-3 mb-6">
                  <button
                    type="button"
                    onClick={() => setSolutionType("residential")}
                    className={`flex items-center justify-center gap-2 p-3 rounded-lg border-2 transition-all ${
                      solutionType === "residential"
                        ? "border-primary bg-primary/5"
                        : "border-border hover:border-primary/30"
                    }`}
                  >
                    <Home className={`h-5 w-5 ${solutionType === "residential" ? "text-primary" : "text-muted-foreground"}`} />
                    <span className={`text-sm font-medium ${solutionType === "residential" ? "text-primary" : "text-foreground"}`}>Residential</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setSolutionType("commercial")}
                    className={`flex items-center justify-center gap-2 p-3 rounded-lg border-2 transition-all ${
                      solutionType === "commercial"
                        ? "border-primary bg-primary/5"
                        : "border-border hover:border-primary/30"
                    }`}
                  >
                    <Building2 className={`h-5 w-5 ${solutionType === "commercial" ? "text-primary" : "text-muted-foreground"}`} />
                    <span className={`text-sm font-medium ${solutionType === "commercial" ? "text-primary" : "text-foreground"}`}>Commercial</span>
                  </button>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                  {solutionType === "residential" ? (
                    <>
                      <Input
                        placeholder="Your Name *"
                        value={resForm.name}
                        onChange={(e) => setResForm({ ...resForm, name: e.target.value })}
                      />
                      <Input
                        placeholder="WhatsApp Number *"
                        value={resForm.phone}
                        onChange={(e) => setResForm({ ...resForm, phone: e.target.value })}
                      />
                      <Select value={resForm.monthlyBill} onValueChange={(v) => setResForm({ ...resForm, monthlyBill: v })}>
                        <SelectTrigger><SelectValue placeholder="Monthly Electricity Bill *" /></SelectTrigger>
                        <SelectContent>
                          {billOptions.map((opt) => (
                            <SelectItem key={opt} value={opt}>{opt}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <div className="grid sm:grid-cols-2 gap-4">
                        <Input
                          placeholder="Pin Code"
                          value={resForm.pincode}
                          onChange={(e) => setResForm({ ...resForm, pincode: e.target.value.replace(/\D/g, "").slice(0, 6) })}
                          maxLength={6}
                        />
                        <Input
                          placeholder="City"
                          value={resForm.city}
                          onChange={(e) => setResForm({ ...resForm, city: e.target.value })}
                        />
                      </div>
                    </>
                  ) : (
                    <>
                      <div className="grid sm:grid-cols-2 gap-4">
                        <Input
                          placeholder="Name *"
                          value={comForm.name}
                          onChange={(e) => setComForm({ ...comForm, name: e.target.value })}
                        />
                        <Input
                          placeholder="Company Name *"
                          value={comForm.companyName}
                          onChange={(e) => setComForm({ ...comForm, companyName: e.target.value })}
                        />
                      </div>
                      <Input
                        placeholder="WhatsApp Number *"
                        value={comForm.phone}
                        onChange={(e) => setComForm({ ...comForm, phone: e.target.value })}
                      />
                      <div className="grid sm:grid-cols-2 gap-4">
                        <Input
                          placeholder="City"
                          value={comForm.city}
                          onChange={(e) => setComForm({ ...comForm, city: e.target.value })}
                        />
                        <Input
                          placeholder="Company Pin Code"
                          value={comForm.companyPincode}
                          onChange={(e) => setComForm({ ...comForm, companyPincode: e.target.value.replace(/\D/g, "").slice(0, 6) })}
                          maxLength={6}
                        />
                      </div>
                      <Input
                        placeholder="Average Monthly Bill"
                        value={comForm.avgMonthlyBill}
                        onChange={(e) => setComForm({ ...comForm, avgMonthlyBill: e.target.value })}
                      />
                    </>
                  )}
                  <Button variant="solar" size="lg" type="submit" className="w-full">
                    <Send className="mr-2 h-4 w-4" /> Submit Consultation Request
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
