'use client';
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faTimes } from '@fortawesome/free-solid-svg-icons';
import Banner from "../../components/UiComponents/Banner";
import GetQuoteForm from "../../components/UiComponents/Form/GetQuoteForm.js";

const landingImage = "/assets/courier2.webp";
const comprehensiveImg = "/assets/Comprehensive Cargo Shipping.webp";
const airFreightImg = "/assets/Air Freight Services.webp";
const seaFreightImg = "/assets/Sea Freight Services.webp";
const commercialCargoImg = "/assets/Commercial Cargo.webp";
const projectCargoImg = "/assets/project-cargo-qatar-to-cabo-verde.webp";
const freightForwardingImg = "/assets/Freight Forwarding.webp";

import CommercialCargoQatarToCaboVerdeData from "./CommercialCargoQatarToCaboVerdeData.js";

const CommercialCargoQatarToCaboVerde = () => {
    const {
        meta,
        hero,
        reliableCargo,
        airFreight,
        seaFreight,
        commercialCargo,
        projectCargo,
        freightForwarding,
        process,
        industries,
        whyChoose,
        faq
    } = CommercialCargoQatarToCaboVerdeData;

    const [activeIndex, setActiveIndex] = useState(null);
    const [isModalOpen, setIsModalOpen] = useState(false);

    useEffect(() => {
        const applyMeta = () => {
            if (meta?.title) {
                document.title = meta.title;
            }
            if (meta?.description) {
                const desc = document.querySelector('meta[name="description"]');
                if (desc) desc.setAttribute("content", meta.description);
                const ogDesc = document.querySelector('meta[property="og:description"]');
                if (ogDesc) ogDesc.setAttribute("content", meta.description);
                const twDesc = document.querySelector('meta[name="twitter:description"]');
                if (twDesc) twDesc.setAttribute("content", meta.description);
            }
            if (meta?.title) {
                const ogTitle = document.querySelector('meta[property="og:title"]');
                if (ogTitle) ogTitle.setAttribute("content", meta.title);
                const twTitle = document.querySelector('meta[name="twitter:title"]');
                if (twTitle) twTitle.setAttribute("content", meta.title);
            }
        };

        applyMeta();
        const t1 = setTimeout(applyMeta, 50);
        const t2 = setTimeout(applyMeta, 200);
        const t3 = setTimeout(applyMeta, 800);

        return () => {
            clearTimeout(t1);
            clearTimeout(t2);
            clearTimeout(t3);
        };
    }, [meta]);

    const toggleAccordion = (index) => {
        setActiveIndex(activeIndex === index ? null : index);
    };

    const openModal = () => setIsModalOpen(true);
    const closeModal = () => setIsModalOpen(false);

    return (
        <>
            <title>{meta?.title}</title>
            <meta name="description" content={meta?.description} />
            

            {/* Banner Section */}
            <Banner bgImage={landingImage} title={hero.title} bgImageAlt={reliableCargo.imageAlt} />

            {/* Hero Section */}
            <section className="relative w-full bg-[#125194] text-white py-12 sm:py-16 border-b border-white/10">
                <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-justify md:text-left space-y-6">
                    {hero.paragraphs.map((paragraph, idx) => (
                        <p key={idx} className="text-blue-50 text-base sm:text-lg leading-relaxed" dangerouslySetInnerHTML={{ __html: paragraph }} />
                    ))}
                    <div className="pt-4 flex justify-center md:justify-start">
                        <button
                            className="bg-white text-[#125194] font-semibold py-3 px-8 rounded-full hover:bg-gray-100 transition duration-300 text-sm sm:text-base shadow-md"
                            onClick={openModal}
                        >
                            Enquire Now
                        </button>
                    </div>
                </div>
            </section>

            {/* Comprehensive Cargo Shipping Section */}
            <section className="py-12 sm:py-20 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                        <div className="space-y-6 text-justify md:text-left">
                            <h2 className="text-2xl sm:text-4xl font-bold text-[#125194] leading-tight">
                                {reliableCargo.title}
                            </h2>
                            <p className="text-gray-700 text-base sm:text-lg leading-relaxed" dangerouslySetInnerHTML={{ __html: reliableCargo.description }} />
                            {reliableCargo.listTitle && (
                                <div className="space-y-3">
                                    <h3 className="text-lg sm:text-xl font-bold text-[#125194]">{reliableCargo.listTitle}</h3>
                                    <ul className="grid grid-cols-1 md:grid-cols-2 gap-2 pl-1">
                                        {reliableCargo.items.map((item, idx) => (
                                            <li key={idx} className="flex items-start space-x-3 text-gray-600">
                                                <span className="text-green-500">✓</span>
                                                <span className="text-sm sm:text-base" dangerouslySetInnerHTML={{ __html: item }} />
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            )}
                            {reliableCargo.closing && (
                                <p className="text-gray-650 text-sm sm:text-base pt-2">
                                    {reliableCargo.closing}
                                </p>
                            )}
                        </div>
                        <div className="flex items-center justify-center">
                            <img
                                src={comprehensiveImg?.src || comprehensiveImg}
                                alt={reliableCargo.imageAlt}
                                className="w-full h-auto max-h-[500px] object-cover rounded-2xl shadow-xl border border-gray-100"
                            />
                        </div>
                    </div>
                </div>
            </section>

            {/* Air Freight Services Section */}
            <section className="py-12 sm:py-20 bg-slate-50 border-t border-b border-slate-100">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                        <div className="space-y-6 text-justify md:text-left">
                            <h2 className="text-2xl sm:text-4xl font-bold text-[#125194] leading-tight">
                                {airFreight.title}
                            </h2>
                            {airFreight.subtitle && (
                                <h3 className="text-lg sm:text-xl font-semibold text-gray-600">
                                    {airFreight.subtitle}
                                </h3>
                            )}
                            <p className="text-gray-700 text-base sm:text-lg leading-relaxed" dangerouslySetInnerHTML={{ __html: airFreight.description }} />
                            {airFreight.listTitle && (
                                <div className="space-y-3">
                                    <h3 className="text-lg sm:text-xl font-bold text-gray-700">{airFreight.listTitle}</h3>
                                    <ul className="space-y-2">
                                        {airFreight.items.map((item, idx) => (
                                            <li key={idx} className="flex items-start space-x-3 text-gray-600">
                                                <span className="text-[#125194] font-bold">•</span>
                                                <span className="text-sm sm:text-base" dangerouslySetInnerHTML={{ __html: item }} />
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            )}
                            {airFreight.closing && (
                                <p className="text-gray-650 text-sm sm:text-base pt-2">
                                    {airFreight.closing}
                                </p>
                            )}
                            <button
                                className="bg-[#125194] text-white py-2 px-6 rounded-full hover:bg-[#125194]/80 transition duration-300 text-sm"
                                onClick={openModal}
                            >
                                Enquire Now
                            </button>
                        </div>
                        <div className="flex items-center justify-center">
                            <img
                                src={airFreightImg?.src || airFreightImg}
                                alt={airFreight.imageAlt}
                                className="w-full h-auto max-h-[450px] object-cover rounded-2xl shadow-xl border border-gray-100"
                            />
                        </div>
                    </div>
                </div>
            </section>

            {/* Sea Freight Services Section */}
            <section className="py-12 sm:py-20 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                        <div className="flex items-center justify-center order-2 lg:order-1">
                            <img
                                src={seaFreightImg?.src || seaFreightImg}
                                alt={seaFreight.imageAlt}
                                className="w-full h-auto max-h-[450px] object-cover rounded-2xl shadow-xl border border-gray-100"
                            />
                        </div>
                        <div className="space-y-6 text-justify md:text-left order-1 lg:order-2">
                            <h2 className="text-2xl sm:text-4xl font-bold text-[#125194] leading-tight">
                                {seaFreight.title}
                            </h2>
                            {seaFreight.subtitle && (
                                <h3 className="text-lg sm:text-xl font-semibold text-gray-600">
                                    {seaFreight.subtitle}
                                </h3>
                            )}
                            <p className="text-gray-700 text-base sm:text-lg leading-relaxed" dangerouslySetInnerHTML={{ __html: seaFreight.description }} />
                            {seaFreight.listTitle && (
                                <div className="space-y-3">
                                    <h3 className="text-lg sm:text-xl font-bold text-gray-700" dangerouslySetInnerHTML={{ __html: seaFreight.listTitle }} />
                                    <ul className="grid grid-cols-1 md:grid-cols-2 gap-2 pl-1">
                                        {seaFreight.items.map((item, idx) => (
                                            <li key={idx} className="flex items-start space-x-3 text-gray-600">
                                                <span className="text-green-500">✓</span>
                                                <span className="text-sm sm:text-base" dangerouslySetInnerHTML={{ __html: item }} />
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            )}
                            {seaFreight.closing && (
                                <p className="text-gray-650 text-sm sm:text-base pt-2">
                                    {seaFreight.closing}
                                </p>
                            )}
                            <button
                                className="bg-[#125194] text-white py-2 px-6 rounded-full hover:bg-[#125194]/80 transition duration-300 text-sm"
                                onClick={openModal}
                            >
                                Enquire Now
                            </button>
                        </div>
                    </div>
                </div>
            </section>

            {/* Commercial Cargo Section */}
            <section className="py-12 sm:py-20 bg-slate-50 border-t border-b border-slate-100">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                        <div className="space-y-6 text-justify md:text-left">
                            <h2 className="text-2xl sm:text-4xl font-bold text-[#125194] leading-tight">
                                {commercialCargo.title}
                            </h2>
                            <p className="text-gray-700 text-base sm:text-lg leading-relaxed" dangerouslySetInnerHTML={{ __html: commercialCargo.description }} />
                            {commercialCargo.listTitle && (
                                <div className="space-y-3">
                                    <h3 className="text-lg sm:text-xl font-bold text-[#125194]">{commercialCargo.listTitle}</h3>
                                    <ul className="grid grid-cols-1 md:grid-cols-2 gap-2 pl-1">
                                        {commercialCargo.items.map((item, idx) => (
                                            <li key={idx} className="flex items-start space-x-3 text-gray-600">
                                                <span className="text-green-500">✓</span>
                                                <span className="text-sm sm:text-base" dangerouslySetInnerHTML={{ __html: item }} />
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            )}
                            {commercialCargo.closing && (
                                <p className="text-gray-650 text-sm sm:text-base pt-2">
                                    {commercialCargo.closing}
                                </p>
                            )}
                        </div>
                        <div className="flex items-center justify-center">
                            <img
                                src={commercialCargoImg?.src || commercialCargoImg}
                                alt={commercialCargo.imageAlt}
                                className="w-full h-auto max-h-[450px] object-cover rounded-2xl shadow-xl border border-gray-100"
                            />
                        </div>
                    </div>
                </div>
            </section>

            {/* Project Cargo Section */}
            <section className="py-12 sm:py-20 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                        <div className="flex items-center justify-center order-2 lg:order-1">
                            <img
                                src={projectCargoImg?.src || projectCargoImg}
                                alt={projectCargo.imageAlt}
                                className="w-full h-auto max-h-[450px] object-cover rounded-2xl shadow-xl border border-gray-100"
                            />
                        </div>
                        <div className="space-y-6 text-justify md:text-left order-1 lg:order-2">
                            <h2 className="text-2xl sm:text-4xl font-bold text-[#125194] leading-tight">
                                {projectCargo.title}
                            </h2>
                            {projectCargo.subtitle && (
                                <h3 className="text-lg sm:text-xl font-semibold text-gray-600">
                                    {projectCargo.subtitle}
                                </h3>
                            )}
                            <p className="text-gray-700 text-base sm:text-lg leading-relaxed" dangerouslySetInnerHTML={{ __html: projectCargo.description }} />
                            
                            {projectCargo.sections && projectCargo.sections.map((section, s_idx) => (
                                <div key={s_idx} className="space-y-3">
                                    {section.title && <h3 className="text-lg sm:text-xl font-bold text-gray-700">{section.title}</h3>}
                                    {section.items && (
                                        <ul className="space-y-2">
                                            {section.items.map((item, idx) => (
                                                <li key={idx} className="flex items-start space-x-3 text-gray-600">
                                                    <span className="text-[#125194] font-bold">•</span>
                                                    <span className="text-sm sm:text-base" dangerouslySetInnerHTML={{ __html: item }} />
                                                </li>
                                            ))}
                                        </ul>
                                    )}
                                </div>
                            ))}

                            {projectCargo.listTitle && (
                                <div className="space-y-3">
                                    <h3 className="text-lg sm:text-xl font-bold text-gray-700" dangerouslySetInnerHTML={{ __html: projectCargo.listTitle }} />
                                    <ul className="space-y-2">
                                        {projectCargo.items.map((item, idx) => (
                                            <li key={idx} className="flex items-start space-x-3 text-gray-600">
                                                <span className="text-[#125194] font-bold">•</span>
                                                <span className="text-sm sm:text-base" dangerouslySetInnerHTML={{ __html: item }} />
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            )}

                            {projectCargo.closing && (
                                <p className="text-gray-650 text-sm sm:text-base pt-2">
                                    {projectCargo.closing}
                                </p>
                            )}
                        </div>
                    </div>
                </div>
            </section>

            {/* Freight Forwarding & Customs Support Section */}
            <section className="py-12 sm:py-20 bg-slate-50 border-t border-b border-slate-100">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                        <div className="space-y-6 text-justify md:text-left">
                            <h2 className="text-2xl sm:text-4xl font-bold text-[#125194] leading-tight">
                                {freightForwarding.title}
                            </h2>
                            {freightForwarding.subtitle && (
                                <h3 className="text-lg sm:text-xl font-semibold text-gray-600">
                                    {freightForwarding.subtitle}
                                </h3>
                            )}
                            <p className="text-gray-700 text-base sm:text-lg leading-relaxed" dangerouslySetInnerHTML={{ __html: freightForwarding.description }} />
                            {freightForwarding.listTitle && (
                                <div className="space-y-3">
                                    <h3 className="text-lg sm:text-xl font-bold text-[#125194]">{freightForwarding.listTitle}</h3>
                                    <ul className="space-y-2">
                                        {freightForwarding.items.map((item, idx) => (
                                            <li key={idx} className="flex items-start space-x-3 text-gray-600">
                                                <span className="text-green-500">✓</span>
                                                <span className="text-sm sm:text-base" dangerouslySetInnerHTML={{ __html: item }} />
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            )}
                            {freightForwarding.closing && (
                                <p className="text-gray-600 text-sm sm:text-base pt-2">
                                    {freightForwarding.closing}
                                </p>
                            )}
                        </div>
                        <div className="flex items-center justify-center">
                            <img
                                src={freightForwardingImg?.src || freightForwardingImg}
                                alt={freightForwarding.imageAlt}
                                className="w-full h-auto max-h-[450px] object-cover rounded-2xl shadow-xl border border-gray-100"
                            />
                        </div>
                    </div>
                </div>
            </section>

            {/* Cargo Transportation Process Section */}
            <section className="py-12 sm:py-20 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-12 sm:mb-16">
                        <h2 className="text-2xl sm:text-4xl font-bold text-[#125194]">
                            {process.title}
                        </h2>
                        {process.description && (
                            <p className="text-gray-600 text-base sm:text-lg max-w-4xl mx-auto mt-4 leading-relaxed" dangerouslySetInnerHTML={{ __html: process.description }} />
                        )}
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {process.steps.map((step, idx) => (
                            <div key={idx} className="bg-slate-50 p-6 rounded-2xl border border-slate-100 hover:shadow-md transition duration-300 flex flex-col justify-between">
                                <div className="space-y-4">
                                    <div className="w-12 h-12 rounded-full bg-[#125194] text-white flex items-center justify-center font-bold text-lg">
                                        {step.step}
                                    </div>
                                    <h3 className="text-lg sm:text-xl font-bold text-[#125194]">{step.title}</h3>
                                    <p className="text-gray-600 text-sm sm:text-base leading-relaxed text-justify">{step.description}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Industries We Support Section */}
            <section className="py-12 sm:py-20 bg-slate-50 border-t border-b border-slate-100">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-12">
                        <h2 className="text-2xl sm:text-4xl font-bold text-[#125194]">
                            {industries.title}
                        </h2>
                        {industries.subtitle && (
                            <h3 className="text-lg sm:text-xl font-semibold text-gray-600 mt-2">
                                {industries.subtitle}
                            </h3>
                        )}
                        <p className="text-gray-600 text-base sm:text-lg max-w-4xl mx-auto mt-4 leading-relaxed" dangerouslySetInnerHTML={{ __html: industries.description }} />
                    </div>
                    {industries.listTitle && (
                        <p className="text-center text-gray-700 text-base sm:text-lg font-semibold mb-4">
                            {industries.listTitle}
                        </p>
                    )}
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
                        {industries.items.map((item, idx) => (
                            <div key={idx} className="bg-white p-6 rounded-xl border border-slate-100 shadow-sm text-center font-semibold text-[#125194] hover:bg-[#125194] hover:text-white transition duration-300 flex items-center justify-center">
                                <h3 className="text-sm sm:text-base font-semibold" dangerouslySetInnerHTML={{ __html: item }}></h3>
                            </div>
                        ))}
                    </div>
                    {industries.closing && (
                        <p className="text-center text-gray-500 text-sm sm:text-base mt-8">
                            {industries.closing}
                        </p>
                    )}
                </div>
            </section>

            {/* Why Choose ALSI Global Section */}
            <section className="py-12 sm:py-20 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
                    <div className="space-y-4">
                        <h2 className="text-2xl sm:text-4xl font-bold text-[#125194]">
                            {whyChoose.title}
                        </h2>
                        {whyChoose.subtitle && (
                            <h3 className="text-lg sm:text-xl font-semibold text-gray-600">
                                {whyChoose.subtitle}
                            </h3>
                        )}
                        <p className="text-gray-700 text-base sm:text-lg leading-relaxed" dangerouslySetInnerHTML={{ __html: whyChoose.description }} />
                    </div>
                    {whyChoose.items && whyChoose.items.length > 0 && (
                        <div className="bg-slate-50 p-6 sm:p-10 rounded-2xl border border-slate-100 shadow-sm space-y-4">
                            {whyChoose.listTitle && (
                                <p className="text-gray-700 text-base sm:text-lg font-semibold">{whyChoose.listTitle}</p>
                            )}
                            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                {whyChoose.items.map((item, idx) => (
                                    <li key={idx} className="flex items-start space-x-3 text-gray-700 bg-white p-3 rounded-lg border border-slate-100 hover:shadow-sm transition duration-200">
                                        <span className="text-green-500 font-bold">✓</span>
                                        <span className="text-sm sm:text-base font-medium" dangerouslySetInnerHTML={{ __html: item }} />
                                    </li>
                                ))}
                            </ul>
                        </div>
                    )}
                    {whyChoose.closing && (
                        <p className="text-gray-600 text-base leading-relaxed">
                            {whyChoose.closing}
                        </p>
                    )}
                </div>
            </section>

            {/* FAQ Accordion Section */}
            <section className="py-12 sm:py-20 bg-[#125194] text-white">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="space-y-6">
                        <h2 className="text-2xl sm:text-4xl font-bold text-white mb-6 text-center">
                            {faq.title}
                        </h2>
                        <div className="space-y-4">
                            {faq.items.map((item, index) => (
                                <div key={index} className="border-b border-blue-400/50 pb-4">
                                    <button
                                        onClick={() => toggleAccordion(index)}
                                        className="flex justify-between items-center w-full text-left focus:outline-none"
                                    >
                                        <h3 className="text-lg sm:text-xl font-semibold">{item.question}</h3>
                                        <motion.span
                                            className="text-2xl pl-4"
                                            animate={{ rotate: activeIndex === index ? 180 : 0 }}
                                            transition={{ duration: 0.3, ease: "easeInOut" }}
                                        >
                                            {activeIndex === index ? "−" : "+"}
                                        </motion.span>
                                    </button>
                                    <AnimatePresence>
                                        {activeIndex === index && (
                                            <motion.div
                                                initial={{ height: 0, opacity: 0 }}
                                                animate={{ height: "auto", opacity: 1 }}
                                                exit={{ height: 0, opacity: 0 }}
                                                transition={{ duration: 0.3, ease: "easeInOut" }}
                                                className="mt-2 text-blue-100 overflow-hidden"
                                            >
                                                <p className="text-sm sm:text-base leading-relaxed" dangerouslySetInnerHTML={{ __html: item.answer }}></p>
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* Enquire Now Modal */}
            <AnimatePresence>
                {isModalOpen && (
                    <div className="fixed inset-0 flex items-center justify-center z-50">
                        <div className="fixed inset-0 backdrop-brightness-50" onClick={closeModal}></div>
                        <div className="relative rounded-xl shadow-lg w-full max-w-md mx-auto z-50 bg-transparent">
                            <button
                                className="absolute top-4 right-4 text-gray-100 hover:text-gray-200 transition duration-300 border-[3px] border-gray-100 hover:border-gray-200 rounded-full w-6 h-6 flex items-center justify-center"
                                onClick={closeModal}
                            >
                                <FontAwesomeIcon icon={faTimes} className="text-sm" />
                            </button>
                            <GetQuoteForm formTitle="Enquire Now" closeModal={closeModal} />
                        </div>
                    </div>
                )}
            </AnimatePresence>
        </>
    );
};

export default CommercialCargoQatarToCaboVerde;
