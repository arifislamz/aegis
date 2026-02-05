"use client";

import { Container } from "@/components/ui/Container";

export default function DashboardPage() {
    return (
        <div className="min-h-screen bg-charcoal text-offwhite pt-24">
            <Container>
                <h1 className="text-3xl font-heading font-bold mb-8">Admin Dashboard</h1>
                <div className="p-8 bg-slate rounded-lg border border-gunmetal/30">
                    <p className="text-muted">Welcome, Admin.</p>
                    <p className="mt-4 text-sm">
                        Content editing features coming soon. This panel allows you to manage website content securely.
                    </p>
                    {/* 
                   In a full implementation, here we would fetch the JSON content and allow editing it.
                   For this MVP/PoC, we just show the protected dashboard.
                */}
                </div>
            </Container>
        </div>
    );
}
