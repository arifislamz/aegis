"use client";

import { Container } from "@/components/ui/Container";

export default function AboutPage() {
    return (
        <>
            <section className="bg-charcoal py-20 border-b border-gunmetal/20">
                <Container>
                    <div className="max-w-3xl">
                        <h1 className="text-4xl md:text-5xl font-heading font-bold text-offwhite mb-6">About Aegis</h1>
                        <p className="text-xl text-muted leading-relaxed">
                            We are a premier intelligence and security consulting firm dedicated to providing discreet, high-level investigative services to corporate clients, legal professionals, and high-net-worth individuals.
                        </p>
                    </div>
                </Container>
            </section>

            <section className="py-24 bg-slate">
                <Container>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
                        <div>
                            <h2 className="text-2xl font-heading font-bold text-offwhite mb-6">Our Philosophy</h2>
                            <div className="space-y-6 text-muted">
                                <p>
                                    At Aegis, we believe that effective security and investigation require more than just reaction; they require deep analysis, foresighted strategy, and absolute discretion.
                                </p>
                                <p>
                                    Our methodology is rooted in ethical information gathering and rigorous risk assessment. We do not rely on aggressive tactics but on superior intelligence and planning.
                                </p>
                            </div>
                        </div>
                        <div>
                            <h2 className="text-2xl font-heading font-bold text-offwhite mb-6">Our Team</h2>
                            <p className="text-muted mb-8">
                                Our team is composed of seasoned professionals with backgrounds in law enforcement, military intelligence, and corporate security. We operate with a strict code of ethics and confidentiality.
                            </p>

                            <div className="p-8 border border-gunmetal/30 rounded-lg bg-charcoal/30">
                                <p className="italic text-center text-muted">Detailed bios available for vetted clients.</p>
                            </div>
                        </div>
                    </div>
                </Container>
            </section>
        </>
    );
}
