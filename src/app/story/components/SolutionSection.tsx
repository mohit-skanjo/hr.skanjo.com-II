"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Sparkles, Database, Search, Zap } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export default function SolutionSection() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], ["5%", "-5%"]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.8, 1, 0.8]);

  return (
    <section
      ref={ref}
      id="solution"
      className="relative min-h-screen flex items-center py-20 bg-gradient-to-br from-emerald-50 to-teal-50 overflow-hidden"
    >
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          style={{ y }}
          className="absolute top-20 right-10 w-72 h-72 bg-emerald-300/20 rounded-full blur-3xl"
        />
        <motion.div
          style={{ y: useTransform(scrollYProgress, [0, 1], ["-5%", "5%"]) }}
          className="absolute bottom-20 left-10 w-96 h-96 bg-teal-300/20 rounded-full blur-3xl"
        />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true, amount: 0.3 }}
          className="text-center mb-16"
        >
          <Badge className="mb-4 bg-emerald-500 hover:bg-emerald-600 text-white">
            <Sparkles className="w-4 h-4 mr-1" />
            AI-Powered Solution
          </Badge>
          <h2 className="text-4xl md:text-6xl font-bold text-slate-900 mb-6">
            Turn Chaos Into Your
            <br />
            <span className="text-emerald-600">Competitive Advantage</span>
          </h2>
          <p className="text-xl text-slate-700 max-w-3xl mx-auto">
            Skanjo automatically ingests, vectorizes, and organizes every CV from your 
            connected sources into an intelligent, searchable database.
          </p>
        </motion.div>

        <motion.div
          style={{ scale }}
          className="max-w-4xl mx-auto"
        >
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true, amount: 0.3 }}
            className="bg-white rounded-2xl shadow-2xl p-8 md:p-12 border-2 border-emerald-200"
          >
            <div className="grid md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Database className="w-8 h-8 text-emerald-600" />
                </div>
                <h3 className="text-lg font-semibold text-slate-900 mb-2">
                  Auto-Ingest
                </h3>
                <p className="text-slate-600 text-sm">
                  Connect Gmail & Drive once. Every CV is automatically captured and processed.
                </p>
              </div>

              <div className="text-center">
                <div className="w-16 h-16 bg-teal-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Sparkles className="w-8 h-8 text-teal-600" />
                </div>
                <h3 className="text-lg font-semibold text-slate-900 mb-2">
                  AI Vectorization
                </h3>
                <p className="text-slate-600 text-sm">
                  Each CV is converted into semantic embeddings with enriched metadata.
                </p>
              </div>

              <div className="text-center">
                <div className="w-16 h-16 bg-cyan-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Search className="w-8 h-8 text-cyan-600" />
                </div>
                <h3 className="text-lg font-semibold text-slate-900 mb-2">
                  Smart Matching
                </h3>
                <p className="text-slate-600 text-sm">
                  Upload a JD, get ranked matches with skill gaps and reasons in seconds.
                </p>
              </div>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              viewport={{ once: true }}
              className="mt-10 p-6 bg-gradient-to-r from-emerald-50 to-teal-50 rounded-xl border border-emerald-200"
            >
              <div className="flex items-start gap-3">
                <Zap className="w-6 h-6 text-emerald-600 flex-shrink-0 mt-1" />
                <div>
                  <p className="font-semibold text-slate-900 mb-1">
                    Real-Time Continuous Learning
                  </p>
                  <p className="text-slate-700 text-sm">
                    New CVs from emails and Drive are automatically indexed as they arrive. 
                    Your talent pool grows without any manual work.
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
