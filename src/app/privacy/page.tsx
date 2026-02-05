import { Container } from "@/components/ui/Container";

export default function PrivacyPage() {
    return (
        <section className="py-20 bg-charcoal text-offwhite min-h-screen">
            <Container className="max-w-4xl">
                <h1 className="text-4xl font-heading font-bold mb-8">Privacy Policy</h1>

                <div className="space-y-6 text-muted leading-relaxed">
                    <p>
                        At Aegis Intelligence & Investigations LLC ("Aegis," "we," "us," or "our"), we are committed to maintaining the confidentiality, integrity, and security of personal information entrusted to us by our clients and website visitors. This Privacy Policy explains how we collect, use, disclosure, and safeguard your information.
                    </p>

                    <h2 className="text-2xl font-heading font-bold text-offwhite mt-8 mb-4">1. Information We Collect</h2>
                    <p>
                        We collect information that you voluntarily provide when you use our services or contact us via our website, including but not limited to: name, email address, phone number, and any details included in your inquiry.
                    </p>

                    <h2 className="text-2xl font-heading font-bold text-offwhite mt-8 mb-4">2. Use of Information</h2>
                    <p>
                        The information we collect is used solely for the purpose of communicating with you regarding your inquiry, providing requested services, and maintaining our business relationship. We operate with strict discretion.
                    </p>

                    <h2 className="text-2xl font-heading font-bold text-offwhite mt-8 mb-4">3. Disclosure of Information</h2>
                    <p>
                        We do not sell, trade, or otherwise transfer your personal information to outside parties unless required by law or necessary to provide the services you have requested (e.g., engaging specific subject matter experts) and only with your knowledge.
                    </p>

                    <h2 className="text-2xl font-heading font-bold text-offwhite mt-8 mb-4">4. Data Security</h2>
                    <p>
                        We implement appropriate technical and organizational measures to protect your personal data against unauthorized access, alteration, disclosure, or destruction. However, no internet transmission is completely secure, and we cannot guarantee absolute security.
                    </p>

                    <h2 className="text-2xl font-heading font-bold text-offwhite mt-8 mb-4">5. Contact Us</h2>
                    <p>
                        If you have questions about this Privacy Policy, please contact us at info@aegisintel.com.
                    </p>
                </div>
            </Container>
        </section>
    );
}
