"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Lock } from "lucide-react";

export default function LoginPage() {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const router = useRouter();

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        const res = await fetch("/api/auth/login", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ username, password }),
        });

        if (res.ok) {
            router.push("/admin/dashboard");
        } else {
            setError("Invalid credentials");
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-charcoal">
            <Container className="max-w-md">
                <div className="bg-slate p-8 rounded-xl border border-gunmetal/30 shadow-2xl">
                    <div className="text-center mb-8">
                        <h1 className="text-2xl font-bold text-offwhite uppercase tracking-widest">Aegis Admin</h1>
                        <p className="text-muted text-sm mt-2">Restricted Access</p>
                    </div>

                    <form onSubmit={handleLogin} className="space-y-6">
                        <div>
                            <label className="block text-sm font-medium text-offwhite mb-2">Username</label>
                            <div className="relative">
                                <Input
                                    type="text"
                                    value={username}
                                    onChange={(e) => setUsername(e.target.value)}
                                    className="pl-10"
                                    required
                                />
                                <div className="absolute left-3 top-2.5 text-gunmetal">
                                    {/* User Icon placeholder if needed, using simple css for now or Lucide */}
                                    <span className="font-mono font-bold text-xs">@</span>
                                </div>
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-offwhite mb-2">Password</label>
                            <div className="relative">
                                <Input
                                    type="password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    className="pl-10"
                                    required
                                />
                                <Lock className="absolute left-3 top-2.5 h-4 w-4 text-gunmetal" />
                            </div>
                        </div>

                        {error && <p className="text-red-400 text-sm text-center">{error}</p>}

                        <Button type="submit" className="w-full">
                            Authenticate
                        </Button>
                    </form>
                </div>
            </Container>
        </div>
    );
}
