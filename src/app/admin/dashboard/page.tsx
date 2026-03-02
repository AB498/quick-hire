"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter, usePathname } from "next/navigation";
import axios from "axios";

interface Job {
    _id: string;
    title: string;
    company: string;
    location: string;
    category: string;
    logo?: string;
    job_type?: string;
    created_at: string;
}

const CATEGORIES = ["Design", "Marketing", "Technology", "Customer Service", "HR"];
const JOB_TYPES = ["Full-Time", "Part-Time", "Remote", "Internship", "Contract"];

export default function AdminDashboardPage() {
    const [jobs, set_jobs] = useState<Job[]>([]);
    const [loading, set_loading] = useState(true);
    const [is_modal_open, set_is_modal_open] = useState(false);
    const [status_message, set_status_message] = useState<{ type: 'success' | 'error', text: string } | null>(null);
    const [is_submitting, set_is_submitting] = useState(false);

    // New Job Form State
    const [new_job, set_new_job] = useState({
        title: "",
        company: "",
        location: "",
        category: "Design",
        job_type: "Full-Time",
        description: "",
        logo: ""
    });

    const router = useRouter();
    const pathname = usePathname();
    const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001";

    useEffect(() => {
        const token = localStorage.getItem("admin_token");
        if (!token) {
            router.push("/admin/login");
            return;
        }
        fetch_jobs();
    }, []);

    const fetch_jobs = async () => {
        set_loading(true);
        try {
            const response = await axios.get(`${API_URL}/api/jobs`);
            if (response.data.status === "success") {
                set_jobs(response.data.data);
            }
        } catch (error) {
            console.error("Error fetching jobs:", error);
        } finally {
            set_loading(false);
        }
    };

    const handle_delete = async (id: string) => {
        if (!window.confirm("Are you sure you want to delete this job listing?")) return;

        try {
            const token = localStorage.getItem("admin_token");
            const response = await axios.delete(`${API_URL}/api/jobs/${id}`, {
                headers: { authorization: `Bearer ${token}` }
            });

            if (response.data.status === "success") {
                set_jobs(jobs.filter(job => job._id !== id));
            }
        } catch (error) {
            console.error("Error deleting job:", error);
        }
    };

    const handle_add_job = async (e: React.FormEvent) => {
        e.preventDefault();
        set_is_submitting(true);
        set_status_message(null);

        try {
            const token = localStorage.getItem("admin_token");
            const response = await axios.post(`${API_URL}/api/jobs`, new_job, {
                headers: { authorization: `Bearer ${token}` }
            });

            if (response.data.status === "success") {
                set_status_message({ type: 'success', text: "Job posted successfully!" });
                set_jobs([response.data.data, ...jobs]);
                setTimeout(() => {
                    set_is_modal_open(false);
                    set_new_job({
                        title: "",
                        company: "",
                        location: "",
                        category: "Design",
                        job_type: "Full-Time",
                        description: "",
                        logo: ""
                    });
                    set_status_message(null);
                }, 1500);
            }
        } catch (error: any) {
            set_status_message({
                type: 'error',
                text: error.response?.data?.message || "Something went wrong. Please check your data."
            });
        } finally {
            set_is_submitting(false);
        }
    };

    const handle_logout = () => {
        localStorage.removeItem("admin_token");
        localStorage.removeItem("admin_user");
        router.push("/admin/login");
    };

    const nav_items = [
        { name: "Dashboard", icon: "grid", path: "/admin/dashboard", active: true },
        { name: "Messages", icon: "mail", path: "#" },
        { name: "Company Profile", icon: "briefcase", path: "#" },
        { name: "All Applicants", icon: "users", path: "#" },
        { name: "Job Listing", icon: "list", path: "#" },
        { name: "Settings", icon: "settings", path: "#" },
    ];

    return (
        <main className="min-h-screen bg-[#F8F8FD] font-epilogue flex text-neutrals-100">
            {/* Sidebar */}
            <aside className="w-[280px] bg-white border-r border-[#D6DDEB] flex flex-col fixed h-full z-50">
                <div className="p-8 pb-12 flex items-center gap-2">
                    <div className="w-8 h-8 relative">
                        <Image src="/footer/icons/logo-icon.svg" alt="Logo" fill className="object-contain" />
                    </div>
                    <span className="text-2xl font-clash font-bold text-[#25324B]">QuickHire</span>
                </div>

                <nav className="flex-1 px-4 space-y-2">
                    {nav_items.map((item) => (
                        <Link
                            key={item.name}
                            href={item.path}
                            className={`flex items-center gap-4 px-4 py-3 font-semibold text-lg transition-all ${item.active
                                    ? "bg-[#4640DE]/10 text-brands-primary border-l-4 border-brands-primary"
                                    : "text-[#7C8493] hover:text-brands-primary"
                                }`}
                        >
                            <span className="capitalize">{item.name}</span>
                        </Link>
                    ))}
                </nav>

                <div className="p-8 border-t border-[#D6DDEB]">
                    <div className="flex items-center gap-4 mb-8">
                        <div className="w-12 h-12 rounded-full bg-slate-200 overflow-hidden relative">
                            <Image src="/latest-jobs/icons/nomad.svg" alt="Admin" fill className="p-2 opacity-50" />
                        </div>
                        <div>
                            <p className="font-bold text-neutrals-100">Admin</p>
                            <p className="text-sm text-neutrals-60">admin@gmail.com</p>
                        </div>
                    </div>
                    <button
                        onClick={handle_logout}
                        className="w-full text-left font-bold text-[#FF6550] hover:opacity-80 transition-all flex items-center gap-4"
                    >
                        Logout
                    </button>
                    <Link href="/" className="mt-4 block text-xs font-bold text-brands-primary uppercase tracking-widest hover:underline">
                        ← Back to Site
                    </Link>
                </div>
            </aside>

            {/* Main Content Area */}
            <section className="flex-1 ml-[280px]">
                {/* Topbar */}
                <header className="h-[96px] bg-white border-b border-[#D6DDEB] flex items-center justify-between px-10 sticky top-0 z-40">
                    <div className="flex flex-col">
                        <h1 className="text-2xl font-clash font-bold">Dashboard</h1>
                    </div>
                    <div className="flex gap-4">
                        <button
                            onClick={() => set_is_modal_open(true)}
                            className="px-6 py-3 bg-brands-primary text-white font-bold hover:bg-opacity-90 transition-all shadow-lg rounded-sm"
                        >
                            + Post a Job
                        </button>
                    </div>
                </header>

                <div className="p-10 pt-12">
                    {/* Welcome Header */}
                    <div className="mb-10">
                        <h2 className="text-3xl font-clash font-bold mb-2">Good morning, Admin</h2>
                        <p className="text-[#7C8493]">Here is what’s happening with your job board today.</p>
                    </div>

                    {/* Stats Summary */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
                        <div className="bg-brands-primary p-8 rounded-sm text-white shadow-xl flex flex-col justify-between h-[180px]">
                            <h3 className="text-4xl font-clash font-bold">{jobs.length}</h3>
                            <p className="font-semibold text-lg opacity-80 leading-tight">New Jobs <br /> Posted</p>
                        </div>
                        <div className="bg-[#56CDAD] p-8 rounded-sm text-white shadow-xl flex flex-col justify-between h-[180px]">
                            <h3 className="text-4xl font-clash font-bold">0</h3>
                            <p className="font-semibold text-lg opacity-80 leading-tight">New Applicants <br /> Received</p>
                        </div>
                        <div className="bg-[#26A4FF] p-8 rounded-sm text-white shadow-xl flex flex-col justify-between h-[180px]">
                            <h3 className="text-4xl font-clash font-bold">1</h3>
                            <p className="font-semibold text-lg opacity-80 leading-tight">Active Admin <br /> Sessions</p>
                        </div>
                    </div>

                    {/* Job Listings Table */}
                    <div className="bg-white border border-[#D6DDEB] rounded-sm overflow-hidden shadow-sm">
                        <div className="p-8 border-b border-[#D6DDEB] flex justify-between items-center bg-[#F8F8FD]/50">
                            <div>
                                <h3 className="text-xl font-bold text-[#25324B]">Job Listings</h3>
                                <p className="text-[#7C8493] text-sm">You have {jobs.length} active jobs</p>
                            </div>
                            <button className="text-brands-primary font-bold text-sm hover:underline">View All</button>
                        </div>

                        <div className="overflow-x-auto">
                            <table className="w-full text-left">
                                <thead className="bg-white border-b border-[#D6DDEB]">
                                    <tr>
                                        <th className="px-8 py-5 text-sm font-bold text-[#7C8493] uppercase tracking-wider">Job Title</th>
                                        <th className="px-8 py-5 text-sm font-bold text-[#7C8493] uppercase tracking-wider">Category</th>
                                        <th className="px-8 py-5 text-sm font-bold text-[#7C8493] uppercase tracking-wider">Type</th>
                                        <th className="px-8 py-5 text-sm font-bold text-[#7C8493] uppercase tracking-wider">Status</th>
                                        <th className="px-8 py-5 text-sm font-bold text-[#7C8493] uppercase tracking-wider text-right">Actions</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-[#D6DDEB]">
                                    {loading ? (
                                        <tr>
                                            <td colSpan={5} className="px-8 py-20 text-center">
                                                <div className="inline-block w-8 h-8 border-4 border-brands-primary/20 border-t-brands-primary rounded-full animate-spin"></div>
                                                <p className="mt-4 text-[#7C8493] font-semibold">Loading your jobs...</p>
                                            </td>
                                        </tr>
                                    ) : jobs.length > 0 ? (
                                        jobs.map((job) => (
                                            <tr key={job._id} className="hover:bg-[#F8F8FD] transition-colors group">
                                                <td className="px-8 py-6">
                                                    <div className="flex items-center gap-4">
                                                        <div className="w-[48px] h-[48px] bg-white border border-[#D6DDEB] rounded-lg flex items-center justify-center p-2 shrink-0">
                                                            <Image
                                                                src={job.logo || `/latest-jobs/icons/${job.company.toLowerCase()}.svg`}
                                                                alt={job.company}
                                                                width={32}
                                                                height={32}
                                                                onError={(e: any) => e.target.src = "/latest-jobs/icons/nomad.svg"}
                                                                className="object-contain"
                                                            />
                                                        </div>
                                                        <div>
                                                            <Link href={`/jobs/${job._id}`} className="font-bold text-[#25324B] text-lg hover:text-brands-primary transition-colors block leading-tight mb-1">
                                                                {job.title}
                                                            </Link>
                                                            <span className="text-[#7C8493] text-sm">{job.company} • {job.location}</span>
                                                        </div>
                                                    </div>
                                                </td>
                                                <td className="px-8 py-6">
                                                    <span className="text-[#25324B] font-medium">{job.category}</span>
                                                </td>
                                                <td className="px-8 py-6">
                                                    <span className="inline-block px-3 py-1 rounded-full border border-brands-primary text-brands-primary text-xs font-bold uppercase tracking-wider">
                                                        {job.job_type || "Full-Time"}
                                                    </span>
                                                </td>
                                                <td className="px-8 py-6">
                                                    <div className="flex items-center gap-2 text-[#56CDAD] font-bold">
                                                        <div className="w-2 h-2 rounded-full bg-[#56CDAD]" />
                                                        Active
                                                    </div>
                                                </td>
                                                <td className="px-8 py-6 text-right">
                                                    <button
                                                        onClick={() => handle_delete(job._id)}
                                                        className="text-[#FF6550] opacity-0 group-hover:opacity-100 font-bold hover:bg-[#FF6550]/10 px-4 py-2 rounded transition-all"
                                                    >
                                                        Delete
                                                    </button>
                                                </td>
                                            </tr>
                                        ))
                                    ) : (
                                        <tr>
                                            <td colSpan={5} className="px-8 py-20 text-center text-[#7C8493] font-medium">No job listings found.</td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </section>

            {/* Post Job Modal */}
            {is_modal_open && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 p-4 animate-in fade-in duration-200">
                    <div className="bg-white w-full max-w-[700px] shadow-2xl relative animate-in zoom-in-95 duration-200">
                        {/* Modal Header */}
                        <div className="flex justify-between items-center p-6 border-b border-border-gray px-8">
                            <h2 className="text-2xl font-clash font-semibold text-neutrals-100">Post a Job Listing</h2>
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
                        <form onSubmit={handle_add_job} className="p-8 px-10">
                            {status_message && (
                                <div className={`mb-6 p-4 rounded-sm text-sm font-semibold ${status_message.type === 'success' ? 'bg-accents-green/10 text-accents-green' : 'bg-accents-red/10 text-accents-red'}`}>
                                    {status_message.text}
                                </div>
                            )}

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                                <div>
                                    <label className="block text-neutrals-100 font-bold mb-2">Job Title</label>
                                    <input
                                        type="text"
                                        required
                                        placeholder="e.g. Email Marketing"
                                        className="w-full border border-border-gray p-3 outline-none focus:border-brands-primary transition-all text-neutrals-100"
                                        value={new_job.title}
                                        onChange={(e) => set_new_job({ ...new_job, title: e.target.value })}
                                    />
                                </div>
                                <div>
                                    <label className="block text-neutrals-100 font-bold mb-2">Company Name</label>
                                    <input
                                        type="text"
                                        required
                                        placeholder="e.g. Revolut"
                                        className="w-full border border-border-gray p-3 outline-none focus:border-brands-primary transition-all text-neutrals-100"
                                        value={new_job.company}
                                        onChange={(e) => set_new_job({ ...new_job, company: e.target.value })}
                                    />
                                </div>
                                <div>
                                    <label className="block text-neutrals-100 font-bold mb-2">Location</label>
                                    <input
                                        type="text"
                                        required
                                        placeholder="e.g. Madrid, Spain"
                                        className="w-full border border-border-gray p-3 outline-none focus:border-brands-primary transition-all text-neutrals-100"
                                        value={new_job.location}
                                        onChange={(e) => set_new_job({ ...new_job, location: e.target.value })}
                                    />
                                </div>
                                <div>
                                    <label className="block text-neutrals-100 font-bold mb-2">Logo URL (Optional)</label>
                                    <input
                                        type="text"
                                        placeholder="/featured-jobs/icons/revolut.png"
                                        className="w-full border border-border-gray p-3 outline-none focus:border-brands-primary transition-all text-neutrals-100"
                                        value={new_job.logo}
                                        onChange={(e) => set_new_job({ ...new_job, logo: e.target.value })}
                                    />
                                </div>
                                <div>
                                    <label className="block text-neutrals-100 font-bold mb-2">Category</label>
                                    <select
                                        className="w-full border border-border-gray p-3 outline-none focus:border-brands-primary transition-all font-semibold"
                                        value={new_job.category}
                                        onChange={(e) => set_new_job({ ...new_job, category: e.target.value })}
                                    >
                                        {CATEGORIES.map(cat => <option key={cat} value={cat}>{cat}</option>)}
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-neutrals-100 font-bold mb-2">Job Type</label>
                                    <select
                                        className="w-full border border-border-gray p-3 outline-none focus:border-brands-primary transition-all font-semibold"
                                        value={new_job.job_type}
                                        onChange={(e) => set_new_job({ ...new_job, job_type: e.target.value })}
                                    >
                                        {JOB_TYPES.map(type => <option key={type} value={type}>{type}</option>)}
                                    </select>
                                </div>
                            </div>

                            <div className="mb-8">
                                <label className="block text-neutrals-100 font-bold mb-2">Full Description</label>
                                <textarea
                                    rows={5}
                                    required
                                    placeholder="Enter full job details and requirements..."
                                    className="w-full border border-border-gray p-3 outline-none focus:border-brands-primary transition-all text-neutrals-100 resize-none"
                                    value={new_job.description}
                                    onChange={(e) => set_new_job({ ...new_job, description: e.target.value })}
                                ></textarea>
                            </div>

                            <button
                                type="submit"
                                disabled={is_submitting}
                                className="w-full py-4 bg-brands-primary text-white font-bold hover:bg-opacity-90 transition-all disabled:bg-opacity-50 flex items-center justify-center gap-2"
                            >
                                {is_submitting ? (
                                    <>
                                        <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                                        Posting Job...
                                    </>
                                ) : "Post Listing"}
                            </button>
                        </form>
                    </div>
                </div>
            )}
        </main>
    );
}
