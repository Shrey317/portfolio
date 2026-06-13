"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Github, Linkedin, Send, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { fadeUp, stagger, childFadeUp } from "@/components/shared/AnimatedSection";
import { siteConfig } from "@/lib/data";

interface FormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

const initialForm: FormData = { name: "", email: "", subject: "", message: "" };

export default function ContactPage() {
  const [form, setForm] = useState<FormData>(initialForm);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio Contact: ${form.subject}`);
    const body = encodeURIComponent(
      `From: ${form.name}\nEmail: ${form.email}\n\n${form.message}`
    );
    window.location.href = `mailto:${siteConfig.links.email}?subject=${subject}&body=${body}`;
    setSubmitted(true);
    setTimeout(() => {
      setForm(initialForm);
      setSubmitted(false);
    }, 5000);
  };

  const contactDetails = [
    { icon: Mail, label: "Email", value: siteConfig.links.email, href: `mailto:${siteConfig.links.email}` },
    { icon: Phone, label: "Phone", value: "+27 64 325 9288", href: "tel:+27643259288" },
    { icon: MapPin, label: "Location", value: "Lenasia, Gauteng, South Africa", href: null },
  ];

  const socials = [
    { href: siteConfig.links.github, label: "GitHub", icon: Github },
    { href: siteConfig.links.linkedin, label: "LinkedIn", icon: Linkedin },
    { href: `mailto:${siteConfig.links.email}`, label: "Email", icon: Mail },
  ];

  const inputClass =
    "w-full rounded-lg border border-border bg-input px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-colors";

  return (
    <main className="min-h-screen pt-24 pb-20 px-6">
      <div className="max-w-6xl mx-auto">

        {/* Header */}
        <motion.div {...fadeUp} className="mb-14">
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight mb-3">
            Get In <span className="text-primary">Touch</span>
          </h1>
          <p className="text-muted-foreground max-w-md leading-relaxed">
            Open to junior roles, internships, and graduate programmes. Send a
            message and I&apos;ll get back to you as soon as possible.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">

          {/* Left — contact info */}
          <motion.aside
            initial="initial"
            whileInView="whileInView"
            viewport={{ once: true }}
            variants={stagger}
            className="lg:col-span-2 flex flex-col gap-6"
          >
            {/* Contact details */}
            {contactDetails.map(({ icon: Icon, label, value, href }) => (
              <motion.div
                key={label}
                variants={childFadeUp}
                className="flex gap-4 items-start"
              >
                <div className="w-9 h-9 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center shrink-0">
                  <Icon size={16} className="text-primary" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground uppercase tracking-wider mb-0.5">{label}</p>
                  {href ? (
                    <Link href={href} className="text-sm hover:text-primary transition-colors break-all">
                      {value}
                    </Link>
                  ) : (
                    <p className="text-sm">{value}</p>
                  )}
                </div>
              </motion.div>
            ))}

            {/* Social links */}
            <motion.div variants={childFadeUp} className="pt-2">
              <p className="text-xs text-muted-foreground uppercase tracking-wider mb-3">Find me online</p>
              <div className="flex gap-4">
                {socials.map(({ href, label, icon: Icon }) => (
                  <Link
                    key={label}
                    href={href}
                    target={href.startsWith("mailto") ? undefined : "_blank"}
                    rel={href.startsWith("mailto") ? undefined : "noopener noreferrer"}
                    className="text-muted-foreground hover:text-primary transition-colors"
                    aria-label={label}
                  >
                    <Icon size={20} aria-hidden="true" />
                  </Link>
                ))}
              </div>
            </motion.div>

            {/* Map embed */}
            <motion.div variants={childFadeUp} className="mt-2 rounded-xl overflow-hidden border border-border">
              <iframe
                title="Lenasia, Gauteng map"
                src="https://www.openstreetmap.org/export/embed.html?bbox=27.82%2C-26.32%2C27.88%2C-26.28&amp;layer=mapnik"
                className="w-full h-40"
                loading="lazy"
              />
            </motion.div>
          </motion.aside>

          {/* Right — contact form */}
          <motion.div {...fadeUp} className="lg:col-span-3">
            <div className="rounded-2xl border border-border bg-card p-6 sm:p-8">
              {submitted ? (
                <div className="flex flex-col items-center justify-center gap-4 py-12 text-center">
                  <CheckCircle size={48} className="text-primary" aria-hidden="true" />
                  <h2 className="text-xl font-semibold">Message sent!</h2>
                  <p className="text-sm text-muted-foreground max-w-xs">
                    Your email client should have opened. I&apos;ll reply as soon as possible.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="flex flex-col gap-5" noValidate>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="name" className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
                        Name
                      </label>
                      <input
                        id="name"
                        name="name"
                        type="text"
                        required
                        value={form.name}
                        onChange={handleChange}
                        placeholder="Your name"
                        className={inputClass}
                      />
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="email" className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
                        Email
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        required
                        value={form.email}
                        onChange={handleChange}
                        placeholder="your@email.com"
                        className={inputClass}
                      />
                    </div>
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="subject" className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
                      Subject
                    </label>
                    <input
                      id="subject"
                      name="subject"
                      type="text"
                      required
                      value={form.subject}
                      onChange={handleChange}
                      placeholder="What's this about?"
                      className={inputClass}
                    />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="message" className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
                      Message
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={6}
                      required
                      value={form.message}
                      onChange={handleChange}
                      placeholder="Tell me about the role, project, or opportunity..."
                      className={`${inputClass} resize-none`}
                    />
                  </div>

                  <Button type="submit" size="lg" className="w-full sm:w-auto self-start">
                    <Send size={15} className="mr-2" aria-hidden="true" />
                    Send Message
                  </Button>
                </form>
              )}
            </div>
          </motion.div>

        </div>
      </div>
    </main>
  );
}
