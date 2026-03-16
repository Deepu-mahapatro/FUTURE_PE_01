import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { PenTool, ArrowRight, Sparkles } from "lucide-react";
import { toast } from "sonner";

const LoginPage = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      toast.success("Welcome back!");
      window.location.href = "/dashboard";
    }, 1000);
  };

  return (
    <div className="min-h-screen flex">
      {/* Left Panel - Branding */}
      <div className="hidden lg:flex lg:w-1/2 relative gradient-primary items-center justify-center p-12 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-1/4 left-1/4 w-64 h-64 rounded-full border border-primary-foreground/20" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full border border-primary-foreground/10" />
        </div>
        <div className="relative z-10 max-w-md text-primary-foreground">
          <div className="w-14 h-14 rounded-2xl bg-primary-foreground/15 flex items-center justify-center mb-8 backdrop-blur-sm">
            <Sparkles className="w-7 h-7 text-primary-foreground" />
          </div>
          <h2 className="text-3xl font-extrabold mb-4 leading-tight">Generate professional website copy in seconds</h2>
          <p className="text-primary-foreground/70 text-lg leading-relaxed">
            Join thousands of freelancers and agencies using CopyForge to create website copy for local businesses.
          </p>
          <div className="mt-10 flex items-center gap-4">
            <div className="flex -space-x-2">
              {["PS", "RM", "SW"].map((a) => (
                <div key={a} className="w-9 h-9 rounded-full bg-primary-foreground/20 border-2 border-primary flex items-center justify-center text-xs font-bold text-primary-foreground backdrop-blur-sm">{a}</div>
              ))}
            </div>
            <p className="text-sm text-primary-foreground/70">2,000+ users generating copy</p>
          </div>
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
            <h1 className="text-2xl font-extrabold text-foreground">Welcome back</h1>
            <p className="text-sm text-muted-foreground mt-1.5">Sign in to manage your copy projects</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-5">
            <div className="space-y-2">
              <Label htmlFor="email" className="text-sm font-semibold text-foreground">Email</Label>
              <Input id="email" type="email" placeholder="you@agency.com" value={email} onChange={(e) => setEmail(e.target.value)} required className="h-11 bg-card" />
            </div>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Label htmlFor="password" className="text-sm font-semibold text-foreground">Password</Label>
                <Link to="/forgot-password" className="text-xs text-primary font-medium hover:underline">Forgot password?</Link>
              </div>
              <Input id="password" type="password" placeholder="••••••••" value={password} onChange={(e) => setPassword(e.target.value)} required className="h-11 bg-card" />
            </div>
            <Button type="submit" variant="hero" className="w-full h-11 shadow-glow" disabled={loading}>
              {loading ? "Signing in..." : "Sign in"} <ArrowRight className="w-4 h-4 ml-1" />
            </Button>
          </form>

          <p className="text-center text-sm text-muted-foreground mt-8">
            Don't have an account?{" "}
            <Link to="/signup" className="text-primary font-semibold hover:underline">Sign up free</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
