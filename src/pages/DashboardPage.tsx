import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  PenTool, Plus, LayoutGrid, Settings, LogOut, Search,
  FileText, Clock, Copy, Trash2, ExternalLink, Sparkles
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { toast } from "sonner";
import type { CopyProject } from "@/lib/copy-types";

const mockProjects: CopyProject[] = [
  {
    id: "1",
    input: {
      businessName: "Glow Beauty Studio",
      businessType: "salon",
      location: "Mumbai, Andheri West",
      targetCustomers: "Young professionals aged 25-40",
      keyServices: "Haircut, Hair Color, Facial, Bridal Makeup",
      uniqueSellingPoints: "Organic products, 10+ years experience",
      tone: "friendly",
    },
    copy: {
      headline: "Welcome to Glow Beauty Studio — Where Every Visit Feels Special",
      subheadline: "Serving young professionals in Mumbai, Andheri West with warm and welcoming care.",
      introParagraph: "At Glow Beauty Studio, we believe every client deserves a personalized experience...",
      trustElements: "✨ Organic products • 10+ years experience • Located in Mumbai, Andheri West",
      services: [
        { title: "Haircut", description: "Expert haircuts designed for your style.", benefits: "Professional results", whyChoose: "Award-winning stylists" },
        { title: "Hair Color", description: "Premium coloring with organic products.", benefits: "Long-lasting color", whyChoose: "Organic, safe products" },
      ],
      ctas: ["📞 Book your appointment today!", "🎉 Get a special welcome offer!"],
    },
    status: "complete",
    createdAt: "2026-03-12T10:00:00Z",
    updatedAt: "2026-03-12T10:02:00Z",
  },
  {
    id: "2",
    input: {
      businessName: "Dr. Patel's Dental Clinic",
      businessType: "clinic",
      location: "Bangalore, Koramangala",
      targetCustomers: "Families and working professionals",
      keyServices: "General Dentistry, Cosmetic Dentistry, Orthodontics",
      uniqueSellingPoints: "15+ years experience, Latest technology",
      tone: "professional",
    },
    copy: {
      headline: "Dr. Patel's Dental Clinic — Trusted Excellence in Bangalore",
      subheadline: "Providing families with premium dental solutions backed by 15+ years of expertise.",
      introParagraph: "Dr. Patel's Dental Clinic is a leading provider of dental services in Koramangala...",
      trustElements: "🏆 15+ years experience | Latest technology | Serving Bangalore",
      services: [
        { title: "General Dentistry", description: "Comprehensive dental care for the whole family.", benefits: "Preventive care", whyChoose: "Experienced team" },
      ],
      ctas: ["📋 Schedule your consultation today."],
    },
    status: "complete",
    createdAt: "2026-03-11T14:00:00Z",
    updatedAt: "2026-03-11T14:03:00Z",
  },
];

