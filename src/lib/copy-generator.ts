import type { BusinessInput, GeneratedCopy, ServiceCopy } from "./copy-types";

/**
 * Mock AI copy generator. Produces structured, tone-adapted website copy
 * for local businesses. Will be replaced with real AI via Lovable Cloud.
 */
export function generateMockCopy(input: BusinessInput): GeneratedCopy {
  const { businessName, businessType, location, targetCustomers, keyServices, uniqueSellingPoints, tone } = input;

  const services = keyServices.split(",").map((s) => s.trim()).filter(Boolean);
  const usps = uniqueSellingPoints.split(",").map((s) => s.trim()).filter(Boolean);

  const toneAdj = tone === "friendly" ? "warm and welcoming" : tone === "professional" ? "confident and authoritative" : "direct and impactful";

  // Headlines by tone
  const headlines: Record<string, string> = {
    friendly: `Welcome to ${businessName} — Where Every Visit Feels Special`,
    professional: `${businessName} — Trusted Excellence in ${location}`,
    confident: `${businessName} — ${location}'s Top Choice for Results That Matter`,
  };

  const subheadlines: Record<string, string> = {
    friendly: `Serving ${targetCustomers} in ${location} with ${toneAdj} care and expert ${services[0] || "services"}. Your satisfaction is our passion.`,
    professional: `Providing ${targetCustomers} with premium ${services[0] || "solutions"} backed by expertise and trust. Located in ${location}.`,
    confident: `Helping ${targetCustomers} achieve their goals with proven ${services[0] || "services"} and measurable results in ${location}.`,
  };

  const introParas: Record<string, string> = {
    friendly: `At ${businessName}, we believe every ${targetCustomers.toLowerCase().includes("customer") ? "customer" : "client"} deserves a personalized experience. Located in the heart of ${location}, we've built our reputation on quality ${services.slice(0, 2).join(" and ")} services, a welcoming atmosphere, and a team that truly cares. ${usps[0] ? `What sets us apart? ${usps[0]}.` : ""} Whether you're visiting for the first time or you're a loyal regular, we're here to make every interaction count.`,
    professional: `${businessName} is a leading provider of ${services.slice(0, 3).join(", ")} services in ${location}. We serve ${targetCustomers} with a commitment to excellence, precision, and measurable outcomes. ${usps[0] ? `Our competitive advantage: ${usps[0]}.` : ""} With a proven track record and a client-first approach, we deliver solutions that drive real results.`,
    confident: `${businessName} delivers ${services.slice(0, 2).join(" and ")} services that ${targetCustomers} in ${location} trust and recommend. ${usps[0] ? `Built on ${usps[0]},` : "Built on expertise,"} we focus on what matters — getting you results. No fluff, no empty promises. Just reliable, high-quality service you can count on.`,
  };

  const trustElements: Record<string, string> = {
    friendly: `✨ ${usps.length > 0 ? usps.join(" • ") : "10+ Years Experience • 5,000+ Happy Clients"} • Located in ${location} • Open 7 Days a Week`,
    professional: `🏆 ${usps.length > 0 ? usps.join(" | ") : "Certified Professionals | Industry-Leading Standards"} | Serving ${location} | Trusted by ${targetCustomers}`,
    confident: `💪 ${usps.length > 0 ? usps.join(" · ") : "Proven Results · Expert Team"} · ${location} · Satisfaction Guaranteed`,
  };

  const generatedServices: ServiceCopy[] = services.map((service) => ({
    title: service,
    description: `Our ${service.toLowerCase()} service is designed specifically for ${targetCustomers.toLowerCase()} who want quality and reliability. We combine expertise with personalized attention to deliver exceptional results every time.`,
    benefits: `Professional results • Personalized approach • Competitive pricing • Convenient ${location} location`,
    whyChoose: `Choose ${businessName} for ${service.toLowerCase()} because we understand what ${targetCustomers.toLowerCase()} need. ${usps[0] ? `With ${usps[0]}, ` : ""}we deliver consistent quality that keeps clients coming back.`,
  }));

  const ctaTemplates: Record<string, string[]> = {
    friendly: [
      `📞 Ready to experience ${businessName}? Book your appointment today and see why ${location} loves us!`,
      `💬 Have questions? Call us now or visit our ${location} location — we'd love to meet you!`,
      `🎉 New here? Get a special welcome offer on your first visit. Schedule now!`,
    ],
    professional: [
      `📋 Schedule your consultation with ${businessName} today. Expert ${services[0] || "service"} in ${location}.`,
      `📞 Call now to discuss how we can help. Trusted by ${targetCustomers} across ${location}.`,
      `💼 Request a free quote — no obligation. Let's explore how we can work together.`,
    ],
    confident: [
      `🚀 Ready to get started? Contact ${businessName} today — ${location}'s preferred choice.`,
      `💪 Stop waiting, start achieving. Book your session now and see real results.`,
      `📍 Visit us in ${location} or call now. Limited availability — don't miss out.`,
    ],
  };

  return {
    headline: headlines[tone],
    subheadline: subheadlines[tone],
    introParagraph: introParas[tone],
    trustElements: trustElements[tone],
    services: generatedServices.length > 0 ? generatedServices : [
      {
        title: "Our Core Service",
        description: `${businessName} provides expert-level service to ${targetCustomers} in ${location}.`,
        benefits: "Quality results • Expert team • Convenient location",
        whyChoose: `We bring experience, dedication, and a client-first approach to everything we do.`,
      },
    ],
    ctas: ctaTemplates[tone],
  };
}
