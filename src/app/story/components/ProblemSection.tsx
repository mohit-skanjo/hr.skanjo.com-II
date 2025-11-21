"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { AlertCircle, Mail, Folder, MessageSquare, FileX } from "lucide-react";
import { Card } from "@/components/ui/card";

const problems = [
  {
    icon: Mail,
    title: "Scattered Email Inboxes",
    description: "CVs buried in hundreds of emails, impossible to search effectively",
  },
  {
    icon: Folder,
    title: "Disconnected Drive Folders",
    description: "Multiple shared drives with no central organization or indexing",
  },
  {
    icon: MessageSquare,
    title: "WhatsApp PDFs",
    description: "Talent sent via messaging apps, lost in chat history",
  },
  {
    icon: FileX,
    title: "Manual Re-work",
    description: "Recruiters download, re-read, and manually tag every time",
  },
];

export default function ProblemSection() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], ["10%", "-10%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);

  return (
    <section
      ref={ref}
      id="problem"
      className="relative min-h-screen flex items-center py-20 bg-slate-50"
    >
      <motion.div style={{ opacity }} className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true, amount: 0.3 }}
          className="text-center mb-16"
        >
          <AlertCircle className="w-16 h-16 text-red-500 mx-auto mb-6" />
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">
            The Problem Every Recruiter Faces
          </h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            CVs arrive from everywhere—email, Drive, WhatsApp, forwarded chains. 
            When a new job opens, finding the right candidates becomes a manual nightmare.
          </p>
        </motion.div>

        <motion.div style={{ y }} className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {problems.map((problem, index) => (
            <motion.div
              key={problem.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true, amount: 0.3 }}
            >
              <Card className="p-6 h-full bg-white border-2 hover:border-red-200 transition-colors">
                <problem.icon className="w-12 h-12 text-red-500 mb-4" />
                <h3 className="text-xl font-semibold text-slate-900 mb-2">
                  {problem.title}
                </h3>
                <p className="text-slate-600">{problem.description}</p>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true, amount: 0.3 }}
          className="mt-16 p-8 bg-red-50 border-2 border-red-200 rounded-lg max-w-3xl mx-auto text-center"
        >
          <p className="text-2xl font-bold text-red-700 mb-2">The Result?</p>
          <p className="text-lg text-red-600">
            Recruiters waste 70-80% of their time recreating talent pools for every new position, 
            while perfectly good CVs from 6-8 months ago sit unused and unsearchable.
          </p>
        </motion.div>
      </motion.div>
    </section>
  );
}
