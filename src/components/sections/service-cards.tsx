"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { Cable, Database, Workflow } from "lucide-react";
import {
  Card,
  CardHeader,
  CardContent,
} from "@/components/ui/card";

const services = [
  {
    icon: Cable,
    title: "MCP Integration",
    description:
      "Connect your AI systems to any data source with our standardized Model Context Protocol connectors. Reduce integration time from weeks to hours.",
    href: "/services/integration",
  },
  {
    icon: Database,
    title: "Data Pipeline",
    description:
      "Build robust, scalable data pipelines that feed real-time context into your AI models. Ensure data quality and compliance at every step.",
    href: "/services/data-pipeline",
  },
  {
    icon: Workflow,
    title: "Workflow Automation",
    description:
      "Automate complex multi-step workflows with intelligent orchestration. From document processing to decision support, streamline operations end to end.",
    href: "/services/workflow",
  },
] as const;

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0 },
};

export function ServiceCards() {
  return (
    <section className="py-20">
      <motion.div
        className="grid grid-cols-1 gap-6 md:grid-cols-3"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        {services.map((service) => {
          const Icon = service.icon;
          return (
            <motion.div key={service.title} variants={cardVariants}>
              <Card>
                <CardHeader>
                  <Icon
                    size={24}
                    strokeWidth={1.5}
                    className="text-accent"
                  />
                  <h3 className="text-lg font-semibold text-text">
                    {service.title}
                  </h3>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-text-secondary">
                    {service.description}
                  </p>
                  <Link
                    href={service.href}
                    className="mt-4 inline-flex items-center gap-1 text-sm text-accent hover:underline"
                  >
                    Learn more &rarr;
                  </Link>
                </CardContent>
              </Card>
            </motion.div>
          );
        })}
      </motion.div>
    </section>
  );
}
