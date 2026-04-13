import ProfileDemo from './ProfileDemo';
import { motion } from 'framer-motion';

const Home = () => {
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.3,
                delayChildren: 0.2
            }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 30 },
        visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.8, ease: "easeOut" as any }
        }
    };

    return (
        <motion.div
            initial="hidden"
            animate="visible"
            variants={containerVariants}
            className="pt-32 min-h-screen w-full flex flex-col mesh-gradient"
        >
            <motion.div variants={itemVariants}>
                <ProfileDemo />
            </motion.div>

            <motion.div
                variants={itemVariants}
                className="flex-grow flex items-center justify-center p-10 overflow-hidden relative"
            >
            </motion.div>
        </motion.div>
    );
};

export default Home;
