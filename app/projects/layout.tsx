import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Full portfolio of projects by Shrey Patel — web apps, REST APIs, and database systems.",
};

export default function ProjectsLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
