import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, Github, Linkedin, CheckCircle2, AlertCircle } from 'lucide-react';
import emailjs from '@emailjs/browser';

const Contact = () => {
    const form = useRef<HTMLFormElement>(null);
    const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');

    const sendEmail = (e: React.FormEvent) => {
        e.preventDefault();

        // Çevresel değişkenler (.env) üzerinden bilgileri çekiyoruz (Güvenlik için)
        const SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID;
        const TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
        const PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

        if (!SERVICE_ID || !TEMPLATE_ID || !PUBLIC_KEY) {
            console.error("EmailJS credentials are missing setup your .env.local file.");
            setStatus('error');
            setTimeout(() => setStatus('idle'), 5000);
            return;
        }

        if (!form.current) return;

        setStatus('sending');

        emailjs.sendForm(SERVICE_ID, TEMPLATE_ID, form.current, PUBLIC_KEY)
            .then((result) => {
                console.log("SUCCESS!", result.status, result.text);
                setStatus('success');
                form.current?.reset();
                setTimeout(() => setStatus('idle'), 5000);
            }, (error) => {
                console.error("FAILED...", error);
                // Hata detayını konsolda görmek için:
                if (error.text) console.error("Error text:", error.text);

                setStatus('error');
                setTimeout(() => setStatus('idle'), 5000);
            });
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="pt-40 pb-20 px-6 max-w-5xl mx-auto min-h-screen bg-[#050505]"
        >
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
                <div>
                    <h1 className="text-6xl font-black text-white mb-8 tracking-tight">İletişime Geçin</h1>
                    {/* <p className="text-xl text-gray-400 mb-12 leading-relaxed font-medium">
                        İletişime geçebilirsiniz.
                    </p> */}

                    <div className="space-y-6">
                        {[
                            { icon: Github, label: "GitHub", handle: "@aysealtun", color: "neon-border-cyan", link: "https://github.com/aysealtun" },
                            { icon: Linkedin, label: "LinkedIn", handle: "aysealtun", color: "neon-border-orange", link: "https://www.linkedin.com/in/aysealtun/" }
                        ].map((social, i) => (
                            <motion.a
                                key={i}
                                href={social.link}
                                target="_blank"
                                rel="noopener noreferrer"
                                whileHover={{ x: 10 }}
                                className={`flex items-center space-x-4 glass-dark p-6 rounded-2xl ${social.color} transition-all duration-300`}
                            >
                                <social.icon className="text-white" size={24} />
                                <div>
                                    <div className="text-xs text-gray-500 uppercase font-black">{social.label}</div>
                                    <div className="text-white font-bold">{social.handle}</div>
                                </div>
                            </motion.a>
                        ))}
                    </div>
                </div>

                <div className="relative">
                    {/* Background Glow */}
                    <div className="absolute -inset-10 bg-[#C8A2C8]/10 blur-[100px] rounded-full -z-10" />

                    <form ref={form} onSubmit={sendEmail} className="space-y-6 glass-dark p-10 rounded-[2.5rem] border-white/5 relative z-10">
                        <div>
                            <label className="block text-xs font-black text-gray-500 uppercase mb-3 ml-2 tracking-widest">Ad - Soyad</label>
                            <input
                                required
                                name="from_name"
                                type="text"
                                placeholder="Adınız Soyadınız"
                                className="w-full px-8 py-5 bg-white/5 border border-white/10 rounded-2xl text-white focus:border-blue-500/50 focus:bg-white/10 transition-all outline-none font-medium"
                            />
                        </div>
                        <div>
                            <label className="block text-xs font-black text-gray-500 uppercase mb-3 ml-2 tracking-widest">E-posta</label>
                            <input
                                required
                                name="from_email"
                                type="email"
                                placeholder="merhaba@ornek.com"
                                className="w-full px-8 py-5 bg-white/5 border border-white/10 rounded-2xl text-white focus:border-blue-500/50 focus:bg-white/10 transition-all outline-none font-medium"
                            />
                        </div>
                        <div>
                            <label className="block text-xs font-black text-gray-500 uppercase mb-3 ml-2 tracking-widest">Mesaj</label>
                            <textarea
                                required
                                name="message"
                                rows={4}
                                placeholder="Mesajınızı buraya yazın..."
                                className="w-full px-8 py-5 bg-white/5 border border-white/10 rounded-2xl text-white focus:border-blue-500/50 focus:bg-white/10 transition-all outline-none resize-none font-medium"
                            />
                        </div>

                        <AnimatePresence mode="wait">
                            {status === 'success' && (
                                <motion.div
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0 }}
                                    className="flex items-center space-x-2 text-green-400 font-bold bg-green-400/10 p-4 rounded-xl"
                                >
                                    <CheckCircle2 size={20} />
                                    <span>Mesajınız başarıyla gönderildi!</span>
                                </motion.div>
                            )}
                            {status === 'error' && (
                                <motion.div
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0 }}
                                    className="flex items-center space-x-2 text-red-400 font-bold bg-red-400/10 p-4 rounded-xl"
                                >
                                    <AlertCircle size={20} />
                                    <span>Bir hata oluştu. Lütfen tekrar deneyin.</span>
                                </motion.div>
                            )}
                        </AnimatePresence>

                        <div className="flex justify-center mt-8">
                            <button
                                disabled={status === 'sending'}
                                type="submit"
                                className={`group relative px-10 py-4 font-black rounded-full transition-all flex items-center justify-center space-x-3 shadow-[0_0_30px_rgba(200,162,200,0.3)] ${status === 'sending'
                                        ? 'bg-gradient-to-r from-[#FFD1DC] to-[#C8A2C8] cursor-wait opacity-80 animate-pulse text-black'
                                        : 'bg-gradient-to-r from-[#FFD1DC] to-[#C8A2C8] hover:scale-105 active:scale-95 text-black'
                                    }`}
                            >
                                <span className="relative z-10 text-base">
                                    {status === 'sending' ? 'Gönderiliyor...' : 'Mesaj Gönder'}
                                </span>
                                {status !== 'sending' && <Send className="relative z-10" size={20} />}
                                <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-20 transition-opacity rounded-full pointer-events-none" />
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </motion.div>
    );
};

export default Contact;
