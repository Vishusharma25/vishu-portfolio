// @ts-nocheck
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Link from "next/link";
import { Brain, LayoutDashboard, ShoppingCart, Bitcoin, Workflow } from "lucide-react";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "AI Nexus Platform | Enterprise SaaS",
  description: "Advanced Multi-Agent AI system with Crypto, Commerce, and Hub modules.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.className} flex h-screen overflow-hidden`}>
        {/* Sidebar */}
        <aside className="w-64 bg-surface border-r border-border flex flex-col pt-6">
          <div className="flex items-center gap-3 px-6 mb-10">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
              <Workflow size={18} className="text-white" />
            </div>
            <span className="font-bold text-lg text-white">AI Nexus</span>
          </div>

          <nav className="flex-1 px-4 space-y-2">
            <Link href="/" className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-white/5 transition-colors text-slate-300 hover:text-white">
              <LayoutDashboard size={20} />
              <span className="font-medium">Core AI Agent</span>
            </Link>
            <Link href="/crypto" className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-white/5 transition-colors text-slate-300 hover:text-white">
              <Bitcoin size={20} />
              <span className="font-medium">Crypto Vault</span>
            </Link>
            <Link href="/shop" className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-white/5 transition-colors text-slate-300 hover:text-white">
              <ShoppingCart size={20} />
              <span className="font-medium">E-Commerce</span>
            </Link>
            <Link href="/ai-hub" className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-white/5 transition-colors text-slate-300 hover:text-white">
              <Brain size={20} />
              <span className="font-medium">AI Tools Hub</span>
            </Link>
          </nav>

          <div className="p-6 border-t border-border">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center border border-primary/30 text-primary font-bold">
                V
              </div>
              <div>
                <p className="text-sm font-semibold text-white">Vishu Bhardwaj</p>
                <p className="text-xs text-slate-400">Admin</p>
              </div>
            </div>
          </div>
        </aside>

        {/* Main Content Area */}
        <main className="flex-1 overflow-y-auto bg-background">
          {children}
        </main>
      </body>
    </html>
  );
}
