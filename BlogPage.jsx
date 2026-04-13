import React from "react";
import { motion } from "framer-motion";

const blogs = [
  {
    title: "Why Men's Mental Health is Ignored — And What We Can Do",
    date: "March 10, 2025",
    emoji: "🧠",
    summary:
      "Men are often told to 'man up' and suppress emotions. This toxic expectation leads to depression, substance abuse, and even suicide. Let's talk about why it matters and how we can change this narrative.",
    category: "Mental Health",
  },
  {
    title: "False 498A Cases: Know Your Rights",
    date: "February 25, 2025",
    emoji: "⚖️",
    summary:
      "Section 498A of the IPC was made to protect women from dowry harassment. However, it has been misused in many cases. This article explains what men should do if they face false allegations.",
    category: "Legal",
  },
  {
    title: "Domestic Violence Against Men: Breaking the Silence",
    date: "February 10, 2025",
    emoji: "🏠",
    summary:
      "Studies suggest 1 in 3 victims of domestic violence is male. Yet most men don't come forward due to social stigma. Read about signs, solutions, and where to get help.",
    category: "Awareness",
  },
  {
    title: "5 Self-Defense Moves Every Man Should Know",
    date: "January 28, 2025",
    emoji: "🥋",
    summary:
      "You don't need years of martial arts training to protect yourself. These 5 simple and effective techniques can help you stay safe in dangerous situations.",
    category: "Safety",
  },
  {
    title: "Dealing with Workplace Stress: A Guide for Men",
    date: "January 15, 2025",
    emoji: "💼",
    summary:
      "Workplace pressure, long hours, and lack of work-life balance are major contributors to mental health issues in men. Learn how to recognize stress and manage it effectively.",
    category: "Wellbeing",
  },
  {
    title: "How to Build a Support System as a Man",
    date: "January 5, 2025",
    emoji: "🤝",
    summary:
      "Many men struggle to ask for help or build meaningful friendships. In this article, we explore why male friendships matter and how to nurture them.",
    category: "Relationships",
  },
];

const categoryColors = {
  "Mental Health": "bg-purple-100 text-purple-700",
  Legal: "bg-yellow-100 text-yellow-700",
  Awareness: "bg-red-100 text-red-700",
  Safety: "bg-blue-100 text-blue-700",
  Wellbeing: "bg-green-100 text-green-700",
  Relationships: "bg-orange-100 text-orange-700",
};

const BlogPage = () => {
  return (
    <div className="max-w-5xl mx-auto p-6 mt-6 mb-6">
      <h1 className="text-4xl font-bold text-center text-[#1565C0] mb-2">📰 Rakshak Blog</h1>
      <p className="text-center text-gray-500 mb-8">
        Articles, awareness, and resources for men's safety and wellbeing.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {blogs.map((blog, i) => (
          <motion.div
            key={i}
            className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition cursor-pointer"
            whileHover={{ scale: 1.02 }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
          >
            <div className="flex justify-between items-start mb-3">
              <span className="text-3xl">{blog.emoji}</span>
              <span className={`text-xs font-semibold px-2 py-1 rounded-full ${categoryColors[blog.category]}`}>
                {blog.category}
              </span>
            </div>
            <h3 className="text-lg font-bold text-gray-800 mb-2">{blog.title}</h3>
            <p className="text-gray-500 text-sm mb-3">{blog.summary}</p>
            <p className="text-xs text-gray-400">{blog.date}</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default BlogPage;
