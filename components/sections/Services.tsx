'use client';

import { motion } from 'framer-motion';
import { useRef } from 'react';
import { TextReveal } from '@/components/ui/TextReveal';
import { Marquee } from '@/components/ui/Marquee';

const services = [
    {
        number: '01',
        title: 'Lead Generation',
        description: 'We help businesses attract high-quality leads through targeted marketing strategies, paid advertising, and optimized digital campaigns designed to turn attention into real customers. Building scalable systems that bring qualified leads and consistent business growth.',
        skills: ['Meta Ads Campaigns', 'Landing Page Optimization', 'Audience Targeting & Retargeting']
    },
    {
        number: '02',
        title: 'Paid Advertising Campaigns',
        description: 'We create high-performing ad campaigns that help businesses increase visibility, drive sales, and reach the right audience through strategic digital advertising.',
        skills: ['Meta Ads Management', 'Google Ads Campaigns', 'Performance Tracking & Optimization']
    },
    {
        number: '03',
        title: 'Landing Page Funnels',
        description: 'We create optimized landing page funnels that guide visitors toward taking action — helping businesses increase conversions, generate leads, and improve customer acquisition.',
        skills: ['High-Converting Landing Pages', 'Sales Funnel Strategy', 'CTA & Conversion Optimization']
    }
];

export default function Services() {
    const containerRef = useRef(null);

    return (
        <section ref={containerRef} id="services" className="min-h-screen py-20 px-6 relative overflow-hidden">
            {/* Background Marquee */}
            <div className="absolute top-0 left-0 right-0 mt-20">
                <Marquee text="VANTIK MEDIA" className="w-full" />
            </div>

            <div className="max-w-7xl mx-auto relative z-10">
                {/* Section Title */}
                <div className="mb-20">
                    <TextReveal className="text-5xl md:text-7xl lg:text-8xl font-bold mb-8">
                        WHAT I DO /
                    </TextReveal>

                    <div className="flex flex-col md:flex-row md:items-start gap-8 mt-12">
                        <p className="text-xs text-gray-500 uppercase tracking-widest mt-2 shrink-0">(SERVICES)</p>
                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: 0.2 }}
                            className="text-base md:text-lg text-gray-300 max-w-2xl leading-relaxed"
                        >
                            We specialize in building scalable digital marketing campaigns that are fast, reliable, and targeted.
                            With a solid foundation in lead generation and paid advertising, we help bring brands to life and ensure consistent business growth.
                        </motion.p>
                    </div>
                </div>

                {/* Services Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
                    {services.map((service, index) => (
                        <motion.div
                            key={service.number}
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-10%" }}
                            transition={{ duration: 0.8, delay: index * 0.2, ease: [0.25, 1, 0.5, 1] }}
                            className="group"
                        >
                            <div className="border-l-2 border-white/20 pl-8 hover:border-white/60 transition-colors duration-500">
                                {/* Number */}
                                <div className="overflow-hidden mb-6">
                                    <motion.div
                                        initial={{ y: "100%" }}
                                        whileInView={{ y: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ duration: 0.6, delay: index * 0.2 + 0.1 }}
                                    >
                                        <span className="text-6xl md:text-7xl font-bold text-gray-800 group-hover:text-gray-600 transition-colors duration-500">
                                            ({service.number})
                                        </span>
                                    </motion.div>
                                </div>

                                {/* Title */}
                                <h3 className="text-2xl md:text-3xl font-bold mb-4 group-hover:text-gray-300 transition-colors duration-300">
                                    {service.title}
                                </h3>

                                {/* Description */}
                                <p className="text-gray-400 mb-6 leading-relaxed">
                                    {service.description}
                                </p>

                                {/* Skills */}
                                <div className="space-y-2">
                                    {service.skills.map((skill, idx) => (
                                        <div key={idx} className="flex items-center gap-3">
                                            <span className="text-xs text-gray-600">0{idx + 1}</span>
                                            <span className="text-sm text-gray-300">{skill}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
