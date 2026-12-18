import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
    ArrowLeft,
    ArrowRight,
    ArrowUpRight,
    CheckCircle2,
    Clock,
    Quote,
    Layers,
    GitBranch,
    LayoutGrid,
    Sparkles,
    GraduationCap
} from 'lucide-react';
import { useSiteData } from '../hooks/useSiteData';

const CaseStudyDetail = () => {
    const { id } = useParams();
    const { data } = useSiteData();

    const caseStudies = data.caseStudies || [];
    const upcomingCaseStudies = data.upcomingCaseStudies || [];
    const coreProjects = data.coreProjects || [];

    const study = caseStudies.find(c => c.id === id);
    const upcoming = !study ? upcomingCaseStudies.find(u => u.id === id) : null;
    const coreProject = !study ? coreProjects.find(p => p.caseStudyId === id || p.id === id) : null;

    if (!study && !upcoming && !coreProject) {
        return (
            <div className="min-h-screen flex items-center justify-center px-6 text-center text-black">
                <div>
                    <h1 className="text-3xl font-syne font-bold mb-4">Case study not found</h1>
                    <Link
                        to="/case-studies"
                        className="inline-flex items-center gap-2 px-5 py-2.5 bg-black text-white rounded-lg font-syne font-bold text-sm uppercase"
                    >
                        <ArrowLeft size={16} /> Back to Case Studies
                    </Link>
                </div>
            </div>
        );
    }

    if (!study && (upcoming || coreProject)) {
        const title = upcoming?.title || coreProject?.title;
        const category = upcoming?.category || coreProject?.category;
        const scope = upcoming?.scope || coreProject?.description;

        return (
            <section className="min-h-screen pt-28 md:pt-32 pb-20 px-5 sm:px-8 md:px-12 max-w-5xl mx-auto text-black">
                <Link
                    to="/case-studies"
                    className="inline-flex items-center gap-2 text-black/60 hover:text-black transition-colors mb-8 sm:mb-10"
                >
                    <ArrowLeft size={20} /> Back to Case Studies
                </Link>

                <div className="bg-white border-2 border-black rounded-xl p-6 sm:p-8 md:p-12 shadow-[5px_5px_0px_0px_#000] md:shadow-[8px_8px_0px_0px_#000]">
                    <div className="flex flex-wrap items-center gap-3 mb-6">
                        <span className="px-3 py-1 bg-purple-100 border border-black/15 rounded-full text-xs font-mono text-purple-900">
                            {category}
                        </span>
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-yellow-200 border border-black rounded-full text-xs font-syne font-bold uppercase tracking-wider">
                            <Clock size={13} />
                            In Synthesis
                        </span>
                    </div>

                    <h1 className="text-3xl sm:text-4xl md:text-6xl font-syne font-bold mb-6">{title}</h1>
                    <p className="text-base sm:text-lg md:text-xl text-black/70 leading-relaxed mb-8">{scope}</p>

                    {coreProject?.highlights && (
                        <div className="mb-8 p-5 sm:p-6 bg-purple-50/60 border border-black/15 rounded-lg">
                            <h2 className="font-syne font-bold text-base sm:text-lg mb-4 uppercase tracking-wider">
                                Key Project Scope
                            </h2>
                            <ul className="space-y-2.5">
                                {coreProject.highlights.map((item, idx) => (
                                    <li key={idx} className="flex items-start gap-2.5 text-sm sm:text-base text-black/75">
                                        <CheckCircle2 size={18} className="text-purple-600 shrink-0 mt-0.5" />
                                        <span>{item}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    )}

                    <div className="pt-6 border-t border-black/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                        <span className="text-xs sm:text-sm font-mono text-black/55">
                            Full interactive case study write-up is currently being compiled.
                        </span>
                        <Link
                            to="/case-studies/guestpostlinks-admin"
                            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-black text-white rounded-lg font-syne font-bold text-xs uppercase tracking-wider"
                        >
                            Read Featured Case Study <ArrowUpRight size={15} />
                        </Link>
                    </div>
                </div>
            </section>
        );
    }

    const otherCaseStudies = caseStudies.filter(c => c.id !== study.id);

    return (
        <article className="min-h-screen pt-28 md:pt-32 pb-20 px-5 sm:px-8 md:px-12 max-w-6xl mx-auto text-black">
            <div className="flex flex-wrap justify-between items-center gap-4 mb-8 sm:mb-10">
                <Link
                    to="/case-studies"
                    className="inline-flex items-center gap-2 text-black/60 hover:text-black transition-colors"
                >
                    <ArrowLeft size={20} /> Back to Case Studies
                </Link>

                {study.liveReference && (
                    <a
                        href={study.liveReference}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-4 sm:px-5 py-2 sm:py-2.5 bg-black text-white rounded-full font-syne font-bold text-xs md:text-sm hover:bg-black/80 transition-colors"
                    >
                        Visit Live Site <ArrowUpRight size={16} />
                    </a>
                )}
            </div>

            {/* Hero Header */}
            <motion.div
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="mb-12 md:mb-14"
            >
                <div className="flex flex-wrap gap-2.5 mb-5">
                    <span className="px-3 py-1 bg-yellow-300 border border-black rounded-full text-xs font-syne font-bold uppercase tracking-wider">
                        {study.badge || 'Deep-Dive Case Study'}
                    </span>
                    <span className="px-3 py-1 bg-purple-100 border border-black/15 rounded-full text-xs font-mono text-purple-900">
                        {study.period}
                    </span>
                </div>

                <h1 className="text-3xl sm:text-5xl md:text-7xl font-syne font-bold leading-[1.05] mb-3 sm:mb-4">
                    {study.title}
                </h1>
                {study.subtitle && (
                    <p className="text-lg sm:text-2xl font-syne font-semibold text-purple-700 mb-4">
                        {study.subtitle}
                    </p>
                )}
                <p className="text-base sm:text-xl text-black/70 font-medium max-w-4xl leading-relaxed mb-8">
                    {study.summary}
                </p>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6 bg-white border-2 border-black rounded-xl p-5 sm:p-6 shadow-[4px_4px_0px_0px_#000]">
                    <div>
                        <div className="font-mono text-[11px] uppercase tracking-widest text-black/50 mb-1">Project / Client</div>
                        <div className="font-syne font-bold text-sm sm:text-base">{study.client}</div>
                    </div>
                    <div>
                        <div className="font-mono text-[11px] uppercase tracking-widest text-black/50 mb-1">Role</div>
                        <div className="font-syne font-bold text-sm sm:text-base">{study.role}</div>
                    </div>
                    <div>
                        <div className="font-mono text-[11px] uppercase tracking-widest text-black/50 mb-1">Scope & Platforms</div>
                        <div className="font-syne font-bold text-sm sm:text-base">{study.scale}</div>
                    </div>
                </div>
            </motion.div>

            {/* Scope / Impact Metrics */}
            {Array.isArray(study.metrics) && study.metrics.length > 0 && (
                <section className="mb-14 md:mb-16">
                    <h2 className="text-2xl md:text-3xl font-syne font-bold mb-6">At a Glance</h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
                        {study.metrics.map((metric, idx) => (
                            <div
                                key={idx}
                                className="bg-white border-2 border-black rounded-xl p-5 sm:p-6 shadow-[4px_4px_0px_0px_#a855f7] min-w-0 overflow-hidden"
                            >
                                <div className="text-2xl sm:text-[1.65rem] xl:text-3xl font-syne font-black leading-none tracking-tight break-words">
                                    {metric.value}
                                </div>
                                <div className="text-xs font-syne font-bold uppercase tracking-wider text-purple-700 mt-2.5 mb-1.5">
                                    {metric.label}
                                </div>
                                <p className="text-sm text-black/65 leading-relaxed">{metric.detail}</p>
                            </div>
                        ))}
                    </div>
                </section>
            )}

            {/* Project Overview (LMS / Narrative Case Studies) */}
            {Array.isArray(study.overview) && study.overview.length > 0 && (
                <section className="mb-14 md:mb-16">
                    <span className="font-mono text-xs uppercase tracking-[0.2em] text-purple-600 block mb-2">
                        01 · Context
                    </span>
                    <h2 className="text-2xl sm:text-3xl md:text-4xl font-syne font-bold mb-6">Project Overview</h2>
                    <div className="bg-white border-2 border-black rounded-xl p-6 sm:p-8 shadow-[4px_4px_0px_0px_#000] space-y-4 text-base sm:text-lg text-black/75 leading-relaxed">
                        {study.overview.map((paragraph, idx) => (
                            <p key={idx}>{paragraph}</p>
                        ))}
                    </div>
                </section>
            )}

            {/* Responsibilities */}
            {Array.isArray(study.responsibilities) && study.responsibilities.length > 0 && (
                <section className="mb-14 md:mb-16">
                    <span className="font-mono text-xs uppercase tracking-[0.2em] text-purple-600 block mb-2">
                        02 · Ownership
                    </span>
                    <h2 className="text-2xl sm:text-3xl md:text-4xl font-syne font-bold mb-6">My Responsibilities</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 sm:gap-4">
                        {study.responsibilities.map((item, idx) => (
                            <div
                                key={idx}
                                className="bg-white border border-black/15 rounded-xl p-4 sm:p-5 flex items-start gap-3 shadow-xs"
                            >
                                <CheckCircle2 size={18} className="text-purple-600 shrink-0 mt-0.5" />
                                <span className="text-sm sm:text-base text-black/80 leading-relaxed">{item}</span>
                            </div>
                        ))}
                    </div>
                </section>
            )}

            {/* Platform Architecture */}
            {Array.isArray(study.platformArchitecture) && study.platformArchitecture.length > 0 && (
                <section className="mb-14 md:mb-16">
                    <span className="font-mono text-xs uppercase tracking-[0.2em] text-purple-600 block mb-2">
                        03 · Surfaces
                    </span>
                    <h2 className="text-2xl sm:text-3xl md:text-4xl font-syne font-bold mb-6">Platform Architecture</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
                        {study.platformArchitecture.map((surface, idx) => (
                            <div
                                key={idx}
                                className="bg-white border-2 border-black rounded-xl p-6 sm:p-7 shadow-[4px_4px_0px_0px_#000]"
                            >
                                <div className="flex items-center gap-3 mb-3">
                                    <span className={`w-9 h-9 rounded-md ${surface.accent || 'bg-purple-200'} border border-black flex items-center justify-center font-syne font-black text-sm shrink-0`}>
                                        {surface.number}
                                    </span>
                                    <h3 className="text-lg sm:text-xl font-syne font-bold">{surface.title}</h3>
                                </div>
                                <p className="text-sm md:text-base text-black/70 leading-relaxed">
                                    {surface.description}
                                </p>
                            </div>
                        ))}
                    </div>
                </section>
            )}

            {/* UX Architecture Diagram & System Map */}
            {study.uxArchitecture && (
                <section className="mb-14 md:mb-16">
                    <span className="font-mono text-xs uppercase tracking-[0.2em] text-purple-600 block mb-2">
                        UX Architecture
                    </span>
                    <h2 className="text-2xl sm:text-3xl md:text-4xl font-syne font-bold mb-4">
                        Information & Role-Based UX Architecture
                    </h2>
                    <p className="text-base sm:text-lg text-black/65 max-w-3xl leading-relaxed mb-8">
                        {study.uxArchitecture.intro}
                    </p>

                    <div className="bg-white border-2 border-black rounded-xl p-5 sm:p-8 shadow-[6px_6px_0px_0px_#000] space-y-6">
                        {/* Layer 1: Unified Entry */}
                        <div className="bg-purple-50/80 border-2 border-black rounded-xl p-5 sm:p-6">
                            <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-purple-700 font-semibold mb-2">
                                <LayoutGrid size={15} />
                                <span>Layer 01 · Entry & Discovery</span>
                            </div>
                            <h3 className="text-lg sm:text-xl font-syne font-bold mb-2">
                                {study.uxArchitecture.entryLayer.title}
                            </h3>
                            <p className="text-sm text-black/70 mb-4">
                                {study.uxArchitecture.entryLayer.description}
                            </p>
                            <div className="flex flex-wrap gap-2">
                                {study.uxArchitecture.entryLayer.nodes.map((node, i) => (
                                    <span
                                        key={i}
                                        className="px-3 py-1 bg-white border border-black/20 rounded-full text-xs font-mono text-black/80"
                                    >
                                        {node}
                                    </span>
                                ))}
                            </div>
                        </div>

                        {/* Connector */}
                        <div className="flex items-center justify-center gap-2 text-xs font-mono uppercase tracking-widest text-black/45">
                            <GitBranch size={16} className="text-purple-600" />
                            <span>Role-Based Routing & Workflows</span>
                        </div>

                        {/* Layer 2: 3 Role Tracks */}
                        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
                            {study.uxArchitecture.roleTracks.map((track, idx) => (
                                <div
                                    key={idx}
                                    className={`${track.color || 'bg-gray-50'} border-2 border-black rounded-xl p-5 flex flex-col justify-between`}
                                >
                                    <div>
                                        <span className="inline-block px-2.5 py-0.5 bg-white border border-black rounded-full font-mono text-[10px] font-bold uppercase tracking-wider mb-3">
                                            {track.badge}
                                        </span>
                                        <h4 className="text-lg sm:text-xl font-syne font-bold mb-3">
                                            {track.role}
                                        </h4>

                                        {/* Step Flow */}
                                        <div className="space-y-2 mb-4">
                                            {track.flow.map((step, sIdx) => (
                                                <div
                                                    key={sIdx}
                                                    className="flex items-center gap-2 bg-white/90 border border-black/15 rounded-lg px-3 py-2 text-xs sm:text-sm font-medium"
                                                >
                                                    <span className="font-mono text-[11px] text-purple-700 font-bold">
                                                        0{sIdx + 1}
                                                    </span>
                                                    <ArrowRight size={12} className="text-black/40 shrink-0" />
                                                    <span>{step}</span>
                                                </div>
                                            ))}
                                        </div>
                                    </div>

                                    <p className="text-xs text-black/70 leading-relaxed pt-3 border-t border-black/15">
                                        {track.focus}
                                    </p>
                                </div>
                            ))}
                        </div>

                        {/* Layer 3: Shared Foundation */}
                        <div className="bg-black text-white rounded-xl p-5 sm:p-6">
                            <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-yellow-300 mb-3">
                                <Sparkles size={14} />
                                <span>Layer 03 · Unified System Core</span>
                            </div>
                            <h3 className="text-base sm:text-lg font-syne font-bold mb-4">
                                {study.uxArchitecture.foundationLayer.title}
                            </h3>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                                {study.uxArchitecture.foundationLayer.items.map((item, i) => (
                                    <div
                                        key={i}
                                        className="px-3.5 py-2.5 bg-white/10 border border-white/15 rounded-lg text-xs sm:text-sm text-white/90"
                                    >
                                        {item}
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </section>
            )}

            {/* Design Process (5-step LMS process) */}
            {Array.isArray(study.designProcess) && study.designProcess.length > 0 && (
                <section className="mb-14 md:mb-16">
                    <span className="font-mono text-xs uppercase tracking-[0.2em] text-purple-600 block mb-2">
                        04 · Methodology
                    </span>
                    <h2 className="text-2xl sm:text-3xl md:text-4xl font-syne font-bold mb-6">Design Process</h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
                        {study.designProcess.map((item, idx) => (
                            <div
                                key={idx}
                                className="bg-purple-50/70 border-2 border-black rounded-xl p-5 flex flex-col"
                            >
                                <span className="inline-block self-start px-2.5 py-1 bg-black text-white font-mono text-xs rounded mb-3">
                                    Step {item.step}
                                </span>
                                <h3 className="text-base sm:text-lg font-syne font-bold mb-2">{item.title}</h3>
                                <p className="text-xs sm:text-sm text-black/70 leading-relaxed">{item.description}</p>
                            </div>
                        ))}
                    </div>
                </section>
            )}

            {/* Key Design Challenges */}
            {Array.isArray(study.challenges) && study.challenges.length > 0 && (
                <section className="mb-14 md:mb-16">
                    <span className="font-mono text-xs uppercase tracking-[0.2em] text-purple-600 block mb-2">
                        05 · Problem Solving
                    </span>
                    <h2 className="text-2xl sm:text-3xl md:text-4xl font-syne font-bold mb-6">Key Design Challenges</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
                        {study.challenges.map((challenge, idx) => (
                            <div key={idx} className="bg-white border-2 border-black rounded-xl p-6 shadow-[4px_4px_0px_0px_#000]">
                                <div className="font-mono text-xs text-purple-600 mb-2">Challenge 0{idx + 1}</div>
                                <h3 className="text-lg sm:text-xl font-syne font-bold mb-3">{challenge.title}</h3>
                                <p className="text-sm md:text-base text-black/70 leading-relaxed">{challenge.description}</p>
                            </div>
                        ))}
                    </div>
                </section>
            )}

            {/* Problem Statement (GuestPostLinks style) */}
            {Array.isArray(study.problems) && study.problems.length > 0 && (
                <section className="mb-14 md:mb-16">
                    <span className="font-mono text-xs uppercase tracking-[0.2em] text-purple-600 block mb-2">
                        01 · Diagnosis
                    </span>
                    <h2 className="text-2xl sm:text-3xl md:text-4xl font-syne font-bold mb-6">The Problem Statement</h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
                        {study.problems.map((problem, idx) => (
                            <div key={idx} className="bg-white border border-black/15 rounded-xl p-5 sm:p-6 shadow-sm">
                                <div className="font-mono text-xs text-purple-600 mb-2">Pain Point 0{idx + 1}</div>
                                <h3 className="text-lg sm:text-xl font-syne font-bold mb-3">{problem.title}</h3>
                                <p className="text-sm md:text-base text-black/65 leading-relaxed">{problem.description}</p>
                            </div>
                        ))}
                    </div>
                </section>
            )}

            {/* User Research & Methodology (GuestPostLinks style) */}
            {Array.isArray(study.researchMethodology) && study.researchMethodology.length > 0 && (
                <section className="mb-14 md:mb-16">
                    <span className="font-mono text-xs uppercase tracking-[0.2em] text-purple-600 block mb-2">
                        02 · Discovery
                    </span>
                    <h2 className="text-2xl sm:text-3xl md:text-4xl font-syne font-bold mb-6">User Research & Methodology</h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
                        {study.researchMethodology.map((item, idx) => (
                            <div
                                key={idx}
                                className="bg-purple-50/70 border-2 border-black rounded-xl p-5 sm:p-6"
                            >
                                <span className="inline-block px-2.5 py-1 bg-black text-white font-mono text-xs rounded mb-4">
                                    Step {item.step}
                                </span>
                                <h3 className="text-lg sm:text-xl font-syne font-bold mb-2">{item.title}</h3>
                                <p className="text-sm md:text-base text-black/70 leading-relaxed">{item.description}</p>
                            </div>
                        ))}
                    </div>
                </section>
            )}

            {/* 4 Foundational Design Decisions (GuestPostLinks style) */}
            {Array.isArray(study.designDecisions) && study.designDecisions.length > 0 && (
                <section className="mb-14 md:mb-16">
                    <span className="font-mono text-xs uppercase tracking-[0.2em] text-purple-600 block mb-2">
                        03 · Architecture & Craft
                    </span>
                    <h2 className="text-2xl sm:text-3xl md:text-4xl font-syne font-bold mb-6">4 Foundational Design Decisions</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
                        {study.designDecisions.map((decision, idx) => (
                            <div
                                key={idx}
                                className="bg-white border-2 border-black rounded-xl p-6 sm:p-7 shadow-[4px_4px_0px_0px_#000] md:shadow-[5px_5px_0px_0px_#000]"
                            >
                                <div className="flex items-center gap-3 mb-3">
                                    <span className="w-9 h-9 rounded-md bg-yellow-300 border border-black flex items-center justify-center font-syne font-black text-sm shrink-0">
                                        {decision.number}
                                    </span>
                                    <h3 className="text-lg sm:text-xl font-syne font-bold">{decision.title}</h3>
                                </div>
                                <p className="text-sm md:text-base text-black/70 leading-relaxed">
                                    {decision.description}
                                </p>
                            </div>
                        ))}
                    </div>
                </section>
            )}

            {/* Business Outcome & Key Takeaways */}
            <section className="mb-14 md:mb-16">
                <span className="font-mono text-xs uppercase tracking-[0.2em] text-purple-600 block mb-2">
                    Results & Reflection
                </span>
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-syne font-bold mb-6">Outcome & Learnings</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6 mb-8">
                    {(study.outcomes || []).map((outcome, idx) => (
                        <div key={idx} className="bg-green-50 border-2 border-black rounded-xl p-5 sm:p-6">
                            <div className="flex items-center gap-2 mb-2">
                                <CheckCircle2 size={20} className="text-green-700 shrink-0" />
                                <h3 className="text-lg sm:text-xl font-syne font-bold">{outcome.title}</h3>
                            </div>
                            <p className="text-sm md:text-base text-black/70 leading-relaxed">{outcome.description}</p>
                        </div>
                    ))}
                </div>

                {/* UN SDG Connection (if present) */}
                {study.sdgConnection && (
                    <div className="mb-8 bg-yellow-50 border-2 border-black rounded-xl p-6 sm:p-8 shadow-[4px_4px_0px_0px_#000]">
                        <div className="flex items-center gap-2.5 mb-3">
                            <span className="w-9 h-9 rounded-lg bg-yellow-300 border border-black flex items-center justify-center shrink-0">
                                <GraduationCap size={18} />
                            </span>
                            <div>
                                <div className="font-mono text-[11px] uppercase tracking-widest text-black/60">
                                    UN Sustainable Development Goals
                                </div>
                                <h3 className="text-lg sm:text-xl font-syne font-bold">
                                    {study.sdgConnection.goal}
                                </h3>
                            </div>
                        </div>
                        <p className="text-sm md:text-base text-black/75 leading-relaxed">
                            {study.sdgConnection.description}
                        </p>
                    </div>
                )}

                {study.keyTakeaway && (
                    <div className="bg-black text-white rounded-xl p-6 sm:p-8 md:p-10 border-2 border-black shadow-[5px_5px_0px_0px_#a855f7] md:shadow-[6px_6px_0px_0px_#a855f7]">
                        <Quote size={26} className="text-yellow-400 mb-4" />
                        <p className="text-base sm:text-lg md:text-2xl font-syne font-medium leading-relaxed">
                            “{study.keyTakeaway}”
                        </p>
                        <div className="mt-4 font-mono text-xs uppercase tracking-widest text-white/60">
                            My Takeaway — Jeel Thumar
                        </div>
                    </div>
                )}
            </section>

            {/* Explore Other Case Studies & Synthesis Pipeline */}
            {(otherCaseStudies.length > 0 || upcomingCaseStudies.length > 0) && (
                <section className="pt-10 border-t border-black/15 space-y-6">
                    {otherCaseStudies.length > 0 && (
                        <div>
                            <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-purple-700 mb-4">
                                <Layers size={14} />
                                <span>More Published Case Studies</span>
                            </div>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                {otherCaseStudies.map(item => (
                                    <Link
                                        key={item.id}
                                        to={`/case-studies/${item.id}`}
                                        className="p-5 bg-white border-2 border-black rounded-xl shadow-[3px_3px_0px_0px_#000] hover:translate-x-[1px] hover:translate-y-[1px] transition-all flex items-center justify-between gap-4"
                                    >
                                        <div>
                                            <div className="font-syne font-bold text-lg mb-1">{item.title}</div>
                                            <div className="font-mono text-xs text-purple-600">{item.period} · {item.client}</div>
                                        </div>
                                        <ArrowUpRight size={18} className="shrink-0" />
                                    </Link>
                                ))}
                            </div>
                        </div>
                    )}

                    {upcomingCaseStudies.length > 0 && (
                        <div>
                            <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-black/50 mb-4">
                                <Clock size={14} />
                                <span>Upcoming Case Studies in Synthesis</span>
                            </div>
                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                                {upcomingCaseStudies.map(item => (
                                    <Link
                                        key={item.id}
                                        to={`/case-studies/${item.id}`}
                                        className="p-4 bg-white border border-black/15 hover:border-black rounded-lg transition-colors"
                                    >
                                        <div className="font-syne font-bold text-base mb-1">{item.title}</div>
                                        <div className="font-mono text-[11px] text-purple-600">{item.category}</div>
                                    </Link>
                                ))}
                            </div>
                        </div>
                    )}
                </section>
            )}
        </article>
    );
};

export default CaseStudyDetail;
