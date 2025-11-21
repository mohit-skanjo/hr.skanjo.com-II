"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Target, TrendingDown, Repeat, Shield, Clock, BarChart3 } from "lucide-react";
import { Card } from "@/components/ui/card";

const features = [
  {
    icon: Target,
    title: "Semantic Search, Not Keywords",
    description: "Understand skills and relevance contextually, not just matching buzzwords.",
    stat: "10x",
    statLabel: "More Accurate",
  },
  {
    icon: TrendingDown,
    title: "Reduce Sourcing Time by 70-80%",
    description: "Stop recreating talent pools. Instantly tap into your historical CV database.",
    stat: "70%",
    statLabel: "Time Saved",
  },
  {
    icon: Repeat,
    title: "Reuse CVs Up to 8 Months Old",
    description: "Perfect candidates from past searches are automatically surfaced for new roles.",
    stat: "8 mo",
    statLabel: "CV Lifespan",
  },
  {
    icon: Shield,
    title: "Your Data, Your Control",
    description: "CVs stay in your ecosystem. We index and vectorize—nothing is shared externally.",
    stat: "100%",
    statLabel: "Private",
  },
  {
    icon: Clock,
    title: "Real-Time Auto-Indexing",
    description: "New CVs from email or Drive are processed automatically as they arrive.",
    stat: "24/7",
    statLabel: "Monitoring",
  },
  {
    icon: BarChart3,
    title: "Skill Gap Analysis",
    description: "See exactly what matches and what's missing for every candidate vs. JD.",
    stat: "Deep",
    statLabel: "Insights",
  },
];

export default function FeaturesSection() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], ["5%", "-5%"]);

  return (
    <section
      ref={ref}
      id="features"
      className="relative min-h-screen flex items-center py-20 bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50"
    >
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true, amount: 0.3 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">
            Why This Changes Everything
          </h2>
          <p className="text-xl text-slate-700 max-w-3xl mx-auto">
            Convert every recruiter's inbox and Drive into a searchable, intelligent talent pool
          </p>
        </motion.div>

        <motion.div style={{ y }} className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 40, scale: 0.95 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              viewport={{ once: true, amount: 0.2 }}
            >
              <Card className="p-6 h-full bg-white/80 backdrop-blur-sm border-2 hover:border-indigo-300 hover:shadow-xl transition-all group">
                <div className="flex items-start justify-between mb-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform">
                    <feature.icon className="w-6 h-6 text-white" />
                  </div>
                  <div className="text-right">
                    <div className="text-2xl font-bold text-indigo-600">{feature.stat}</div>
                    <div className="text-xs text-slate-500">{feature.statLabel}</div>
                  </div>
                </div>
                
                <h3 className="text-lg font-semibold text-slate-900 mb-2">
                  {feature.title}
                </h3>
                <p className="text-slate-600 text-sm">{feature.description}</p>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
          className="mt-16 max-w-4xl mx-auto"
        >
          <Card className="p-8 md:p-12 bg-gradient-to-r from-indigo-600 to-purple-600 text-white border-0">
            <div className="text-center">
              <h3 className="text-3xl font-bold mb-4">
                The Bottom Line
              </h3>
              <p className="text-xl text-indigo-100 mb-6">
                Save money and time for your company by removing dependency on job boards. 
                Every CV you've ever received becomes instantly searchable and matchable.
              </p>
              <div className="flex flex-wrap justify-center gap-8 text-center">
                <div>
                  <div className="text-4xl font-bold text-yellow-300">$50K+</div>
                  <div className="text-indigo-200">Saved Per Year</div>
                </div>
                <div>
                  <div className="text-4xl font-bold text-yellow-300">80%</div>
                  <div className="text-indigo-200">Faster Sourcing</div>
                </div>
                <div>
                  <div className="text-4xl font-bold text-yellow-300">1000s</div>
                  <div className="text-indigo-200">CVs Activated</div>
                </div>
              </div>
            </div>
          </Card>
        </motion.div>
      </div>
    </section>
  );
}
