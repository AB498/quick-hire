"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { useParams } from "next/navigation";
import axios from "axios";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

interface Job {
    _id: string;
    title: string;
    company: string;
    location: string;
    category: string;
    description: string;
    logo?: string;
    job_type?: string;
    tags?: { label: string; color: string }[];
    created_at: string;
}

export default function JobDetailsPage() {
    const params = useParams();
    const id = params.id;
    const [job, set_job] = useState<Job | null>(null);
    const [loading, set_loading] = useState(true);

    // Form State
    const [is_modal_open, set_is_modal_open] = useState(false);
    const [form_data, set_form_data] = useState({
        name: "",
        email: "",
        resume_link: "",
        cover_note: ""
    });
    const [is_submitting, set_is_submitting] = useState(false);
    const [status_message, set_status_message] = useState<{ type: 'success' | 'error', text: string } | null>(null);

    const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001";

    useEffect(() => {
        const fetch_job = async () => {
            if (!id) return;
            try {
                const response = await axios.get(`${API_URL}/api/jobs/${id}`);
                if (response.data.status === "success") {
                    set_job(response.data.data);
                }
            } catch (error) {
                console.error("Error fetching job details:", error);
            } finally {
                set_loading(false);
            }
        };
        fetch_job();
    }, [id]);

    const handle_submit = async (e: React.FormEvent) => {
        e.preventDefault();
        set_is_submitting(true);
        set_status_message(null);

        try {
            const response = await axios.post(`${API_URL}/api/applications`, {
                job_id: id,
                ...form_data
            });

            if (response.data.status === "success") {
                set_status_message({ type: 'success', text: "Application submitted successfully!" });
                set_form_data({ name: "", email: "", resume_link: "", cover_note: "" });
            }
        } catch (error: any) {
            set_status_message({
                type: 'error',
                text: error.response?.data?.message || "Something went wrong. Please try again."
            });
        } finally {
            set_is_submitting(false);
        }
    };

    if (loading) {
        return (
            <div className="min-h-screen bg-white pt-[80px]">
                <Navbar />
                <div className="max-w-[1192px] mx-auto py-20 px-4">
                    <div className="h-40 bg-neutrals-10 animate-pulse rounded-xl mb-8" />
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
                        <div className="lg:col-span-2 space-y-4">
                            <div className="h-8 bg-neutrals-10 animate-pulse w-1/3" />
                            <div className="h-64 bg-neutrals-10 animate-pulse" />
                        </div>
                        <div className="h-80 bg-neutrals-10 animate-pulse" />
                    </div>
                </div>
                <Footer />
            </div>
        );
    }

    if (!job) {
        return (
            <div className="min-h-screen bg-white flex flex-col pt-[80px]">
                <Navbar />
                <div className="flex-1 flex items-center justify-center">
                    <div className="text-center">
                        <h1 className="text-4xl font-bold text-neutrals-100 mb-4">Job Not Found</h1>
                        <Link href="/jobs" className="text-brands-primary font-bold underline">
                            Back to all jobs
                        </Link>
                    </div>
                </div>
                <Footer />
            </div>
        );
    }

    return (
        <main className="min-h-screen bg-white font-epilogue pt-[80px]">
            <Navbar />

            {/* Header Section */}
            <div className="bg-[#f8f8fd] border-b border-border-gray">
                <div className="max-w-[1192px] mx-auto px-4 lg:px-0 py-12">
                    <div className="flex flex-col lg:flex-row gap-8 items-start lg:items-center">
                        <div className="w-[80px] h-[80px] lg:w-[100px] lg:h-[100px] bg-white border border-border-gray shadow-sm rounded-xl p-4 flex items-center justify-center shrink-0">
                            <Image
                                src={job.logo || `/latest-jobs/icons/${job.company.toLowerCase()}.svg`}
                                alt={job.company}
                                width={60}
                                height={60}
                                className="object-contain"
                                onError={(e: any) => {
                                    e.target.src = "/latest-jobs/icons/nomad.svg";
                                }}
                            />
                        </div>
                        <div className="flex-1">
                            <h1 className="text-3xl lg:text-4xl font-bold text-neutrals-100 mb-3">{job.title}</h1>
                            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-neutrals-80">
                                <span className="font-semibold text-lg">{job.company}</span>
                                <div className="hidden sm:block w-1.5 h-1.5 rounded-full bg-neutrals-40" />
                                <span>{job.location}</span>
                                <div className="hidden sm:block w-1.5 h-1.5 rounded-full bg-neutrals-40" />
                                <span className="text-brands-primary font-semibold">{job.category}</span>
                            </div>
                        </div>
                        <div className="flex gap-4 w-full lg:w-auto">
                            <button
                                onClick={() => set_is_modal_open(true)}
                                className="flex-1 lg:flex-none px-8 py-4 bg-brands-primary text-white font-bold hover:bg-opacity-90 transition-all shadow-lg rounded-sm"
                            >
                                Apply Now
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            {/* Content Section */}
            <div className="max-w-[1192px] mx-auto px-4 lg:px-0 py-16">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">

                    {/* Main Content */}
                    <div className="lg:col-span-2">
                        <div className="mb-12">
                            <h2 className="text-2xl font-bold text-neutrals-100 mb-6">Description</h2>
                            <div className="text-neutrals-80 leading-relaxed text-lg whitespace-pre-line">
                                {job.description}
                                {"\n\n"}
                                We are looking for a passionate and skilled professional to join our growing team. The ideal candidate will have strong experience in their field and a proven track record of delivering high-quality results.
                            </div>
                        </div>

                        <div className="mb-12">
                            <h2 className="text-2xl font-bold text-neutrals-100 mb-6">Responsibilities</h2>
                            <ul className="space-y-4 list-none p-0">
                                {[
                                    "Collaborate with cross-functional teams to define project goals.",
                                    "Design and implement scalable solutions that meet business requirements.",
                                    "Maintain high standards of quality through code reviews and testing.",
                                    "Stay updated with the latest industry trends and technologies.",
                                    "Mentoring junior team members and contributing to team growth."
                                ].map((item, i) => (
                                    <li key={i} className="flex gap-4 items-start text-neutrals-80 text-lg">
                                        <div className="mt-2 shrink-0 w-2 h-2 rounded-full bg-brands-primary" />
                                        <span>{item}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div>
                            <h2 className="text-2xl font-bold text-neutrals-100 mb-6">Nice to Haves</h2>
                            <ul className="space-y-4 list-none p-0">
                                {[
                                    "3+ years of experience in a similar role.",
                                    "Experience with modern frameworks and tools.",
                                    "Excellent communication and problem-solving skills.",
                                    "Ability to work in a fast-paced, collaborative environment."
                                ].map((item, i) => (
                                    <li key={i} className="flex gap-4 items-start text-neutrals-80 text-lg">
                                        <div className="mt-2 shrink-0 w-2 h-2 rounded-full bg-accents-green" />
                                        <span>{item}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>

                    {/* Sidebar */}
                    <aside className="space-y-10">
                        {/* Job Overview */}
                        <div className="bg-white border border-border-gray p-8 rounded-sm">
                            <h3 className="text-xl font-bold text-neutrals-100 mb-8">Job Overview</h3>
                            <div className="space-y-6">
                                <div className="flex gap-4">
                                    <div className="w-12 h-12 bg-[#f8f8fd] rounded-lg flex items-center justify-center shrink-0">
                                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <path d="M8 2V5M16 2V5M3.5 9.09H20.5M21 8.5V17C21 20 19.5 22 16 22H8C4.5 22 3 20 3 17V8.5C3 5.5 4.5 3.5 8 3.5H16C19.5 3.5 21 5.5 21 8.5Z" stroke="#4640DE" strokeWidth="1.5" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round" />
                                        </svg>
                                    </div>
                                    <div>
                                        <p className="text-neutrals-60 text-sm mb-1">Date Posted</p>
                                        <p className="font-semibold text-neutrals-100">{new Date(job.created_at).toLocaleDateString()}</p>
                                    </div>
                                </div>
                                <div className="flex gap-4">
                                    <div className="w-12 h-12 bg-[#f8f8fd] rounded-lg flex items-center justify-center shrink-0">
                                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <path d="M12 7V17M15 8H12.5C11.6716 8 11 8.67157 11 9.5C11 10.3284 11.6716 11 12.5 11H13.5C14.3284 11 15 11.6716 15 12.5C15 13.3284 14.3284 14 13.5 14H11M22 12C22 17.5228 17.5228 22 12 22C6.47715 22 2 17.5228 2 12C2 6.47715 6.47715 2 12 2C17.5228 2 22 6.47715 22 12Z" stroke="#4640DE" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                                        </svg>
                                    </div>
                                    <div>
                                        <p className="text-neutrals-60 text-sm mb-1">Expiration Date</p>
                                        <p className="font-semibold text-neutrals-100">Dec 31, 2026</p>
                                    </div>
                                </div>
                                <div className="flex gap-4">
                                    <div className="w-12 h-12 bg-[#f8f8fd] rounded-lg flex items-center justify-center shrink-0">
                                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <path d="M12 12C14.7614 12 17 9.76142 17 7C17 4.23858 14.7614 2 12 2C9.23858 2 7 4.23858 7 7C7 9.76142 9.23858 12 12 12Z" stroke="#4640DE" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                                            <path d="M20.5901 22C20.5901 18.13 16.7401 15 12.0001 15C7.2601 15 3.4101 18.13 3.4101 22" stroke="#4640DE" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                                        </svg>
                                    </div>
                                    <div>
                                        <p className="text-neutrals-60 text-sm mb-1">Job Type</p>
                                        <p className="font-semibold text-neutrals-100">{job.job_type || "Full-Time"}</p>
                                    </div>
                                </div>
                                <div className="flex gap-4">
                                    <div className="w-12 h-12 bg-[#f8f8fd] rounded-lg flex items-center justify-center shrink-0">
                                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <path d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z" stroke="#4640DE" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                                            <path d="M12 8V12L14 14" stroke="#4640DE" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                                        </svg>
                                    </div>
                                    <div>
                                        <p className="text-neutrals-60 text-sm mb-1">Salary</p>
                                        <p className="font-semibold text-neutrals-100">$75k - $125k</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Social Share */}
                        <div className="flex gap-4">
                            <span className="text-neutrals-100 font-bold self-center">Share this job:</span>
                            <div className="flex gap-2">
                                {["fb", "tw", "ln"].map(s => (
                                    <div key={s} className="w-10 h-10 border border-border-gray flex items-center justify-center hover:bg-neutrals-10 cursor-pointer transition-all">
                                        <span className="uppercase text-xs font-bold text-neutrals-60">{s}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </aside>
                </div>
            </div>

            {/* Application Modal */}
            {is_modal_open && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 p-4 animate-in fade-in duration-200">
                    <div className="bg-white w-full max-w-[600px] shadow-2xl relative animate-in zoom-in-95 duration-200">
                        {/* Modal Header */}
                        <div className="flex justify-between items-center p-6 border-b border-border-gray">
                            <h2 className="text-2xl font-clash font-semibold text-neutrals-100">Apply to {job.company}</h2>
                            <button
                                onClick={() => set_is_modal_open(false)}
                                className="text-neutrals-60 hover:text-neutrals-100 transition-colors"
                            >
                                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <line x1="18" y1="6" x2="6" y2="18"></line>
                                    <line x1="6" y1="6" x2="18" y2="18"></line>
                                </svg>
                            </button>
                        </div>

                        {/* Modal Body */}
                        <div className="p-8">
                            {status_message?.type === 'success' ? (
                                <div className="py-12 flex flex-col items-center text-center animate-in zoom-in-95 duration-300">
                                    <div className="w-20 h-20 bg-accents-green/10 rounded-full flex items-center justify-center mb-6">
                                        <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#56cdad" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                                            <polyline points="20 6 9 17 4 12"></polyline>
                                        </svg>
                                    </div>
                                    <h3 className="text-3xl font-clash font-semibold text-neutrals-100 mb-2">Thank You!</h3>
                                    <p className="text-neutrals-80 text-lg">Your application has been submitted successfully to {job.company}.</p>
                                    <button
                                        onClick={() => set_is_modal_open(false)}
                                        className="mt-10 px-8 py-3 bg-brands-primary text-white font-bold hover:bg-opacity-90 transition-all rounded-sm"
                                    >
                                        Close Window
                                    </button>
                                </div>
                            ) : (
                                <form onSubmit={handle_submit}>
                                    <div className="space-y-6">
                                        {status_message?.type === 'error' && (
                                            <div className="p-4 rounded-sm text-sm font-semibold bg-accents-red/10 text-accents-red">
                                                {status_message.text}
                                            </div>
                                        )}

                                        <div>
                                            <label className="block text-neutrals-80 font-bold mb-2">Full Name</label>
                                            <input
                                                type="text"
                                                required
                                                placeholder="Enter your full name"
                                                className="w-full border border-border-gray p-3 outline-none focus:border-brands-primary transition-colors bg-white text-neutrals-100"
                                                value={form_data.name}
                                                onChange={(e) => set_form_data({ ...form_data, name: e.target.value })}
                                            />
                                        </div>

                                        <div>
                                            <label className="block text-neutrals-80 font-bold mb-2">Email Address</label>
                                            <input
                                                type="email"
                                                required
                                                placeholder="Enter your email address"
                                                className="w-full border border-border-gray p-3 outline-none focus:border-brands-primary transition-colors bg-white text-neutrals-100"
                                                value={form_data.email}
                                                onChange={(e) => set_form_data({ ...form_data, email: e.target.value })}
                                            />
                                        </div>

                                        <div>
                                            <label className="block text-neutrals-80 font-bold mb-2">Resume Link (URL)</label>
                                            <input
                                                type="url"
                                                required
                                                placeholder="https://example.com/resume.pdf"
                                                className="w-full border border-border-gray p-3 outline-none focus:border-brands-primary transition-colors bg-white text-neutrals-100"
                                                value={form_data.resume_link}
                                                onChange={(e) => set_form_data({ ...form_data, resume_link: e.target.value })}
                                            />
                                        </div>

                                        <div>
                                            <label className="block text-neutrals-80 font-bold mb-2">Cover Note</label>
                                            <textarea
                                                required
                                                rows={4}
                                                placeholder="Write a brief cover note..."
                                                className="w-full border border-border-gray p-3 outline-none focus:border-brands-primary transition-colors bg-white resize-none text-neutrals-100"
                                                value={form_data.cover_note}
                                                onChange={(e) => set_form_data({ ...form_data, cover_note: e.target.value })}
                                            ></textarea>
                                        </div>

                                        <button
                                            type="submit"
                                            disabled={is_submitting}
                                            className="w-full py-4 bg-brands-primary text-white font-bold hover:bg-opacity-90 transition-all disabled:bg-opacity-50 flex items-center justify-center gap-2 rounded-sm"
                                        >
                                            {is_submitting ? (
                                                <>
                                                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                                                    Submitting...
                                                </>
                                            ) : "Submit Application"}
                                        </button>
                                    </div>
                                </form>
                            )}
                        </div>
                    </div>
                </div>
            )}

            <Footer />
        </main>
    );
}
