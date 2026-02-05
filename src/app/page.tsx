import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import {
    Card,
    CardHeader,
    CardTitle,
    CardDescription,
    CardFooter,
} from "@/components/ui/Card";
import { Shield, Eye, Lock, FileSearch } from "lucide-react";

export default function Home() {
    return (
        <>
            {/* Hero Section */}
            <section className="relative min-h-[85vh] flex items-center bg-charcoal overflow-hidden">
                {/* Abstract Background Element */}
                <div className="absolute top-0 right-0 w-1/2 h-full hidden lg:block opacity-60">
                    <div className="relative w-full h-full">
                        <Image
                            src="/logo.jpeg"
                            alt="Abstract Security"
                            fill
                            className="object-cover opacity-20 mix-blend-overlay grayscale"
                        />
                        <div className="absolute inset-0 bg-gradient-to-l from-transparent to-charcoal"></div>
                    </div>
                </div>

                <Container className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                    <div className="flex flex-col gap-6 max-w-2xl">
                        <h1 className="text-4xl md:text-5xl lg:text-5xl font-heading font-bold tracking-tight leading-tight text-offwhite">
                            Discreet Investigative, Intelligence, and Security Services
                        </h1>
                        <p className="text-lg md:text-xl text-muted font-light leading-relaxed">
                            Serving high-net-worth individuals, corporate executives, and legal teams with professionalism, discretion, and analysis-led solutions.
                        </p>
                        <div className="flex flex-wrap gap-4 pt-4">
                            <Button asChild size="lg" className="shadow-lg shadow-accent/20">
                                <Link href="/contact">Request Consultation</Link>
                            </Button>
                            <Button asChild variant="secondary" size="lg">
                                <Link href="/services">View Services</Link>
                            </Button>
                        </div>
                    </div>
                </Container>
            </section>

            {/* Services Summary Section */}
            <section className="py-24 bg-slate border-y border-gunmetal/20">
                <Container>
                    <div className="text-center max-w-2xl mx-auto mb-16">
                        <h2 className="text-3xl font-heading font-bold mb-4 text-offwhite">Our Expertise</h2>
                        <p className="text-muted">
                            We provide a comprehensive range of security and investigative services tailored to your specific needs.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        <ServiceCard
                            icon={<FileSearch className="h-8 w-8 text-gunmetal" />}
                            title="Investigations"
                            description="Comprehensive background checks, due diligence, and fraud investigations for corporate and private clients."
                            href="/services"
                        />
                        <ServiceCard
                            icon={<Eye className="h-8 w-8 text-gunmetal" />}
                            title="Surveillance"
                            description="Discreet monitoring and intelligence gathering to support legal and personal objectives."
                            href="/services"
                        />
                        <ServiceCard
                            icon={<Shield className="h-8 w-8 text-gunmetal" />}
                            title="Security Consulting"
                            description="Risk assessments, threat mitigation strategies, and executive protection planning."
                            href="/services"
                        />
                    </div>

                    <div className="mt-12 text-center">
                        <Button asChild variant="secondary">
                            <Link href="/services">Explore All Services</Link>
                        </Button>
                    </div>
                </Container>
            </section>

            {/* Trust/Minimal Info Section */}
            <section className="py-24 bg-charcoal">
                <Container>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                        <div>
                            <h2 className="text-3xl font-heading font-bold mb-6">Why Aegis?</h2>
                            <div className="space-y-6">
                                <div className="flex gap-4">
                                    <div className="h-12 w-1 w-accent/50 bg-accent rounded-full shrink-0"></div>
                                    <div>
                                        <h3 className="text-xl font-medium text-offwhite mb-2">Discretion First</h3>
                                        <p className="text-muted text-sm leading-relaxed">We understand the sensitive nature of our clients' needs. All operations are conducted with strict confidentiality and low-profile methodology.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4">
                                    <div className="h-12 w-1 w-gunmetal/50 bg-gunmetal rounded-full shrink-0"></div>
                                    <div>
                                        <h3 className="text-xl font-medium text-offwhite mb-2">Analysis-Led</h3>
                                        <p className="text-muted text-sm leading-relaxed">Every action is preceded by thorough intelligence gathering and risk analysis to ensure effective and lawful outcomes.</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="relative h-[400px] w-full bg-gradient-to-br from-slate to-charcoal rounded-2xl border border-gunmetal/20 flex items-center justify-center p-8">
                            {/* Placeholder for abstract graphic */}
                            <div className="text-center">
                                <Shield className="h-24 w-24 text-gunmetal/20 mx-auto mb-4" />
                                <p className="text-gunmetal/40 font-heading text-2xl uppercase tracking-[0.2em] font-bold">Aegis Intelligence</p>
                            </div>
                        </div>
                    </div>
                </Container>
            </section>
        </>
    );
}

function ServiceCard({
    icon,
    title,
    description,
    href,
}: {
    icon: React.ReactNode;
    title: string;
    description: string;
    href: string;
}) {
    return (
        <Card className="h-full flex flex-col border-gunmetal/20 bg-charcoal/50 hover:bg-slate transition-all">
            <CardHeader>
                <div className="mb-4 p-3 bg-slate w-fit rounded-lg border border-gunmetal/20 shadow-inner">
                    {icon}
                </div>
                <CardTitle>{title}</CardTitle>
            </CardHeader>
            <div className="px-6 flex-grow">
                <CardDescription className="text-base">{description}</CardDescription>
            </div>
            <CardFooter className="pt-6">
                <span className="text-sm font-medium text-accent hover:text-accent-light flex items-center gap-2">
                    Details
                    <span className="text-lg">→</span>
                </span>
            </CardFooter>
        </Card>
    );
}
