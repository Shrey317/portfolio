import type { Metadata } from "next";
import Link from "next/link";
import { Download, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/lib/data";

export const metadata: Metadata = {
  title: "Resume",
  description: `Download or view ${siteConfig.name}'s resume and CV.`,
};

export default function ResumePage() {
  return (
    <main className="min-h-screen pt-24 pb-20 px-6">
      <div className="max-w-5xl mx-auto">

        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
          <div>
            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
              Résumé
            </h1>
            <p className="text-muted-foreground text-sm mt-1">
              Last updated: 2025 · PDF format
            </p>
          </div>

          <div className="flex gap-3">
            <Button asChild>
              <a href="/resume.pdf" download="Shrey_Patel_CV.pdf">
                <Download size={15} className="mr-2" aria-hidden="true" />
                Download PDF
              </a>
            </Button>
            <Button variant="outline" asChild>
              <a href="/resume.pdf" target="_blank" rel="noopener noreferrer">
                <ExternalLink size={15} className="mr-2" aria-hidden="true" />
                Open in tab
              </a>
            </Button>
          </div>
        </div>

        {/* PDF embed */}
        <div className="rounded-2xl border border-border overflow-hidden bg-card">
          <iframe
            src="/resume.pdf"
            title={`${siteConfig.name} — Resume PDF`}
            className="w-full h-[80vh] min-h-[600px]"
            aria-label="Resume PDF viewer"
          />
        </div>

        {/* Fallback message */}
        <p className="mt-4 text-xs text-muted-foreground text-center">
          PDF not displaying?{" "}
          <a
            href="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary hover:underline"
          >
            Open directly in your browser
          </a>
          {" "}or{" "}
          <a
            href="/resume.pdf"
            download="Shrey_Patel_CV.pdf"
            className="text-primary hover:underline"
          >
            download it
          </a>
          .
        </p>

        {/* Contact CTA */}
        <div className="mt-12 rounded-xl border border-border bg-card p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <p className="font-medium">Interested in working together?</p>
            <p className="text-sm text-muted-foreground mt-0.5">
              I&apos;m actively seeking junior developer and graduate positions.
            </p>
          </div>
          <Button asChild>
            <Link href="/contact">Get In Touch</Link>
          </Button>
        </div>

      </div>
    </main>
  );
}
