"use client";

import Link from "next/link";
import Image from "next/image";
import React, { useState, useEffect } from "react";
import NotImplementedModal from "../common/NotImplementedModal";

export default function Navbar() {
    const [is_menu_open, set_is_menu_open] = useState(false);
    const [not_implemented, set_not_implemented] = useState<{
        isOpen: boolean;
        feature: string;
        reason: string;
    }>({ isOpen: false, feature: "", reason: "" });

    const open_ni = (feature: string, reason: string) => {
        set_not_implemented({ isOpen: true, feature, reason });
        set_is_menu_open(false);
    };

    useEffect(() => {
        if (is_menu_open || not_implemented.isOpen) {
            document.body.style.overflow = "hidden";
        } else {
            document.body.style.overflow = "unset";
        }
        return () => {
            document.body.style.overflow = "unset";
        };
    }, [is_menu_open, not_implemented.isOpen]);

    return (
        <>
            <nav className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-[1440px] px-4 lg:px-[124px] h-[78px] flex justify-between items-center z-50">
                <div className="flex items-center gap-[48px]">
                    <Link href="/" className="flex items-center gap-2" onClick={() => set_is_menu_open(false)}>
                        <div className="w-[32px] h-[32px] relative cursor-pointer">
                            <Image
                                src="/footer/icons/logo-icon.svg"
                                alt="QuickHire Logo"
                                fill
                                className="object-contain"
                            />
                        </div>
                        <div className="text-[#25324b] text-[24px] tracking-[-0.24px] font-bold font-clash leading-[1.5]">QuickHire</div>
                    </Link>
                    {/* Desktop Menu */}
                    <div className="hidden lg:flex items-center justify-center gap-[32px]">
                        <Link href="/jobs" className="text-[#515b6f] text-[16px] font-medium font-epilogue cursor-pointer hover:text-brands-primary transition-colors">Find Jobs</Link>
                        <button
                            onClick={() => open_ni("Browse Companies", "The company directory is currently scheduled for development in our next sprint to ensure verified listings.")}
                            className="text-[#515b6f] text-[16px] font-medium font-epilogue cursor-pointer hover:text-brands-primary transition-colors bg-transparent border-none p-0"
                        >
                            Browse Companies
                        </button>
                        <Link href="/admin/dashboard" className="text-brands-primary text-[16px] font-bold font-epilogue cursor-pointer hover:text-opacity-80 transition-all">Post a Job</Link>
                    </div>
                </div>

                {/* Navbar Actions */}
                <div className="flex items-center gap-4">
                    {/* Desktop Actions */}
                    <div className="hidden lg:flex items-center gap-[16px]">
                        <button
                            onClick={() => open_ni("Candidate Login", "User authentication is currently undergoing a security audit. Please use the Admin dashboard for now.")}
                            className="px-[24px] py-[12px] flex justify-center items-center cursor-pointer group bg-transparent border-none appearance-none"
                        >
                            <span className="text-[#4640de] text-[16px] font-bold font-epilogue group-hover:opacity-80 transition-opacity">Login</span>
                        </button>
                        <div className="w-[1px] h-[48px] bg-[#d6ddeb]"></div>
                        <button
                            onClick={() => open_ni("Registration", "Candidate registration will be enabled once our matching AI is fully calibrated.")}
                            className="px-[24px] py-[12px] bg-[#4640de] flex justify-center items-center cursor-pointer hover:bg-slate-800 transition-colors border-none appearance-none"
                        >
                            <span className="text-white text-[16px] font-bold font-epilogue">Sign Up</span>
                        </button>
                    </div>
                    {/* Mobile Hamburger */}
                    <div
                        className="lg:hidden cursor-pointer relative z-50 transition-all duration-300"
                        onClick={() => set_is_menu_open(!is_menu_open)}
                    >
                        {is_menu_open ? (
                            <svg width="36" height="36" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <rect x="0.5" y="0.5" width="35" height="35" rx="17.5" fill="white" />
                                <rect x="0.5" y="0.5" width="35" height="35" rx="17.5" stroke="#D6DDEB" />
                                <path d="M12 12L24 24M24 12L12 24" stroke="#25324B" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                        ) : (
                            <svg width="36" height="36" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <rect x="0.5" y="0.5" width="35" height="35" rx="17.5" fill="white" />
                                <rect x="0.5" y="0.5" width="35" height="35" rx="17.5" stroke="#D6DDEB" />
                                <path d="M18.8334 21.3333H10.5001C10.2791 21.3333 10.0671 21.4211 9.91083 21.5774C9.75455 21.7337 9.66675 21.9457 9.66675 22.1667C9.66675 22.3877 9.75455 22.5996 9.91083 22.7559C10.0671 22.9122 10.2791 23 10.5001 23H18.8334C19.0544 23 19.2664 22.9122 19.4227 22.7559C19.579 22.5996 19.6667 22.3877 19.6667 22.1667C19.6667 21.9457 19.579 21.7337 19.4227 21.5774C19.2664 21.4211 19.0544 21.3333 18.8334 21.3333ZM10.5001 14.6667H25.5001C25.7211 14.6667 25.9331 14.5789 26.0893 14.4226C26.2456 14.2663 26.3334 14.0543 26.3334 13.8333C26.3334 13.6123 26.2456 13.4004 26.0893 13.2441C25.9331 13.0878 25.7211 13 25.5001 13H10.5001C10.2791 13 10.0671 13.0878 9.91083 13.2441C9.75455 13.4004 9.66675 13.6123 9.66675 13.8333C9.66675 14.0543 9.75455 14.2663 9.91083 14.4226C10.0671 14.5789 10.2791 14.6667 10.5001 14.6667ZM25.5001 17.1667H10.5001C10.2791 17.1667 10.0671 17.2545 9.91083 17.4107C9.75455 17.567 9.66675 17.779 9.66675 18C9.66675 18.221 9.75455 18.433 9.91083 18.5893C10.0671 18.7455 10.2791 18.8333 10.5001 18.8333H25.5001C25.7211 18.8333 25.9331 18.7455 26.0893 18.5893C26.2456 18.433 26.3334 18.221 26.3334 18C26.3334 17.779 26.2456 17.567 26.0893 17.4107C25.9331 17.2545 25.7211 17.1667 25.5001 17.1667Z" fill="#25324B" />
                            </svg>
                        )}
                    </div>
                </div>
            </nav>

            {/* Mobile Menu Overlay */}
            <div
                className={`fixed inset-0 bg-white z-40 lg:hidden transform transition-all duration-300 ease-in-out ${is_menu_open
                    ? 'translate-y-0 opacity-100 pointer-events-auto'
                    : '-translate-y-4 opacity-0 pointer-events-none'
                    }`}
            >
                <div className={`flex flex-col h-full pt-[100px] px-6 gap-8 transition-all duration-500 delay-100 ${is_menu_open ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'}`}>
                    <div className="flex flex-col gap-6">
                        <Link href="/jobs" onClick={() => set_is_menu_open(false)} className="text-[#515b6f] text-[20px] font-semibold font-epilogue cursor-pointer hover:text-brands-primary transition-colors py-2 border-b border-[#f3f3f3]">Find Jobs</Link>
                        <button
                            onClick={() => open_ni("Browse Companies", "Mobile compatibility for company directories is in progress.")}
                            className="text-[#515b6f] text-[20px] font-semibold font-epilogue cursor-pointer hover:text-brands-primary transition-colors py-2 border-b border-[#f3f3f3] text-left bg-transparent border-none p-0"
                        >
                            Browse Companies
                        </button>
                        <Link href="/admin/dashboard" onClick={() => set_is_menu_open(false)} className="text-brands-primary text-[20px] font-bold font-epilogue cursor-pointer py-2 border-b border-[#f3f3f3]">Post a Job</Link>
                    </div>

                    <div className="flex flex-col gap-4 mt-auto mb-10">
                        <button
                            onClick={() => open_ni("Candidate Login", "Please use the desktop version for full candidate access.")}
                            className="w-full py-4 flex justify-center items-center border border-[#4640de] rounded-lg cursor-pointer bg-transparent appearance-none"
                        >
                            <span className="text-[#4640de] text-[18px] font-bold font-epilogue">Login</span>
                        </button>
                        <button
                            onClick={() => open_ni("Registration", "Candidate registration is currently restricted to pre-vetted applicants.")}
                            className="w-full py-4 bg-[#4640de] flex justify-center items-center rounded-lg cursor-pointer bg-[#4640de] transition-colors border-none appearance-none"
                        >
                            <span className="text-white text-[18px] font-bold font-epilogue">Sign Up</span>
                        </button>
                    </div>
                </div>
            </div>

            <NotImplementedModal
                isOpen={not_implemented.isOpen}
                onClose={() => set_not_implemented({ ...not_implemented, isOpen: false })}
                featureName={not_implemented.feature}
                reason={not_implemented.reason}
            />
        </>
    );
}
