import { Container } from "@/components/ui/Container";

export default function TermsPage() {
    return (
        <section className="py-20 bg-charcoal text-offwhite min-h-screen">
            <Container className="max-w-4xl">
                <h1 className="text-4xl font-heading font-bold mb-8">Terms of Service</h1>

                <div className="space-y-6 text-muted leading-relaxed">
                    <p>
                        Please read these Terms of Service ("Terms") carefully before using the website operated by Aegis Intelligence & Investigations LLC.
                    </p>

                    <h2 className="text-2xl font-heading font-bold text-offwhite mt-8 mb-4">1. Acceptance of Terms</h2>
                    <p>
                        By accessing or using our website, you agree to be bound by these Terms. If you disagree with any part of the terms, you may not access the service.
                    </p>

                    <h2 className="text-2xl font-heading font-bold text-offwhite mt-8 mb-4">2. Services</h2>
                    <p>
                        All services provided by Aegis are subject to a separate written agreement. The information provided on this website is for general informational purposes only and does not constitute a binding offer of services.
                    </p>

                    <h2 className="text-2xl font-heading font-bold text-offwhite mt-8 mb-4">3. Legal Compliance</h2>
                    <p>
                        All investigations and services are conducted in strict compliance with applicable local, state, and federal laws. We do not engage in unlawful activities, including unauthorized wiretapping, hacking, or pretexting.
                    </p>

                    <h2 className="text-2xl font-heading font-bold text-offwhite mt-8 mb-4">4. Intellectual Property</h2>
                    <p>
                        The content, logo, and design of this website are the property of Aegis Intelligence & Investigations LLC and are protected by copyright and other intellectual property laws.
                    </p>

                    <h2 className="text-2xl font-heading font-bold text-offwhite mt-8 mb-4">5. Limitation of Liability</h2>
                    <p>
                        In no event shall Aegis be liable for any indirect, incidental, special, consequential, or punitive damages arising out of your access to or use of the website.
                    </p>
                </div>
            </Container>
        </section>
    );
}
