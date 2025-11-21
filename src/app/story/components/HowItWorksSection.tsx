"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Link2, Upload, Cpu, TrendingUp, CheckCircle2 } from "lucide-react";
import { Card } from "@/components/ui/card";

const steps = [
  {
    number: "01",
    icon: Link2,
    title: "Connect Email + Google Drive",
    description: "One-time authentication. Grant access to your Gmail inbox and specific Drive folders.",
    color: "from-blue-500 to-blue-600",
  },
  {
    number: "02",
    icon: Upload,
    title: "Automated CV Intake",
    description: "Every PDF, DOCX attachment and file is auto-downloaded, parsed, and cleaned.",
    color: "from-purple-500 to-purple-600",
  },
  {
    number: "03",
    icon: Cpu,
    title: "Vectorization & Indexing",
    description: "CVs are converted to embeddings, enriched with skills, experience, and seniority mapping.",
    color: "from-pink-500 to-pink-600",
  },
  {
    number: "04",
    icon: TrendingUp,
    title: "JD Upload → Instant Matching",
    description: "Upload a job description. Get ranked matches with match %, skills matched/gaps, and fit scores.",
    color: "from-orange-500 to-orange-600",
  },
];

export default function HowItWorksSection() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], ["8%", "-8%"]);

  return (
    <section
      ref={ref}
      id="how-it-works"
      className="relative min-h-screen flex items-center py-20 bg-slate-900"
    >
      {/* Animated background lines */}
      <div className="absolute inset-0 overflow-hidden opacity-10">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px)] bg-[size:48px] " />
        <div className="absolute inset-0 bg-[linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:48px]" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true, amount: 0.3 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            How It Works
          </h2>
          <p className="text-xl text-slate-300 max-w-2xl mx-auto">
            Four simple steps to transform your scattered CVs into an intelligent talent database
          </p>
        </motion.div>

        <motion.div style={{ y }} className="max-w-6xl mx-auto">
          {steps.map((step, index) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, x: index % 2 === 0 ? -40 : 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true, amount: 0.3 }}
              className="mb-8 last:mb-0"
            >
              <Card className="p-6 md:p-8 bg-slate-800 border-slate-700 hover:border-slate-600 transition-colors">
                <div className="flex flex-col md:flex-row items-start gap-6">
                  <div className={`flex-shrink-0 w-16 h-16 rounded-xl bg-gradient-to-br ${step.color} flex items-center justify-center`}>
                    <step.icon className="w-8 h-8 text-white" />
                  </div>

                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-3">
                      <span className="text-5xl font-bold text-slate-700">{step.number}</span>
                      <h3 className="text-2xl font-bold text-white">{step.title}</h3>
                    </div>
                    <p className="text-slate-300 text-lg">{step.description}</p>
                  </div>

                  <CheckCircle2 className="flex-shrink-0 w-6 h-6 text-emerald-400" />
                </div>
              </Card>

              {index < steps.length - 1 && (
                <div className="flex justify-center my-4">
                  <div className="w-1 h-12 bg-gradient-to-b from-slate-700 to-transparent" />
                </div>
              )}
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
