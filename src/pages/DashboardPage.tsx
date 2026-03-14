import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Zap, Plus, LayoutGrid, Settings, LogOut, Search,
  FileText, TrendingUp, Users, DollarSign, Map, BarChart3, Download
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { toast } from "sonner";

type Project = {
  id: string;
  name: string;
  market: string;
  budget: string;
  confidence: number;
  status: "draft" | "analyzing" | "complete";
  report?: Report;
};

type Report = {
  summary: string;
  marketSize: string;
  competitors: string[];
  revenueModel: string;
  marketingPlan: string;
  roadmap: string[];
};

const mockReport: Report = {
  summary: "Strong market opportunity with growing demand for AI-powered solutions in the healthcare sector. The B2B SaaS model shows high viability with estimated 18-month path to profitability.",
  marketSize: "$2.4B TAM, $340M SAM, $45M SOM",
  competitors: ["HealthTech Pro", "MedAI Solutions", "CarePoint Analytics", "DigiHealth Hub"],
  revenueModel: "Subscription-based B2B SaaS with tiered pricing. Estimated ARR at Year 2: $1.2M. Unit economics: LTV/CAC ratio of 4.2x.",
  marketingPlan: "Content-led growth targeting healthcare CTOs via LinkedIn and industry conferences. Partner channel with EHR providers. Estimated CAC: $340.",
  roadmap: ["Q1: MVP launch & beta users", "Q2: Paid launch & first 50 customers", "Q3: Series A preparation", "Q4: Platform expansion & API launch"],
};

