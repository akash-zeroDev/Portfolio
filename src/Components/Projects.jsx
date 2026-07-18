import React from "react";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";

const projects = [
  {
    title: "BizPilot (AI-Powered Agentic OS)",
    description:
      "A highly responsive, multi-agent orchestration platform. It features complex REST API integrations (Gemini and Claude) across five distinct UI workflows, utilizing intricate state management to transform unstructured backend data into actionable frontend intelligence.",
    tech: ["React", "Redux", "WebWorkers", "HTML5 Canvas"],
    github: "https://github.com/droidDev-Ak/bizPilot.git",
    live: "#",
    image: "/bizpilot.png",
  },
  {
    title: "BitPipe (YouTube Downloader & Playlist Calculator)",
    description:
      "A highly resilient downloading tool engineered to bypass aggressive anti-bot systems using yt-dlp. It optimizes performance by reducing metadata extraction, automatically falling back to authenticated sessions for protected videos, and processing playlists asynchronously via background queues and Server-Sent Events (SSE) for live UI updates.",
    tech: ["Node.js", "FFmpeg", "Job Queues", "SSE"],
    github: "https://github.com/akash-zeroDev/BitPipe.git",
    live: "#",
    image: "/bitpipe.png",
  },
  {
    title: "Graphite / vedaAi (AI-Assessment Creator)",
    description:
      "A decoupled AI platform that utilizes Redis and BullMQ background queues to offload heavy computations, successfully bypassing serverless timeouts for automated grading and lesson summarization. It includes an AWS S3 ingestion pipeline for large PDFs, strict Zod data validation, and a Recharts dashboard for visualizing complex LLM metrics.",
    tech: ["Next.js", "TypeScript", "Redis", "BullMQ", "AWS S3", "REST API", "Gemini API"],
    github: "https://github.com/akash-zeroDev/vedaAi",
    live: "https://graphite-edu.vercel.app/",
    image: "/graphite.png",
  },
  {
    title: "Real-Time Multiplayer Chess Application",
    description:
      "Features a real-time backend to manage asynchronous move synchronization. It integrates Stockfish and OpenAI APIs for intelligent game validation and utilizes secure RESTful APIs with CORS and JWT authentication to manage robust user sessions and dynamic JSON data processing.",
    tech: ["Node.js", "Express", "Socket.io", "MongoDB", "OpenAI"],
    github: "#",
    live: "#",
    image: "/chess.png",
  },
  {
    title: "MemoryPrint (Snappyy)",
    description:
      "A digital Polaroid camera and virtual fridge application. Users can snap or upload photos, apply classic white frames and handwriting fonts, and interactively pin, drag, or rotate them on their screen. It is completely cloud-free and sign-up-free, storing everything locally on the device, with options to download watermarked prints.",
    tech: ["Local Storage", "Canvas API", "React"],
    github: "https://github.com/akash-zeroDev/snappyy.git",
    live: "#",
    image: "/memoryprint.png",
  },
  {
    title: "Secure Task Architecture (Task Manager)",
    description:
      "A secure, full-stack client-server application implementing JWT authentication and protected REST API routes to prevent unauthorized access. It is built for scalability, utilizing persistent NoSQL data management concepts.",
    tech: ["MongoDB", "Express", "React", "Node.js", "JWT"],
    github: "https://github.com/akash-zeroDev/task_manager.git",
    live: "#",
    image: "/taskmanager.png",
  },
];

export default function Projects() {
  return (
    <section className="relative w-full bg-[#020617] text-slate-400 py-32 overflow-hidden">

      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-indigo-500/5 blur-[120px] rounded-full pointer-events-none" />


      <div id="projects" className="absolute -top-24 h-1 w-full pointer-events-none" />

      <div className="max-w-6xl mx-auto px-10">
        

        <div className="flex items-center gap-6 mb-20">
          <h2 className="text-3xl md:text-4xl font-black text-white whitespace-nowrap">
            <span className="text-indigo-400 font-mono text-xl mr-2">04.</span> 
            Featured Work
          </h2>
          <div className="h-[1px] w-full max-w-md bg-slate-800"></div>
        </div>


        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="group relative flex flex-col rounded-lg bg-slate-900/20 border border-slate-800/50 overflow-hidden transition-all duration-500 hover:border-indigo-500/30"
            >

              <div className="relative h-56 overflow-hidden bg-slate-900/50">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover grayscale-[0.8] group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
                />
                <div className="absolute inset-0 bg-slate-900/40 group-hover:bg-transparent transition-colors duration-500" />
                
                {project.status && (
                  <div className="absolute top-4 right-4 px-3 py-1 text-[10px] font-mono font-bold uppercase tracking-tighter rounded border border-yellow-500/20 text-yellow-500/80 bg-yellow-500/5 backdrop-blur-md">
                    {project.status}
                  </div>
                )}
              </div>


              <div className="p-8 pt-6 flex flex-col grow">
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-xl font-bold text-slate-100 tracking-tight group-hover:text-indigo-400 transition-colors">
                    {project.title}
                  </h3>
                  <div className="flex gap-4 text-slate-500">
                    {project.github && project.github !== "#" && (
                      <a href={project.github} target="_blank" rel="noreferrer" className="hover:text-white transition-colors" title="View Source">
                        <FaGithub size={20} />
                      </a>
                    )}
                    {project.live && project.live !== "#" && (
                      <a href={project.live} target="_blank" rel="noreferrer" className="hover:text-white transition-colors" title="Live Demo">
                        <FaExternalLinkAlt size={18} />
                      </a>
                    )}
                  </div>
                </div>

                <p className="text-sm text-slate-400 leading-relaxed mb-6">
                  {project.description}
                </p>


                <div className="mt-auto flex flex-wrap gap-2">
                  {project.tech.map((t, i) => (
                    <span
                      key={i}
                      className="text-[11px] font-mono text-indigo-400/80 bg-indigo-500/5 px-2 py-0.5 rounded border border-indigo-500/10"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>


              <div className="absolute bottom-0 left-0 h-[2px] w-0 bg-indigo-500 group-hover:w-full transition-all duration-700"></div>
            </div>
          ))}
        </div>


        <div className="mt-20 text-center opacity-30">
           <p className="text-xs font-mono uppercase tracking-[0.4em]">
             // view more on github
           </p>
        </div>
      </div>
    </section>
  );
}