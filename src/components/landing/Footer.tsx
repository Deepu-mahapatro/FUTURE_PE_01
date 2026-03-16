import { Link } from "react-router-dom";
import { PenTool } from "lucide-react";

const Footer = () => {
  return (
    <footer className="border-t bg-background py-14 lg:py-16">
      <div className="container mx-auto px-4 lg:px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 mb-12">
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-8 h-8 rounded-xl gradient-primary flex items-center justify-center">
                <PenTool className="w-4 h-4 text-primary-foreground" />
              </div>
              <span className="text-base font-extrabold text-foreground">CopyForge</span>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">
              AI-powered website copy generator built for local businesses, freelancers, and web agencies.
            </p>
          </div>
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-foreground mb-4">Product</h4>
            <ul className="space-y-2.5 text-sm text-muted-foreground">
              <li><Link to="/generator" className="hover:text-foreground transition-colors">Generator</Link></li>
              <li><Link to="/dashboard" className="hover:text-foreground transition-colors">Dashboard</Link></li>
              <li><a href="#pricing" className="hover:text-foreground transition-colors">Pricing</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-foreground mb-4">Use Cases</h4>
            <ul className="space-y-2.5 text-sm text-muted-foreground">
              <li>Salon Websites</li>
              <li>Clinic Websites</li>
              <li>Cafe & Restaurant</li>
              <li>Agency Portfolios</li>
            </ul>
          </div>
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-foreground mb-4">Legal</h4>
            <ul className="space-y-2.5 text-sm text-muted-foreground">
              <li><a href="#" className="hover:text-foreground transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-foreground transition-colors">Terms of Service</a></li>
              <li><a href="#" className="hover:text-foreground transition-colors">Contact</a></li>
            </ul>
          </div>
        </div>
        <div className="border-t pt-7 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-muted-foreground">&copy; {new Date().getFullYear()} CopyForge. All rights reserved.</p>
          <p className="text-xs text-muted-foreground">Built with ❤️ for local businesses</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