const DashboardPage = () => {
  const [projects, setProjects] = useState<CopyProject[]>(mockProjects);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedProject, setSelectedProject] = useState<CopyProject | null>(null);

  const filteredProjects = projects.filter((p) =>
    p.input.businessName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    p.input.businessType.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleDelete = (id: string) => {
    setProjects((prev) => prev.filter((p) => p.id !== id));
    toast.success("Project deleted.");
  };

  const handleCopyAll = (project: CopyProject) => {
    if (!project.copy) return;
    const c = project.copy;
    const text = `# ${c.headline}\n## ${c.subheadline}\n\n${c.introParagraph}\n\n${c.trustElements}\n\n${c.services.map((s) => `### ${s.title}\n${s.description}`).join("\n\n")}\n\n${c.ctas.join("\n")}`;
    navigator.clipboard.writeText(text);
    toast.success("All copy copied to clipboard!");
  };

  return (
    <div className="min-h-screen flex bg-background">
      {/* Sidebar */}
      <aside className="w-64 bg-sidebar text-sidebar-foreground flex-shrink-0 hidden lg:flex flex-col border-r border-sidebar-border">
        <div className="p-5 flex items-center gap-2.5 border-b border-sidebar-border">
          <Link to="/" className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl gradient-primary flex items-center justify-center">
              <PenTool className="w-3.5 h-3.5 text-primary-foreground" />
            </div>
            <span className="text-sm font-extrabold">CopyForge</span>
          </Link>
        </div>
        <nav className="flex-1 p-3 space-y-1">
          <button className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-semibold bg-sidebar-accent text-sidebar-accent-foreground transition-colors">
            <LayoutGrid className="w-4 h-4" /> Projects
          </button>
          <Link to="/generator">
            <button className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm text-sidebar-foreground/60 hover:bg-sidebar-accent/50 hover:text-sidebar-foreground transition-colors">
              <Sparkles className="w-4 h-4" /> Generator
            </button>
          </Link>
          <button className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm text-sidebar-foreground/60 hover:bg-sidebar-accent/50 hover:text-sidebar-foreground transition-colors">
            <Settings className="w-4 h-4" /> Settings
          </button>
        </nav>
        <div className="p-3 border-t border-sidebar-border">
          <Link to="/">
            <button className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm text-sidebar-foreground/60 hover:bg-sidebar-accent/50 hover:text-sidebar-foreground transition-colors">
              <LogOut className="w-4 h-4" /> Sign out
            </button>
          </Link>
        </div>
      </aside>

      {/* Main content */}
      <main className="flex-1 overflow-auto">
        <AnimatePresence mode="wait">
          {selectedProject ? (
            <ProjectDetail project={selectedProject} onBack={() => setSelectedProject(null)} onCopyAll={handleCopyAll} />
          ) : (
            <motion.div key="list" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="p-7 lg:p-10">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-10">
                <div>
                  <h1 className="text-2xl font-extrabold text-foreground">Copy Projects</h1>
                  <p className="text-sm text-muted-foreground mt-1">Manage website copy for your business clients</p>
                </div>
                <Link to="/generator">
                  <Button variant="hero" className="shadow-glow gap-1.5">
                    <Plus className="w-4 h-4" /> New Copy Project
                  </Button>
                </Link>
              </div>

              <div className="relative mb-8 max-w-sm">
                <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  placeholder="Search by name or type..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 h-11 bg-card"
                />
              </div>

              {filteredProjects.length === 0 ? (
                <div className="text-center py-24">
                  <div className="w-20 h-20 rounded-2xl gradient-surface flex items-center justify-center mx-auto mb-6">
                    <FileText className="w-9 h-9 text-primary/30" />
                  </div>
                  <p className="text-lg font-semibold text-foreground mb-2">No copy projects yet</p>
                  <p className="text-muted-foreground mb-6">Create your first project to get started</p>
                  <Link to="/generator">
                    <Button variant="hero" className="shadow-glow gap-1.5">
                      <Plus className="w-4 h-4" /> Create Your First Copy
                    </Button>
                  </Link>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
                  {filteredProjects.map((project, i) => (
                    <motion.div
                      key={project.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.05, duration: 0.3 }}
                      className="rounded-2xl bg-card p-6 shadow-card hover:shadow-elevated transition-all duration-300 border hover:border-primary/10 cursor-pointer group"
                      onClick={() => setSelectedProject(project)}
                    >
                      <div className="flex items-start justify-between mb-4">
                        <div>
                          <h3 className="font-bold text-foreground">{project.input.businessName}</h3>
                          <p className="text-xs text-muted-foreground capitalize mt-0.5">{project.input.businessType} · {project.input.location}</p>
                        </div>
                        <span className={`px-2.5 py-1 rounded-full text-[10px] uppercase tracking-wider font-bold ${
                          project.status === "complete" ? "bg-success/10 text-success" : "bg-warning/10 text-warning"
                        }`}>
                          {project.status}
                        </span>
                      </div>

                      {project.copy && (
                        <p className="text-sm text-muted-foreground line-clamp-2 mb-4 leading-relaxed">{project.copy.headline}</p>
                      )}

                      <div className="flex items-center justify-between text-xs text-muted-foreground pt-3 border-t">
                        <span className="flex items-center gap-1.5">
                          <Clock className="w-3 h-3" />
                          {new Date(project.createdAt).toLocaleDateString()}
                        </span>
                        <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                          <button
                            className="p-1.5 rounded-lg hover:bg-accent hover:text-primary transition-colors"
                            onClick={(e) => { e.stopPropagation(); handleCopyAll(project); }}
                            title="Copy all"
                          >
                            <Copy className="w-3.5 h-3.5" />
                          </button>
                          <button
                            className="p-1.5 rounded-lg hover:bg-destructive/10 hover:text-destructive transition-colors"
                            onClick={(e) => { e.stopPropagation(); handleDelete(project.id); }}
                            title="Delete"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
};

const ProjectDetail = ({
  project,
  onBack,
  onCopyAll,
}: {
  project: CopyProject;
  onBack: () => void;
  onCopyAll: (p: CopyProject) => void;
}) => {
  const c = project.copy;
  if (!c) return null;

  const handleCopyField = (text: string) => {
    navigator.clipboard.writeText(text);
    toast.success("Copied!");
  };

  return (
    <motion.div key="detail" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      <div className="sticky top-0 z-10 glass border-b px-7 lg:px-10 py-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <Button variant="ghost" size="sm" onClick={onBack}>← Back</Button>
          <div className="w-px h-5 bg-border" />
          <h2 className="text-lg font-bold text-foreground">{project.input.businessName}</h2>
          <span className="px-2.5 py-1 rounded-full text-[10px] uppercase tracking-wider font-bold bg-primary/10 text-primary capitalize">
            {project.input.businessType}
          </span>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" onClick={() => onCopyAll(project)} className="gap-1.5">
            <Copy className="w-4 h-4" /> Copy All
          </Button>
          <Link to="/generator">
            <Button variant="hero" size="sm" className="gap-1.5 shadow-glow">
              <ExternalLink className="w-4 h-4" /> Edit in Generator
            </Button>
          </Link>
        </div>
      </div>

      <div className="p-7 lg:p-10 max-w-4xl space-y-4">
        {[
          { label: "Homepage Headline", content: c.headline, large: true },
          { label: "Subheadline", content: c.subheadline },
          { label: "Introduction", content: c.introParagraph },
          { label: "Trust & Credibility", content: c.trustElements },
        ].map((section) => (
          <div key={section.label} className="rounded-2xl bg-card p-6 shadow-card border group hover:shadow-card-hover transition-all duration-200">
            <div className="flex items-center justify-between mb-3">
              <p className="text-xs font-bold uppercase tracking-wider text-primary">{section.label}</p>
              <Button variant="ghost" size="sm" className="h-7 text-xs gap-1 opacity-0 group-hover:opacity-100 transition-opacity" onClick={() => handleCopyField(section.content)}>
                <Copy className="w-3 h-3" /> Copy
              </Button>
            </div>
            <p className={`text-foreground leading-relaxed ${section.large ? "text-xl font-bold" : "text-sm"}`}>{section.content}</p>
          </div>
        ))}

        <div className="rounded-2xl bg-card p-6 shadow-card border">
          <p className="text-xs font-bold uppercase tracking-wider text-primary mb-4">Services</p>
          <div className="space-y-3">
            {c.services.map((s, i) => (
              <div key={i} className="rounded-xl border bg-background/50 p-5">
                <h4 className="font-bold text-sm text-foreground mb-1.5">{s.title}</h4>
                <p className="text-sm text-muted-foreground leading-relaxed">{s.description}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-2xl bg-card p-6 shadow-card border">
          <p className="text-xs font-bold uppercase tracking-wider text-primary mb-4">Call to Action</p>
          <div className="space-y-3">
            {c.ctas.map((cta, i) => (
              <div key={i} className="rounded-xl border bg-background/50 p-4">
                <p className="text-sm text-foreground">{cta}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default DashboardPage;
