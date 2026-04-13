import { motion } from 'framer-motion';
import { Layout, ArrowRight } from 'lucide-react';

const Projects = () => {
    const projects = [
        { id: 1, title: "Maximiles Black", video: "./videos/project1.mov", color: "cyan", techs: ["HTML", "CSS", "JS", "GSAP"], link: "https://github.com/aysealtun/" },
        { id: 2, title: "Vestel", video: "./videos/project2.mov", color: "orange", techs: ["HTML", "CSS", "JS", "GSAP"], link: "https://github.com/aysealtun/" },
        { id: 3, title: "Schroders", video: "./videos/project3.mov", color: "green", techs: ["HTML", "CSS", "JS", "GSAP"], link: "https://github.com/aysealtun/" },
        { id: 4, title: "Beko", video: "./videos/project4.mov", color: "pink", techs: ["HTML", "CSS", "JS", "GSAP", "Anime.js"], link: "https://github.com/aysealtun/beko-conversational-ad-300x250" },
        { id: 5, title: "Nestle", video: "./videos/project5.mov", color: "purple", techs: ["HTML", "CSS", "JS", "GSAP", "Anime.js"], link: "https://github.com/aysealtun/nesfit-conversational-ad-300x250" }
    ];

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.2
            }
        }
    };

    const cardVariants = {
        hidden: { opacity: 0, y: 30, scale: 0.95 },
        visible: {
            opacity: 1,
            y: 0,
            scale: 1,
            transition: {
                duration: 0.6,
                ease: [0.215, 0.61, 0.355, 1] as any
            }
        }
    };

    return (
        <motion.div
            initial="hidden"
            animate="visible"
            variants={containerVariants}
            className="pt-40 pb-20 px-6 max-w-7xl mx-auto min-h-screen bg-[#050505]"
        >
            <motion.div
                variants={cardVariants}
                className="flex items-center space-x-4 mb-20"
            >
                <div className="p-4 bg-white/5 border border-white/10 rounded-2xl text-white">
                    <Layout size={32} />
                </div>
                <div>
                    <h1 className="text-5xl font-black text-white tracking-tight">Projelerim</h1>
                    <p className="text-gray-500 mt-2 font-medium">Animasyonlarla zenginleştirilmiş projeler.</p>
                </div>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                {projects.map((project) => (
                    <motion.div
                        key={project.id}
                        variants={cardVariants}
                        whileHover={{ y: -8, transition: { duration: 0.2 } }}
                        className={`group relative overflow-hidden rounded-[2rem] glass-dark p-6 transition-all duration-500 neon-border-${project.color}`}
                    >
                        {/* Background subtle glow */}
                        <div className={`absolute -inset-40 bg-neon-${project.color}/5 blur-[100px] group-hover:bg-neon-${project.color}/10 transition-colors duration-700`} />

                        <div className="relative z-10 flex flex-col h-full bg-[#050505]">
                            {/* Video Container (300x250 Banner Proportions) */}
                            <div className="relative w-full aspect-[300/250] mb-6 overflow-hidden rounded-2xl border border-white/10 bg-black/60 shadow-2xl">
                                <video
                                    src={project.video}
                                    autoPlay
                                    loop
                                    muted
                                    playsInline
                                    className="w-full h-full object-cover opacity-100 transition-opacity duration-500"
                                />
                                <div className={`absolute inset-0 bg-neon-${project.color}/10 pointer-events-none mix-blend-overlay`} />
                            </div>

                            {/* <div className={`text-[10px] font-bold tracking-[0.2em] uppercase mb-2 text-neon-${project.color} opacity-70`}>
                                Proje {project.id}
                            </div> */}

                            <h3 className="text-2xl font-black text-white mb-6 leading-tight group-hover:text-neon-cyan transition-colors">
                                {project.title}
                            </h3>

                            <div className="mt-auto flex items-center justify-between border-t border-white/5 pt-6">
                                <div className="flex flex-wrap gap-2">
                                    {project.techs.map((tech, index) => (
                                        <span key={index} className="px-3 py-1 bg-white/5 text-gray-400 rounded-lg text-[10px] font-black tracking-wider border border-white/5">
                                            {tech}
                                        </span>
                                    ))}
                                </div>
                                <motion.a
                                    href={project.link}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    whileHover={{ x: 5 }}
                                    className="text-white hover:text-neon-orange transition-colors p-2"
                                >
                                    <ArrowRight size={20} />
                                </motion.a>
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>
        </motion.div>
    );
};

export default Projects;
