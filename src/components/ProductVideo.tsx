'use client';

import { motion } from 'framer-motion';
import { Play } from 'lucide-react';
import { useRef, useState } from 'react';

export const ProductVideo = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  const handlePlay = () => {
    if (videoRef.current) {
      videoRef.current.play();
      setIsPlaying(true);
    }
  };

  return (
    <section className="py-32 bg-[#191D2B] relative overflow-hidden">
      {/* Background Glows */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80vw] h-[50vw] bg-[#D4AF37]/5 blur-[150px] rounded-full pointer-events-none" />
      
      <div className="max-w-6xl mx-auto px-6 relative z-10">
        <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-black text-white mb-4 metallic-text">See It In Action</h2>
            <p className="text-slate-400 text-lg max-w-xl mx-auto">Experience the fluid workflow that is changing how salons operate.</p>
        </div>

        {/* Video Container */}
        <motion.div 
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="relative aspect-video rounded-[2rem] overflow-hidden border border-[#D4AF37]/20 shadow-[0_20px_80px_rgba(0,0,0,0.5)] group"
        >
            <video 
                ref={videoRef}
                poster="https://images.unsplash.com/photo-1585747860715-2ba37e788b70?q=80&w=2074&auto=format&fit=crop"
                className="w-full h-full object-cover"
                playsInline
                controls={isPlaying}
            >
                {/* Replace with your actual product demo video URL */}
                <source src="https://cdn.coverr.co/videos/coverr-a-barber-working-with-a-client-5520/1080p.mp4" type="video/mp4" />
            </video>

            {/* Play Button Overlay */}
            {!isPlaying && (
                <div className="absolute inset-0 bg-black/40 flex items-center justify-center group-hover:bg-black/30 transition-colors cursor-pointer" onClick={handlePlay}>
                    <div className="w-24 h-24 bg-[#D4AF37]/20 backdrop-blur-md rounded-full flex items-center justify-center border border-[#D4AF37]/50 group-hover:scale-110 transition-transform">
                        <div className="w-16 h-16 bg-[#D4AF37] rounded-full flex items-center justify-center shadow-lg pl-1">
                            <Play fill="black" size={32} className="text-black" />
                        </div>
                    </div>
                 </div>
            )}
        </motion.div>
      </div>
    </section>
  );
};