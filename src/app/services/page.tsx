import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import Link from "next/link";
import { Shield, Eye, Lock, FileSearch, Globe, Briefcase } from "lucide-react";

const services = [
    {
        category: "Investigations",
        title: "Corporate Investigations",
        description: "Internal and external fraud investigations, asset tracing, and misconduct verification for corporate entities.",
        icon: <Briefcase className="h-6 w-6" />,
    },
    {
        category: "Investigations",
        title: "Due Diligence",
        description: "Comprehensive background checks on individuals and entities prior to mergers, acquisitions, or key hires.",
        icon: <FileSearch className="h-6 w-6" />,
    },
    {
        category: "Intelligence",
        title: "OSINT & Digital Forensics",
        description: "Open Source Intelligence gathering to map digital footprints and uncover hidden associations.",
        icon: <Globe className="h-6 w-6" />,
    },
    {
        category: "Surveillance",
        title: "Discreet Surveillance",
        description: "Physical monitoring for legal support, marital disputes, or insurance fraud verification.",
        icon: <Eye className="h-6 w-6" />,
    },
    {
        category: "Security",
        title: "Executive Protection",
        description: "Close protection services for high-profile individuals, ensuring safety without intrusion.",
        icon: <Shield className="h-6 w-6" />,
    },
    {
        category: "Security",
        title: "Risk Assessment",
        description: "Vulnerability audits for residential and corporate properties to identify and mitigate security gaps.",
        icon: <Lock className="h-6 w-6" />,
    }
];

export default function ServicesPage() {
    return (
        <>
            <section className="bg-charcoal py-20 border-b border-gunmetal/20">
                <Container>
                    <div className="max-w-3xl">
                        <h1 className="text-4xl md:text-5xl font-heading font-bold text-offwhite mb-6">Our Services</h1>
                        <p className="text-xl text-muted leading-relaxed">
                            Tailored solutions for complex security and investigative challenges.
                        </p>
                    </div>
                </Container>
            </section>

            <section className="py-24 bg-slate min-h-screen">
                <Container>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {services.map((service, index) => (
                            <div key={index} className="group flex flex-col bg-charcoal border border-gunmetal/20 rounded-xl p-8 hover:border-accent/50 transition-all hover:-translate-y-1 hover:shadow-lg duration-300">
                                <div className="mb-6 p-3 w-fit rounded-lg bg-slate border border-gunmetal/20 text-offwhite group-hover:bg-accent group-hover:text-white transition-colors duration-300">
                                    {service.icon}
                                </div>
                                <div className="mb-2">
                                    <span className="text-xs font-semibold uppercase tracking-wider text-accent group-hover:text-accent-light transition-colors">{service.category}</span>
                                </div>
                                <h3 className="text-xl font-heading font-bold text-offwhite mb-3">{service.title}</h3>
                                <p className="text-muted text-sm leading-relaxed mb-6 flex-grow">{service.description}</p>
                                <Button asChild variant="secondary" size="sm" className="w-fit">
                                    <Link href="/contact">Request Info</Link>
                                </Button>
                            </div>
                        ))}
                    </div>

                    <div className="mt-20 p-8 rounded-2xl bg-gradient-to-r from-slate to-charcoal border border-gunmetal/20 text-center">
                        <h2 className="text-2xl font-heading font-bold text-offwhite mb-4">Need a Custom Solution?</h2>
                        <p className="text-muted mb-8 max-w-2xl mx-auto">
                            We understand that every situation is unique. Contact us to discuss your specific requirements.
                        </p>
                        <Button asChild size="lg">
                            <Link href="/contact">Contact Us</Link>
                        </Button>
                    </div>
                </Container>
            </section>
        </>
    );
}
