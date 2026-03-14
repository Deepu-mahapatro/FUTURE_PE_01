import { Link } from "react-router-dom";
import { PenTool } from "lucide-react";

const Footer = () => {
  return (
    <footer className="border-t bg-card py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-10">
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-7 h-7 rounded-lg gradient-primary flex items-center justify-center">
                <PenTool className="w-3.5 h-3.5 text-primary-foreground" />
              </div>
              <span className="text-base font-extrabold text-foreground">CopyForge</span>
            </div>
            <p className="text-xs text-muted-foreground leading-relaxed">
              AI-powered website copy generator built specifically for local businesses, freelancers, and web agencies.
            </p>
          </div>
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-foreground mb-3">Product</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link to="/generator" className="hover:text-foreground transition-colors">Generator</Link></li>
              <li><Link to="/dashboard" className="hover:text-foreground transition-colors">Dashboard</Link></li>
              <li><a href="#pricing" className="hover:text-foreground transition-colors">Pricing</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-foreground mb-3">Use Cases</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><span className="hover:text-foreground transition-colors cursor-default">Salon Websites</span></li>
              <li><span className="hover:text-foreground transition-colors cursor-default">Clinic Websites</span></li>
              <li><span className="hover:text-foreground transition-colors cursor-default">Cafe & Restaurant</span></li>
            </ul>
          </div>
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-foreground mb-3">Legal</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><a href="#" className="hover:text-foreground transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-foreground transition-colors">Terms of Service</a></li>
              <li><a href="#" className="hover:text-foreground transition-colors">Contact</a></li>
            </ul>
          </div>
        </div>
        <div className="border-t pt-6 text-center">
          <p className="text-xs text-muted-foreground">&copy; {new Date().getFullYear()} CopyForge. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
