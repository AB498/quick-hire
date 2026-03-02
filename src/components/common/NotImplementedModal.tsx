"use client";

import React from "react";
import Image from "next/image";

interface NotImplementedModalProps {
    isOpen: boolean;
    onClose: () => void;
    featureName: string;
    reason?: string;
}

export default function NotImplementedModal({ isOpen, onClose, featureName, reason }: NotImplementedModalProps) {
    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 p-4 animate-in fade-in duration-200">
            <div className="bg-white w-full max-w-[450px] p-8 shadow-2xl relative animate-in zoom-in-95 duration-200 text-center rounded-lg">
                <div className="w-20 h-20 bg-brands-primary/10 text-brands-primary rounded-full flex items-center justify-center mx-auto mb-6">
                    <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
                        <line x1="12" y1="8" x2="12" y2="12"></line>
                        <line x1="12" y1="16" x2="12.01" y2="16"></line>
                    </svg>
                </div>
                <h3 className="text-2xl font-bold text-neutrals-100 mb-3">{featureName}</h3>
                <p className="text-neutrals-60 mb-8 leading-relaxed">
                    {reason || "This feature is currently under development as part of our Phase 2 rollout. Stay tuned for updates!"}
                </p>
                <button
                    onClick={onClose}
                    className="w-full py-4 bg-brands-primary text-white font-bold hover:bg-opacity-90 transition-all rounded-sm shadow-lg shadow-brands-primary/20"
                >
                    Got it, Thanks!
                </button>
            </div>
        </div>
    );
}
