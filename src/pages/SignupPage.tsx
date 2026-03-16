import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { PenTool, ArrowRight, CheckCircle } from "lucide-react";
import { toast } from "sonner";

const SignupPage = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      toast.success("Account created! Welcome to CopyForge.");
      window.location.href = "/generator";
    }, 1000);
  };

  return (
    <div className="min-h-screen flex">
      {/* Left Panel - Branding */}
      <div className="hidden lg:flex lg:w-1/2 relative gradient-primary items-center justify-center p-12 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-1/3 right-1/3 w-80 h-80 rounded-full border border-primary-foreground/20" />
          <div className="absolute bottom-1/3 left-1/3 w-48 h-48 rounded-full border border-primary-foreground/15" />
        </div>
        <div className="relative z-10 max-w-md text-primary-foreground">
          <h2 className="text-3xl font-extrabold mb-6 leading-tight">Start generating website copy today</h2>
          <ul className="space-y-4">
            {[
              "3 free projects to get started",
              "Professional copy in 60 seconds",
              "Built for salons, cafes, clinics & more",
              "Export-ready for any website builder",
            ].map((item) => (
              <li key={item} className="flex items-center gap-3 text-primary-foreground/80">
                <span className="w-6 h-6 rounded-full bg-primary-foreground/15 flex items-center justify-center flex-shrink-0">
                  <CheckCircle className="w-3.5 h-3.5 text-primary-foreground" />
                </span>
                <span className="text-sm">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Right Panel - Form */}
      <div className="flex-1 flex items-center justify-center bg-background px-6 py-12">
        <div className="w-full max-w-sm">
          <div className="text-center mb-10">
            <Link to="/" className="inline-flex items-center gap-2.5 mb-8">
              <div className="w-9 h-9 rounded-xl gradient-primary flex items-center justify-center shadow-glow">
                <PenTool className="w-4 h-4 text-primary-foreground" />
              </div>
              <span className="text-lg font-extrabold text-foreground">CopyForge</span>
            </Link>
            <h1 className="text-2xl font-extrabold text-foreground">Create your account</h1>
            <p className="text-sm text-muted-foreground mt-1.5">Start generating website copy in seconds</p>
          </div>

          <form onSubmit={handleSignup} className="space-y-5">
            <div className="space-y-2">
              <Label htmlFor="name" className="text-sm font-semibold text-foreground">Full name</Label>
              <Input id="name" placeholder="Jane Doe" value={name} onChange={(e) => setName(e.target.value)} required className="h-11 bg-card" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email" className="text-sm font-semibold text-foreground">Email</Label>
              <Input id="email" type="email" placeholder="you@agency.com" value={email} onChange={(e) => setEmail(e.target.value)} required className="h-11 bg-card" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password" className="text-sm font-semibold text-foreground">Password</Label>
              <Input id="password" type="password" placeholder="Min. 8 characters" value={password} onChange={(e) => setPassword(e.target.value)} required className="h-11 bg-card" />
            </div>
            <Button type="submit" variant="hero" className="w-full h-11 shadow-glow" disabled={loading}>
              {loading ? "Creating account..." : "Create account"} <ArrowRight className="w-4 h-4 ml-1" />
            </Button>
          </form>

          <p className="text-center text-sm text-muted-foreground mt-8">
            Already have an account?{" "}
            <Link to="/login" className="text-primary font-semibold hover:underline">Sign in</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default SignupPage;
