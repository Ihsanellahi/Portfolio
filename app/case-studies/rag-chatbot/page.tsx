"use client";

import { motion } from "framer-motion";
import Link from "next/link";

export default function RagChatbotCaseStudy() {
  return (
    <div className="bg-black text-white min-h-screen px-6 md:px-20 py-24">

      {/* HEADER */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="max-w-4xl"
      >
        <h1 className="text-5xl md:text-6xl font-bold leading-tight">
          RAG Based ChatBot System
        </h1>

        <p className="text-gray-400 mt-6 text-lg">
          An AI-powered Retrieval-Augmented Generation chatbot that transforms
          business documents into an intelligent knowledge assistant capable of
          answering customer and employee queries instantly using only company-specific data.
        </p>
      </motion.div>

      {/* GRID SECTIONS */}
      <div className="mt-20 grid md:grid-cols-2 gap-16">

        {/* PROBLEM */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="border border-white/10 rounded-2xl p-8 bg-white/5"
        >
          <h2 className="text-2xl font-semibold text-red-400">
            Problem
          </h2>

          <p className="text-gray-300 mt-4 leading-relaxed">
            Businesses spend countless hours answering repetitive questions related
            to policies, products, services, pricing, procedures, and internal
            documentation. Traditional chatbots provide generic responses and often
            fail to deliver accurate information from business-specific knowledge.
          </p>
        </motion.div>

        {/* SOLUTION */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="border border-white/10 rounded-2xl p-8 bg-white/5"
        >
          <h2 className="text-2xl font-semibold text-green-400">
            Solution
          </h2>

          <p className="text-gray-300 mt-4 leading-relaxed">
            We developed a Retrieval-Augmented Generation (RAG) chatbot that
            automatically ingests business documents, converts them into vector
            embeddings, retrieves relevant information in real time, and generates
            accurate responses grounded strictly in the organization's own data.
          </p>
        </motion.div>

        {/* TECH STACK */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="border border-white/10 rounded-2xl p-8 bg-white/5"
        >
          <h2 className="text-2xl font-semibold text-blue-400">
            Tech Stack
          </h2>

          <ul className="text-gray-300 mt-4 space-y-2">
            <li>• n8n Automation Workflows</li>
            <li>• OpenAI GPT-4o-mini</li>
            <li>• OpenAI Embeddings</li>
            <li>• Pinecone Vector Database</li>
            <li>• Google Drive Document Storage</li>
            <li>• Memory Buffer for Context Retention</li>
            <li>• Webhooks for Real-Time Processing</li>
          </ul>
        </motion.div>

        {/* KEY FEATURES */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="border border-white/10 rounded-2xl p-8 bg-white/5"
        >
          <h2 className="text-2xl font-semibold text-purple-400">
            Key Features
          </h2>

          <ul className="text-gray-300 mt-4 space-y-2">
            <li>• Automated document ingestion pipeline</li>
            <li>• Semantic vector embedding generation</li>
            <li>• Intelligent context retrieval</li>
            <li>• Accurate AI-powered response generation</li>
            <li>• Multi-turn conversational memory</li>
            <li>• Business-specific knowledge grounding</li>
            <li>• Plug-and-play for any industry</li>
            <li>• Scalable knowledge base updates</li>
          </ul>
        </motion.div>

      </div>

      {/* IMPACT SECTION */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="mt-20 border border-white/10 rounded-2xl p-10 bg-gradient-to-r from-blue-900/20 to-transparent"
      >
        <h2 className="text-3xl font-semibold">
          Impact
        </h2>

        <p className="text-gray-300 mt-4 max-w-3xl leading-relaxed">
          The system reduces repetitive query handling by up to 95%, delivers
          instant and accurate answers, improves customer experience, and enables
          organizations to scale support operations without increasing staffing
          costs. By grounding every response in company-owned knowledge, the
          chatbot acts as a secure AI assistant tailored specifically to the
          business.
        </p>
      </motion.div>

      <div className="mt-16 flex gap-4">
        <Link href="/#projects" className="px-6 py-2 rounded-xl border border-white/20 hover:bg-white hover:text-black transition">
          ← All projects
        </Link>
        <Link href="/#contact" className="px-6 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 transition">
          Work with me
        </Link>
      </div>

    </div>
  );
}

