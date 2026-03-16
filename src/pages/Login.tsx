import { useState } from "react";
import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { User, ShieldCheck, ArrowLeft, Mail, Lock, Phone } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "sonner";
import logo from "@/assets/logo.png";

const Login = () => {
  const navigate = useNavigate();
  const [mode, setMode] = useState<"login" | "signup">("login");
  const [role, setRole] = useState<"customer" | "admin">("customer");
  const [form, setForm] = useState({ name: "", email: "", phone: "", password: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.email || !form.password) {
      toast.error("Please fill in all required fields");
      return;
    }
    if (mode === "signup" && !form.name) {
      toast.error("Please enter your name");
      return;
    }

    // Store in localStorage for now
    if (mode === "signup") {
      const users = JSON.parse(localStorage.getItem("solarbean_users") || "[]");
      const exists = users.find((u: any) => u.email === form.email);
      if (exists) {
        toast.error("Account already exists. Please login.");
        return;
      }
      users.push({ ...form, role });
      localStorage.setItem("solarbean_users", JSON.stringify(users));
      toast.success("Account created successfully!");
    }

    // Login logic
    const users = JSON.parse(localStorage.getItem("solarbean_users") || "[]");
    const user = users.find((u: any) => u.email === form.email && u.password === form.password);

    if (mode === "login" && !user) {
      toast.error("Invalid credentials");
      return;
    }

    const loggedUser = mode === "signup" ? { ...form, role } : user;
    localStorage.setItem("solarbean_current_user", JSON.stringify(loggedUser));

    if (loggedUser.role === "admin") {
      navigate("/admin");
    } else {
      navigate("/");
    }
    toast.success(`Welcome${loggedUser.name ? `, ${loggedUser.name}` : ""}!`);
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center px-4 py-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md"
      >
        <div className="text-center mb-8">
          <Link to="/" className="inline-flex items-center gap-2 mb-6">
            <img src={logo} alt="Solarbean Energies" className="h-10 w-auto" />
          </Link>
          <h1 className="text-2xl font-display font-bold text-foreground">
            {mode === "login" ? "Welcome Back" : "Create Account"}
          </h1>
          <p className="text-muted-foreground mt-1">
            {mode === "login" ? "Sign in to your account" : "Join Solarbean Energies"}
          </p>
        </div>

        <Card className="border-border shadow-xl">
          <CardContent className="pt-6">
            {/* Role Selection */}
            <div className="mb-6">
              <p className="text-sm font-medium text-foreground mb-3">I am a</p>
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setRole("customer")}
                  className={`flex items-center gap-3 p-3 rounded-lg border-2 transition-all ${
                    role === "customer"
                      ? "border-primary bg-primary/5"
                      : "border-border hover:border-primary/30"
                  }`}
                >
                  <User className={`h-5 w-5 ${role === "customer" ? "text-primary" : "text-muted-foreground"}`} />
                  <span className={`text-sm font-medium ${role === "customer" ? "text-primary" : "text-foreground"}`}>Customer</span>
                </button>
                <button
                  type="button"
                  onClick={() => setRole("admin")}
                  className={`flex items-center gap-3 p-3 rounded-lg border-2 transition-all ${
                    role === "admin"
                      ? "border-primary bg-primary/5"
                      : "border-border hover:border-primary/30"
                  }`}
                >
                  <ShieldCheck className={`h-5 w-5 ${role === "admin" ? "text-primary" : "text-muted-foreground"}`} />
                  <span className={`text-sm font-medium ${role === "admin" ? "text-primary" : "text-foreground"}`}>Admin</span>
                </button>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              {mode === "signup" && (
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Full Name *"
                    className="pl-10"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                  />
                </div>
              )}
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  type="email"
                  placeholder="Email Address *"
                  className="pl-10"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                />
              </div>
              {mode === "signup" && (
                <div className="relative">
                  <Phone className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Phone Number"
                    className="pl-10"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  />
                </div>
              )}
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  type="password"
                  placeholder="Password *"
                  className="pl-10"
                  value={form.password}
                  onChange={(e) => setForm({ ...form, password: e.target.value })}
                />
              </div>
              <Button variant="solar" size="lg" type="submit" className="w-full">
                {mode === "login" ? "Sign In" : "Create Account"}
              </Button>
            </form>

            <div className="mt-4 text-center">
              <button
                type="button"
                onClick={() => setMode(mode === "login" ? "signup" : "login")}
                className="text-sm text-primary hover:underline"
              >
                {mode === "login" ? "Don't have an account? Sign Up" : "Already have an account? Sign In"}
              </button>
            </div>
          </CardContent>
        </Card>

        <div className="text-center mt-4">
          <Link to="/" className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-primary">
            <ArrowLeft className="h-4 w-4" /> Back to Home
          </Link>
        </div>
      </motion.div>
    </div>
  );
};

export default Login;
