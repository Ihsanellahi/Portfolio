"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";

type Step = { title: string; desc: string };

type Props = {
  title: string;
  eyebrow?: string;
  intro: string;
  heroImage?: string;
  heroImageAlt?: string;
  problem: string;
  solution: string;
  steps: Step[];
  tools: string[];
  outcomes: string[];
  liveUrl?: string;
  repoUrl?: string;
};

export default function WorkCaseStudy({
  title,
  eyebrow = "ELECTRIC FUTURE · CASE STUDY",
  intro,
  heroImage,
  heroImageAlt,
  problem,
  solution,
  steps,
  tools,
  outcomes,
  liveUrl,
  repoUrl,
}: Props) {
  return (
    <div className="bg-black text-white min-h-screen px-6 md:px-20 py-24">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="max-w-4xl"
      >
        <span className="text-xs font-semibold tracking-widest text-blue-400">{eyebrow}</span>
        <h1 className="text-5xl md:text-6xl font-bold leading-tight mt-3">{title}</h1>
        <p className="text-gray-400 mt-6 text-lg">{intro}</p>
      </motion.div>

      {heroImage && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-12 rounded-2xl overflow-hidden border border-white/10 max-w-5xl"
        >
          <Image
            src={heroImage}
            alt={heroImageAlt || title}
            width={1400}
            height={700}
            className="w-full h-auto"
          />
        </motion.div>
      )}

      <div className="mt-16 grid md:grid-cols-2 gap-8">
        <div className="border border-white/10 rounded-2xl p-8 bg-white/5">
          <h2 className="text-2xl font-semibold text-red-400">Problem</h2>
          <p className="text-gray-300 mt-4 leading-relaxed">{problem}</p>
        </div>
        <div className="border border-white/10 rounded-2xl p-8 bg-white/5">
          <h2 className="text-2xl font-semibold text-green-400">Solution</h2>
          <p className="text-gray-300 mt-4 leading-relaxed">{solution}</p>
        </div>
      </div>

      <h2 className="text-3xl font-bold mt-20">How it works</h2>
      <div className="mt-8 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {steps.map((s, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.05 }}
            className="p-6 rounded-xl bg-zinc-900 border border-zinc-800"
          >
            <span className="text-sm text-blue-400 font-semibold">Step {i + 1}</span>
            <h3 className="font-semibold mt-1">{s.title}</h3>
            <p className="text-gray-400 text-sm mt-2">{s.desc}</p>
          </motion.div>
        ))}
      </div>

      <div className="mt-16 grid md:grid-cols-2 gap-8">
        <div className="border border-white/10 rounded-2xl p-8 bg-white/5">
          <h2 className="text-2xl font-semibold text-blue-400">Tools</h2>
          <div className="flex flex-wrap gap-2 mt-4">
            {tools.map((t, i) => (
              <span key={i} className="px-3 py-1 rounded-full text-sm bg-blue-500/10 text-blue-300 border border-blue-500/20">{t}</span>
            ))}
          </div>
        </div>
        <div className="border border-white/10 rounded-2xl p-8 bg-white/5">
          <h2 className="text-2xl font-semibold text-purple-400">Outcome</h2>
          <ul className="text-gray-300 mt-4 space-y-2">
            {outcomes.map((o, i) => (
              <li key={i}>• {o}</li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mt-16 flex flex-wrap gap-4">
        <Link href="/#projects" className="px-6 py-2 rounded-xl border border-white/20 hover:bg-white hover:text-black transition">
          ← All projects
        </Link>
        {liveUrl && (
          <a
            href={liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 transition"
          >
            View Live Demo →
          </a>
        )}
        {repoUrl && (
          <a
            href={repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-2 rounded-xl border border-white/20 hover:bg-white hover:text-black transition"
          >
            View Code →
          </a>
        )}
        <Link href="/#contact" className="px-6 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 transition">
          Work with me
        </Link>
      </div>
    </div>
  );
}