const DashboardPage = () => {
  const [projects, setProjects] = useState<Project[]>([
    { id: "1", name: "AI SaaS for Healthcare", market: "US Healthcare", budget: "$50,000", confidence: 87, status: "complete", report: mockReport },
    { id: "2", name: "Eco-Friendly Packaging", market: "EU Consumer Goods", budget: "$25,000", confidence: 72, status: "complete", report: mockReport },
  ]);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [showNewForm, setShowNewForm] = useState(false);
  const [newName, setNewName] = useState("");
  const [newMarket, setNewMarket] = useState("");
  const [newBudget, setNewBudget] = useState("");
  const [newIdea, setNewIdea] = useState("");
  const [searchQuery, setSearchQuery] = useState("");

  const handleCreateProject = (e: React.FormEvent) => {
    e.preventDefault();
    const newProject: Project = {
      id: Date.now().toString(),
      name: newName,
      market: newMarket,
      budget: newBudget,
      confidence: 0,
      status: "analyzing",
    };
    setProjects([newProject, ...projects]);
    setShowNewForm(false);
    setNewName("");
    setNewMarket("");
    setNewBudget("");
    setNewIdea("");
    toast.info("Analyzing your business idea...");

    // Simulate AI generation
    setTimeout(() => {
      setProjects((prev) =>
        prev.map((p) =>
          p.id === newProject.id
            ? { ...p, confidence: Math.floor(Math.random() * 30) + 65, status: "complete", report: mockReport }
            : p
        )
      );
      toast.success("Analysis complete!");
    }, 3000);
  };

  const filteredProjects = projects.filter((p) =>
    p.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen flex bg-background">
      {/* Sidebar */}
      <aside className="w-64 bg-sidebar text-sidebar-foreground flex-shrink-0 hidden lg:flex flex-col border-r border-sidebar-border">
        <div className="p-4 flex items-center gap-2 border-b border-sidebar-border">
          <div className="w-7 h-7 rounded-lg gradient-primary flex items-center justify-center">
            <Zap className="w-3.5 h-3.5 text-primary-foreground" />
          </div>
          <span className="text-sm font-bold">Foundry AI</span>
        </div>
        <nav className="flex-1 p-3 space-y-1">
          <button className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm font-medium bg-sidebar-accent text-sidebar-accent-foreground">
            <LayoutGrid className="w-4 h-4" /> Projects
          </button>
          <button className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm text-sidebar-foreground/70 hover:bg-sidebar-accent/50 transition-colors">
            <BarChart3 className="w-4 h-4" /> Analytics
          </button>
          <button className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm text-sidebar-foreground/70 hover:bg-sidebar-accent/50 transition-colors">
            <Settings className="w-4 h-4" /> Settings
          </button>
        </nav>
        <div className="p-3 border-t border-sidebar-border">
          <Link to="/">
            <button className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm text-sidebar-foreground/70 hover:bg-sidebar-accent/50 transition-colors">
              <LogOut className="w-4 h-4" /> Sign out
            </button>
          </Link>
        </div>
      </aside>

      {/* Main content */}
      <main className="flex-1 overflow-auto">
        <AnimatePresence mode="wait">
          {selectedProject ? (
            <ReportView project={selectedProject} onBack={() => setSelectedProject(null)} />
          ) : (
            <motion.div key="grid" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="p-6 lg:p-8">
              {/* Header */}
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
                <div>
                  <h1 className="text-2xl font-extrabold text-foreground">Projects</h1>
                  <p className="text-sm text-muted-foreground">Manage and validate your business ideas</p>
                </div>
                <Button variant="hero" onClick={() => setShowNewForm(true)}>
                  <Plus className="w-4 h-4 mr-1" /> New Project
                </Button>
              </div>

              {/* Search */}
              <div className="relative mb-6 max-w-sm">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  placeholder="Search projects..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-9 bg-card"
                />
              </div>

              {/* New Project Form */}
              <AnimatePresence>
                {showNewForm && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    className="overflow-hidden mb-6"
                  >
                    <div className="rounded-xl bg-card p-6 shadow-card border">
                      <h2 className="text-lg font-bold text-foreground mb-4">New Business Idea</h2>
                      <form onSubmit={handleCreateProject} className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label className="text-sm font-medium text-foreground">Business Name</Label>
                          <Input placeholder="e.g., AI SaaS for Healthcare" value={newName} onChange={(e) => setNewName(e.target.value)} required className="bg-background" />
                        </div>
                        <div className="space-y-2">
                          <Label className="text-sm font-medium text-foreground">Target Market</Label>
                          <Input placeholder="e.g., US Healthcare B2B" value={newMarket} onChange={(e) => setNewMarket(e.target.value)} required className="bg-background" />
                        </div>
                        <div className="space-y-2">
                          <Label className="text-sm font-medium text-foreground">Initial Budget</Label>
                          <Input placeholder="e.g., $15,000" value={newBudget} onChange={(e) => setNewBudget(e.target.value)} required className="bg-background" />
                        </div>
                        <div className="space-y-2 md:col-span-2">
                          <Label className="text-sm font-medium text-foreground">Describe Your Idea</Label>
                          <Textarea placeholder="Describe your business idea, unique value proposition, and goals..." value={newIdea} onChange={(e) => setNewIdea(e.target.value)} required className="bg-background min-h-[80px]" />
                        </div>
                        <div className="md:col-span-2 flex gap-3">
                          <Button type="submit" variant="hero">Generate Analysis</Button>
                          <Button type="button" variant="outline" onClick={() => setShowNewForm(false)}>Cancel</Button>
                        </div>
                      </form>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Project Grid */}
              {filteredProjects.length === 0 ? (
                <div className="text-center py-20">
                  <p className="text-muted-foreground mb-4">No projects yet. Create your first one!</p>
                  <Button variant="hero" onClick={() => setShowNewForm(true)}>
                    <Plus className="w-4 h-4 mr-1" /> New Project
                  </Button>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                  {filteredProjects.map((project, i) => (
                    <motion.div
                      key={project.id}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.05, duration: 0.3 }}
                      className="rounded-xl bg-card p-5 shadow-card hover:shadow-card-hover transition-shadow cursor-pointer border"
                      onClick={() => project.status === "complete" && setSelectedProject(project)}
                    >
                      <div className="flex items-start justify-between mb-3">
                        <h3 className="font-semibold text-sm text-foreground">{project.name}</h3>
                        <span className={`px-2 py-0.5 rounded-full text-[10px] uppercase tracking-wider font-bold ${
                          project.status === "complete" ? "bg-success/10 text-success" :
                          project.status === "analyzing" ? "bg-warning/10 text-warning" :
                          "bg-muted text-muted-foreground"
                        }`}>
                          {project.status === "analyzing" ? "Analyzing..." : project.status}
                        </span>
                      </div>
                      <div className="flex gap-4 text-xs text-muted-foreground mb-3">
                        <span>{project.market}</span>
                        <span>{project.budget}</span>
                      </div>
                      {project.status === "analyzing" ? (
                        <div className="space-y-2">
                          <div className="h-2 bg-muted rounded-full overflow-hidden">
                            <div className="h-full bg-warning/60 rounded-full animate-pulse" style={{ width: '60%' }} />
                          </div>
                          <p className="text-xs text-muted-foreground">AI is analyzing your idea...</p>
                        </div>
                      ) : (
                        <>
                          <div className="flex items-end gap-2 mb-2">
                            <span className="text-xs text-muted-foreground">Confidence</span>
                            <span className="text-xl font-bold font-mono-data text-foreground">{project.confidence}</span>
                          </div>
                          <div className="h-2 bg-muted rounded-full overflow-hidden">
                            <div className="h-full gradient-primary rounded-full transition-all" style={{ width: `${project.confidence}%` }} />
                          </div>
                        </>
                      )}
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

// Report View Component
const ReportView = ({ project, onBack }: { project: Project; onBack: () => void }) => {
  const report = project.report!;

  return (
    <motion.div key="report" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      {/* Sticky header */}
      <div className="sticky top-0 z-10 bg-background/80 backdrop-blur-md border-b px-6 lg:px-8 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Button variant="ghost" size="sm" onClick={onBack}>← Back</Button>
          <h2 className="text-lg font-bold text-foreground">{project.name}</h2>
          <span className="px-2 py-0.5 rounded-full text-[10px] uppercase tracking-wider font-bold bg-success/10 text-success">
            Confidence: {project.confidence}
          </span>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm"><Download className="w-4 h-4 mr-1" /> Export PDF</Button>
          <Button variant="hero" size="sm">Share</Button>
        </div>
      </div>

      <div className="p-6 lg:p-8">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_340px] gap-6">
          {/* Left - Analysis */}
          <motion.div
            initial="hidden"
            animate="visible"
            variants={{ hidden: { opacity: 0 }, visible: { opacity: 1, transition: { staggerChildren: 0.08 } } }}
            className="space-y-5"
          >
            {[
              { icon: FileText, title: "Executive Summary", content: report.summary },
              { icon: TrendingUp, title: "Market Size", content: report.marketSize },
              { icon: Users, title: "Competitors", content: report.competitors.join(" • ") },
              { icon: DollarSign, title: "Revenue Model", content: report.revenueModel },
              { icon: BarChart3, title: "Marketing Plan", content: report.marketingPlan },
            ].map((section) => (
              <motion.div
                key={section.title}
                variants={{ hidden: { opacity: 0, y: 8 }, visible: { opacity: 1, y: 0 } }}
                className="rounded-xl bg-card p-5 shadow-card border"
              >
                <div className="flex items-center gap-2 mb-3">
                  <section.icon className="w-4 h-4 text-primary" />
                  <h3 className="font-bold text-sm text-foreground">{section.title}</h3>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed">{section.content}</p>
              </motion.div>
            ))}
          </motion.div>

          {/* Right - Roadmap */}
          <div className="space-y-5">
            <div className="rounded-xl bg-card p-5 shadow-card border sticky top-24">
              <div className="flex items-center gap-2 mb-4">
                <Map className="w-4 h-4 text-primary" />
                <h3 className="font-bold text-sm text-foreground">Launch Roadmap</h3>
              </div>
              <div className="space-y-4">
                {report.roadmap.map((step, i) => (
                  <div key={i} className="flex gap-3">
                    <div className="flex flex-col items-center">
                      <div className="w-6 h-6 rounded-full gradient-primary flex items-center justify-center text-[10px] font-bold text-primary-foreground">{i + 1}</div>
                      {i < report.roadmap.length - 1 && <div className="w-px flex-1 bg-border mt-1" />}
                    </div>
                    <p className="text-sm text-foreground pb-4">{step}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-xl bg-card p-5 shadow-card border">
              <h3 className="font-bold text-sm text-foreground mb-3">Quick Stats</h3>
              <div className="space-y-3">
                {[
                  { label: "Market", value: project.market },
                  { label: "Budget", value: project.budget },
                  { label: "Confidence", value: `${project.confidence}/100` },
                ].map((stat) => (
                  <div key={stat.label} className="flex items-center justify-between">
                    <span className="text-xs text-muted-foreground">{stat.label}</span>
                    <span className="text-sm font-semibold font-mono-data text-foreground">{stat.value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default DashboardPage;
