import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { PenTool, Sparkles, Copy, Check, RefreshCw, Download, LayoutGrid } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { toast } from "sonner";
import {
  type BusinessInput,
  type GeneratedCopy,
  type BusinessType,
  type ToneType,
  BUSINESS_TYPES,
  getToneForType,
} from "@/lib/copy-types";
import { generateMockCopy } from "@/lib/copy-generator";

const GeneratorPage = () => {
  const [input, setInput] = useState<BusinessInput>({
    businessName: "",
    businessType: "salon",
    location: "",
    targetCustomers: "",
    keyServices: "",
    uniqueSellingPoints: "",
    tone: "friendly",
  });
  const [copy, setCopy] = useState<GeneratedCopy | null>(null);
  const [generating, setGenerating] = useState(false);
  const [copiedField, setCopiedField] = useState<string | null>(null);

  const handleTypeChange = (val: BusinessType) => {
    setInput((prev) => ({ ...prev, businessType: val, tone: getToneForType(val) }));
  };

  const handleGenerate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.businessName || !input.location || !input.keyServices) {
      toast.error("Please fill in all required fields.");
      return;
    }
    setGenerating(true);
    setCopy(null);

    setTimeout(() => {
      const result = generateMockCopy(input);
      setCopy(result);
      setGenerating(false);
      toast.success("Website copy generated successfully!");
    }, 2000);
  };

  const handleCopy = (text: string, field: string) => {
    navigator.clipboard.writeText(text);
    setCopiedField(field);
    toast.success("Copied to clipboard!");
    setTimeout(() => setCopiedField(null), 2000);
  };

  const handleCopyAll = () => {
    if (!copy) return;
    const allText = [
      `# ${copy.headline}`,
      `## ${copy.subheadline}`,
      "",
      copy.introParagraph,
      "",
      `### Trust & Credibility`,
      copy.trustElements,
      "",
      `### Services`,
      ...copy.services.map(
        (s) => `#### ${s.title}\n${s.description}\n\n**Benefits:** ${s.benefits}\n\n**Why Choose Us:** ${s.whyChoose}`
      ),
      "",
      `### Call to Action`,
      ...copy.ctas.map((c) => `- ${c}`),
    ].join("\n");
    navigator.clipboard.writeText(allText);
    toast.success("All copy exported to clipboard as Markdown!");
  };

  const handleExportMarkdown = () => {
    if (!copy) return;
    const md = [
      `# ${copy.headline}`,
      `## ${copy.subheadline}`,
      "",
      copy.introParagraph,
      "",
      `---`,
      "",
      `## Trust & Credibility`,
      copy.trustElements,
      "",
      `---`,
      "",
      `## Our Services`,
      "",
      ...copy.services.map(
        (s) =>
          `### ${s.title}\n\n${s.description}\n\n**Key Benefits:** ${s.benefits}\n\n**Why Choose Us:** ${s.whyChoose}\n`
      ),
      `---`,
      "",
      `## Take Action`,
      "",
      ...copy.ctas.map((c) => `> ${c}`),
    ].join("\n");
    const blob = new Blob([md], { type: "text/markdown" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${input.businessName.replace(/\s+/g, "-").toLowerCase()}-website-copy.md`;
    a.click();
    URL.revokeObjectURL(url);
    toast.success("Markdown file downloaded!");
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Top bar */}
      <header className="border-b glass sticky top-0 z-30">
        <div className="container mx-auto flex items-center justify-between h-14 px-4 lg:px-6">
          <div className="flex items-center gap-3">
            <Link to="/" className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-xl gradient-primary flex items-center justify-center shadow-glow">
                <PenTool className="w-3.5 h-3.5 text-primary-foreground" />
              </div>
              <span className="text-sm font-extrabold text-foreground">CopyForge</span>
            </Link>
            <div className="w-px h-5 bg-border" />
            <span className="text-sm font-semibold text-foreground">Generator</span>
          </div>
          <div className="flex items-center gap-2">
            <Link to="/dashboard">
              <Button variant="ghost" size="sm" className="gap-1.5">
                <LayoutGrid className="w-3.5 h-3.5" /> Dashboard
              </Button>
            </Link>
            <Link to="/login">
              <Button variant="outline" size="sm">Sign in</Button>
            </Link>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 lg:px-6 py-8 lg:py-10">
        <div className="grid grid-cols-1 lg:grid-cols-[440px_1fr] gap-7 items-start">
          {/* Input Form */}
          <div className="lg:sticky lg:top-20">
            <div className="rounded-2xl bg-card p-7 shadow-card border">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary/10 to-primary/5 flex items-center justify-center">
                  <Sparkles className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h2 className="text-lg font-bold text-foreground">Business Details</h2>
                  <p className="text-xs text-muted-foreground">Fill in your info to generate website copy</p>
                </div>
              </div>

              <form onSubmit={handleGenerate} className="space-y-4">
                <div className="space-y-1.5">
                  <Label className="text-sm font-semibold text-foreground">Business Name *</Label>
                  <Input
                    placeholder="e.g., Glow Beauty Studio"
                    value={input.businessName}
                    onChange={(e) => setInput((p) => ({ ...p, businessName: e.target.value }))}
                    required
                    className="h-11 bg-background"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1.5">
                    <Label className="text-sm font-semibold text-foreground">Business Type *</Label>
                    <Select value={input.businessType} onValueChange={(v) => handleTypeChange(v as BusinessType)}>
                      <SelectTrigger className="h-11 bg-background">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {BUSINESS_TYPES.map((bt) => (
                          <SelectItem key={bt.value} value={bt.value}>{bt.label}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-1.5">
                    <Label className="text-sm font-semibold text-foreground">Tone</Label>
                    <Select value={input.tone} onValueChange={(v) => setInput((p) => ({ ...p, tone: v as ToneType }))}>
                      <SelectTrigger className="h-11 bg-background">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="friendly">Friendly</SelectItem>
                        <SelectItem value="professional">Professional</SelectItem>
                        <SelectItem value="confident">Confident</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <Label className="text-sm font-semibold text-foreground">City / Location *</Label>
                  <Input
                    placeholder="e.g., Mumbai, Andheri West"
                    value={input.location}
                    onChange={(e) => setInput((p) => ({ ...p, location: e.target.value }))}
                    required
                    className="h-11 bg-background"
                  />
                </div>

                <div className="space-y-1.5">
                  <Label className="text-sm font-semibold text-foreground">Target Customers</Label>
                  <Input
                    placeholder="e.g., Young professionals aged 25-40"
                    value={input.targetCustomers}
                    onChange={(e) => setInput((p) => ({ ...p, targetCustomers: e.target.value }))}
                    className="h-11 bg-background"
                  />
                </div>

                <div className="space-y-1.5">
                  <Label className="text-sm font-semibold text-foreground">Key Services * <span className="text-muted-foreground font-normal">(comma separated)</span></Label>
                  <Textarea
                    placeholder="e.g., Haircut, Hair Color, Facial, Bridal Makeup"
                    value={input.keyServices}
                    onChange={(e) => setInput((p) => ({ ...p, keyServices: e.target.value }))}
                    required
                    className="bg-background min-h-[72px] resize-none"
                  />
                </div>

                <div className="space-y-1.5">
                  <Label className="text-sm font-semibold text-foreground">Unique Selling Points</Label>
                  <Textarea
                    placeholder="e.g., Organic products, 10+ years experience"
                    value={input.uniqueSellingPoints}
                    onChange={(e) => setInput((p) => ({ ...p, uniqueSellingPoints: e.target.value }))}
                    className="bg-background min-h-[60px] resize-none"
                  />
                </div>

                <Button type="submit" variant="hero" className="w-full h-11 shadow-glow" disabled={generating}>
                  {generating ? (
                    <><RefreshCw className="w-4 h-4 mr-1.5 animate-spin" /> Generating...</>
                  ) : (
                    <><Sparkles className="w-4 h-4 mr-1.5" /> Generate Website Copy</>
                  )}
                </Button>
              </form>
            </div>
          </div>

          {/* Output Panel */}
          <div className="min-h-[500px]">
            <AnimatePresence mode="wait">
              {generating ? (
                <motion.div key="loading" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="space-y-4">
                  {["Homepage Headline", "Subheadline", "Introduction", "Services", "CTA"].map((label, i) => (
                    <div key={label} className="rounded-2xl bg-card p-6 shadow-card border">
                      <div className="h-3 w-28 bg-muted rounded-full animate-pulse mb-4" />
                      <div className="space-y-2.5">
                        <div className="h-3 bg-muted rounded-full animate-pulse" style={{ width: `${85 - i * 10}%`, animationDelay: `${i * 0.1}s` }} />
                        <div className="h-3 bg-muted rounded-full animate-pulse" style={{ width: `${65 - i * 5}%`, animationDelay: `${i * 0.15}s` }} />
                      </div>
                    </div>
                  ))}
                </motion.div>
              ) : copy ? (
                <motion.div
                  key="result"
                  initial="hidden"
                  animate="visible"
                  variants={{ hidden: { opacity: 0 }, visible: { opacity: 1, transition: { staggerChildren: 0.06 } } }}
                  className="space-y-4"
                >
                  <div className="flex items-center justify-between">
                    <h2 className="text-xl font-bold text-foreground">Generated Copy</h2>
                    <div className="flex gap-2">
                      <Button variant="outline" size="sm" onClick={handleCopyAll} className="gap-1.5">
                        <Copy className="w-3.5 h-3.5" /> Copy All
                      </Button>
                      <Button variant="outline" size="sm" onClick={handleExportMarkdown} className="gap-1.5">
                        <Download className="w-3.5 h-3.5" /> Export .md
                      </Button>
                    </div>
                  </div>

                  <CopyBlock label="Homepage Headline" content={copy.headline} field="headline" copiedField={copiedField} onCopy={handleCopy} large />
                  <CopyBlock label="Subheadline" content={copy.subheadline} field="subheadline" copiedField={copiedField} onCopy={handleCopy} />
                  <CopyBlock label="Introduction Paragraph" content={copy.introParagraph} field="intro" copiedField={copiedField} onCopy={handleCopy} />
                  <CopyBlock label="Trust & Credibility" content={copy.trustElements} field="trust" copiedField={copiedField} onCopy={handleCopy} />

                  {/* Services */}
                  <motion.div variants={{ hidden: { opacity: 0, y: 8 }, visible: { opacity: 1, y: 0 } }}>
                    <div className="rounded-2xl bg-card p-6 shadow-card border">
                      <div className="flex items-center justify-between mb-5">
                        <p className="text-xs font-bold uppercase tracking-wider text-primary">Services Section</p>
                        <Button variant="ghost" size="sm" className="h-7 text-xs gap-1" onClick={() => handleCopy(copy.services.map((s) => `${s.title}\n${s.description}\n${s.benefits}`).join("\n\n"), "services-all")}>
                          {copiedField === "services-all" ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />} Copy All
                        </Button>
                      </div>
                      <div className="space-y-3">
                        {copy.services.map((service, i) => (
                          <div key={i} className="rounded-xl border bg-background/50 p-5 group hover:shadow-card transition-all duration-200">
                            <div className="flex items-start justify-between mb-2">
                              <h4 className="font-bold text-sm text-foreground">{service.title}</h4>
                              <Button variant="ghost" size="sm" className="h-6 text-xs opacity-0 group-hover:opacity-100 transition-opacity" onClick={() => handleCopy(`${service.title}\n${service.description}\n\nBenefits: ${service.benefits}\n\nWhy Choose Us: ${service.whyChoose}`, `service-${i}`)}>
                                {copiedField === `service-${i}` ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                              </Button>
                            </div>
                            <p className="text-sm text-muted-foreground leading-relaxed mb-3">{service.description}</p>
                            <div className="space-y-1.5">
                              <p className="text-xs text-muted-foreground"><span className="font-semibold text-foreground">Benefits:</span> {service.benefits}</p>
                              <p className="text-xs text-muted-foreground"><span className="font-semibold text-foreground">Why Choose Us:</span> {service.whyChoose}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </motion.div>

                  {/* CTAs */}
                  <motion.div variants={{ hidden: { opacity: 0, y: 8 }, visible: { opacity: 1, y: 0 } }}>
                    <div className="rounded-2xl bg-card p-6 shadow-card border">
                      <p className="text-xs font-bold uppercase tracking-wider text-primary mb-4">Call to Action Sections</p>
                      <div className="space-y-3">
                        {copy.ctas.map((cta, i) => (
                          <div key={i} className="flex items-start justify-between gap-3 rounded-xl border bg-background/50 p-4 group hover:shadow-card transition-all duration-200">
                            <p className="text-sm text-foreground leading-relaxed">{cta}</p>
                            <Button variant="ghost" size="sm" className="h-6 text-xs opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0" onClick={() => handleCopy(cta, `cta-${i}`)}>
                              {copiedField === `cta-${i}` ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                            </Button>
                          </div>
                        ))}
                      </div>
                    </div>
                  </motion.div>

                  <div className="text-center pt-3">
                    <Button variant="outline" onClick={handleGenerate} className="gap-1.5">
                      <RefreshCw className="w-4 h-4" /> Regenerate All Copy
                    </Button>
                  </div>
                </motion.div>
              ) : (
                <motion.div key="empty" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex flex-col items-center justify-center h-full min-h-[500px] text-center">
                  <div className="w-20 h-20 rounded-2xl gradient-surface flex items-center justify-center mb-6">
                    <PenTool className="w-9 h-9 text-primary/30" />
                  </div>
                  <h3 className="text-xl font-bold text-foreground mb-2">Ready to generate</h3>
                  <p className="text-sm text-muted-foreground max-w-sm leading-relaxed">
                    Fill in your business details on the left and click "Generate Website Copy" to create professional, conversion-ready content.
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
};

// Reusable copy block
const CopyBlock = ({
  label,
  content,
  field,
  copiedField,
  onCopy,
  large,
}: {
  label: string;
  content: string;
  field: string;
  copiedField: string | null;
  onCopy: (text: string, field: string) => void;
  large?: boolean;
}) => (
  <motion.div variants={{ hidden: { opacity: 0, y: 8 }, visible: { opacity: 1, y: 0 } }}>
    <div className="rounded-2xl bg-card p-6 shadow-card border group hover:shadow-card-hover transition-all duration-200">
      <div className="flex items-center justify-between mb-3">
        <p className="text-xs font-bold uppercase tracking-wider text-primary">{label}</p>
        <Button variant="ghost" size="sm" className="h-7 text-xs gap-1 opacity-0 group-hover:opacity-100 transition-opacity" onClick={() => onCopy(content, field)}>
          {copiedField === field ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />} Copy
        </Button>
      </div>
      <p className={`text-foreground leading-relaxed ${large ? "text-xl font-bold" : "text-sm"}`}>{content}</p>
    </div>
  </motion.div>
);

export default GeneratorPage;
