"use client";

import Image from "next/image";
import { AtSign, ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";
import { SectionHeading } from "@/components/ui";

const posts = [
  {
    "src": "/images/little-something/diya-table.jpg",
    "title": "A Little Something",
    "url": "https://www.instagram.com/p/DfqxBKoErTx/"
  },
  {
    "src": "/images/little-something/wall-of-notes.jpg",
    "title": "A Little Something",
    "url": "https://www.instagram.com/p/DfqxBKoErTx/"
  },
  {
    "src": "/images/gallery/event-06.jpg",
    "title": "The Receipt Never Lies",
    "url": "https://www.instagram.com/p/Da-ZH9Jkv0Y/"
  },
  {
    "src": "/images/gallery/event-02.jpg",
    "title": "The Receipt Never Lies",
    "url": "https://www.instagram.com/p/Da-ZH9Jkv0Y/"
  },
  {
    "src": "",
    "title": "The Brew Room",
    "url": "https://www.instagram.com/p/Den4fc4klPS/"
  },
  {
    "src": "/images/christmas-a-la-carte/menu-and-candle.jpg",
    "title": "Christmas à la Carte",
    "url": "https://www.instagram.com/reel/DhIPQAQyjwH/"
  }
];

export function InstagramPreview() {
  return (
    <section className="bg-cream-deep/50 px-5 py-20 md:px-8 md:py-24">
      <div className="mx-auto max-w-7xl">
        <SectionHeading index="05" eyebrow="Follow Along" title={<>@thebrewtheory.co</>} align="center" />
        <div className="mt-4 flex justify-center">
          <a
            href="https://instagram.com/thebrewtheory.co"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm font-semibold text-blush-deep hover:text-brown"
          >
            <AtSign size={16} /> See every event as it happens
          </a>
        </div>

        <div className="mt-10 grid grid-cols-3 gap-3 sm:grid-cols-6">
          {posts.map((post, i) => (
            <motion.a
              key={i}
              href={post.url}
              aria-label={`View ${post.title} on Instagram`}
              target="_blank"
              rel="noopener noreferrer"
              whileHover="hover"
              className="group relative flex aspect-square items-center justify-center overflow-hidden rounded-xl bg-cream-deep text-brown"
            >
              <motion.span variants={{ hover: { scale: 1.12 } }} transition={{ duration: 0.4 }} className="absolute inset-0">
                {post.src ? (
                  <Image src={post.src} alt={post.title} fill sizes="(max-width: 640px) 33vw, 17vw" className="object-cover" />
                ) : (
                  <div className={`flex h-full flex-col items-center justify-center gap-2 p-3 text-center text-white bg-[#201713]`}>
                    <span className="text-[10px] uppercase tracking-widest">The Brew Theory</span>
                    <span className="font-display text-lg leading-tight md:text-2xl">{post.title}</span>
                    <ArrowUpRight size={16} />
                  </div>
                )}
              </motion.span>
              <motion.div
                variants={{ hover: { opacity: 1 } }}
                initial={{ opacity: 0 }}
                transition={{ duration: 0.25 }}
                className="absolute inset-0 flex items-end justify-end bg-gradient-to-t from-brown/70 via-brown/10 to-transparent p-2"
              >
                <motion.span
                  variants={{ hover: { x: 0, opacity: 1 } }}
                  initial={{ x: -6, opacity: 0 }}
                  transition={{ duration: 0.25 }}
                  className="flex h-6 w-6 items-center justify-center rounded-full bg-white text-brown"
                >
                  <ArrowUpRight size={13} />
                </motion.span>
              </motion.div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
