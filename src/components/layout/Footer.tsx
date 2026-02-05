import Link from "next/link";
import { Container } from "@/components/ui/Container";

export function Footer() {
    return (
        <footer className="bg-slate border-t border-gunmetal/20 py-12 text-muted">
            <Container>
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                    <div className="md:col-span-2">
                        <h3 className="text-xl font-heading font-bold text-offwhite mb-4">AEGIS</h3>
                        <p className="text-sm max-w-sm mb-4">
                            Discreet investigative, intelligence, and security services for high-net-worth individuals and corporations.
                        </p>
                        <p className="text-xs text-muted/60">
                            © {new Date().getFullYear()} Aegis Intelligence & Investigations LLC. All rights reserved.
                        </p>
                    </div>

                    <div>
                        <h4 className="text-offwhite font-medium mb-4 uppercase tracking-wider text-sm">Navigation</h4>
                        <ul className="space-y-2 text-sm">
                            <li><Link href="/" className="hover:text-accent transition-colors">Home</Link></li>
                            <li><Link href="/about" className="hover:text-accent transition-colors">About</Link></li>
                            <li><Link href="/services" className="hover:text-accent transition-colors">Services</Link></li>
                            <li><Link href="/contact" className="hover:text-accent transition-colors">Contact</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-offwhite font-medium mb-4 uppercase tracking-wider text-sm">Legal</h4>
                        <ul className="space-y-2 text-sm">
                            <li><Link href="/privacy" className="hover:text-accent transition-colors">Privacy Policy</Link></li>
                            <li><Link href="/terms" className="hover:text-accent transition-colors">Terms of Service</Link></li>
                            <li className="pt-2"><Link href="/admin/login" className="hover:text-accent transition-colors text-muted/50 text-xs">Admin Access</Link></li>
                        </ul>
                    </div>
                </div>
            </Container>
        </footer>
    );
}
