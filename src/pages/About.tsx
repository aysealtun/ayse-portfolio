import { motion } from 'framer-motion';
import { User, Code, Smartphone, Globe } from 'lucide-react';

const About = () => {
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { staggerChildren: 0.2 }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, x: -20 },
        visible: {
            opacity: 1,
            x: 0,
            transition: { duration: 0.6 }
        }
    };

    return (
        <motion.div
            initial="hidden"
            animate="visible"
            variants={containerVariants}
            className="pt-40 pb-20 px-6 max-w-5xl mx-auto min-h-screen bg-[#050505]"
        >
            <motion.div variants={itemVariants} className="flex items-center space-x-4 mb-16">
                <div className="p-4 bg-white/5 border border-white/10 rounded-2xl text-purple-500 shadow-lg shadow-purple-500/10">
                    <User size={32} />
                </div>
                <h1 className="text-5xl font-black text-white tracking-tight">Hakkımda</h1>
            </motion.div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                <motion.div variants={itemVariants} className="lg:col-span-2 space-y-8">
                    <div className="glass-dark p-10 rounded-[2rem] border-white/5 relative overflow-hidden group">
                        <div className="absolute -inset-20 bg-purple-500/5 blur-[80px] group-hover:bg-purple-500/10 transition-colors" />
                        <h2 className="text-3xl font-bold text-white mb-6 relative z-10">Frontend Developer</h2>
                        <p className="text-gray-400 text-xl leading-relaxed relative z-10">
                            Yazılım geliştirme sürecimi, Yönetim Bilişim Sistemleri (MSc) eğitiminden gelen analitik disiplin ve kullanıcı odaklı stratejik bakış açısıyla yapılandırdım. Sektördeki 5 yıllık deneyimimle; bugün <span className="text-purple-400 font-bold">React, TypeScript ve Next.js</span> ekosisteminde ölçeklenebilir, performanslı ve modern web çözümleri üretmeye odaklanıyorum. Teknik yetkinliğimi, veriye dayalı analiz ve nitelikli kullanıcı deneyimi (UX) anlayışıyla birleştiriyorum.
                        </p>
                    </div>

                    <div className="glass-dark p-10 rounded-[2rem] border-white/5 italic relative overflow-hidden neon-border-orange">
                        <div className="absolute -inset-20 bg-orange-500/5 blur-[80px]" />
                        <p className="text-2xl text-gray-300 relative z-10">"Görsel estetikle yüksek performansı bir araya getirerek, kullanıcıyı merkeze alan etkileşimli web çözümleri geliştiriyorum."</p>
                    </div>
                </motion.div>

                <motion.div variants={itemVariants} className="space-y-6">
                    {[
                        { icon: Code, label: "Frontend", value: "React, Vite & Modern State Management", color: "text-blue-400" },
                        { icon: Globe, label: "Web", value: "Modern UI/UX & Creative Animations", color: "text-purple-400" },
                        { icon: Smartphone, label: "Mobile", value: "Responsive & Cross-Platform", color: "text-green-400" }
                    ].map((item, i) => (
                        <div key={i} className="glass-dark p-6 rounded-2xl border-white/5 flex items-center space-x-4">
                            <item.icon className={item.color} size={24} />
                            <div>
                                <div className="text-xs text-gray-500 uppercase font-black">{item.label}</div>
                                <div className="text-white font-bold">{item.value}</div>
                            </div>
                        </div>
                    ))}
                </motion.div>
            </div>
        </motion.div>
    );
};

export default About;
