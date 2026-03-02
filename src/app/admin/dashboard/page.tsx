"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import axios from "axios";
import Link from "next/link";
import AdminLayout from "@/components/layout/AdminLayout";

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

interface Application {
    _id: string;
    job_id: {
        title: string;
        company: string;
    };
    name: string;
    email: string;
    resume_link: string;
    cover_note: string;
    created_at: string;
}

export default function AdminDashboardPage() {
    const [jobs, set_jobs] = useState<Job[]>([]);
    const [applications, set_applications] = useState<Application[]>([]);
    const [loading, set_loading] = useState(true);

    const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001";

    useEffect(() => {
        fetch_data();
    }, []);

    const fetch_data = async () => {
        set_loading(true);
        const token = localStorage.getItem("admin_token");
        try {
            const [jobs_res, apps_res] = await Promise.all([
                axios.get(`${API_URL}/api/jobs`),
                axios.get(`${API_URL}/api/applications`, {
                    headers: { authorization: `Bearer ${token}` }
                })
            ]);

            if (jobs_res.data.status === "success") set_jobs(jobs_res.data.data);
            if (apps_res.data.status === "success") set_applications(apps_res.data.data);

        } catch (error) {
            console.error("Error fetching data:", error);
        } finally {
            set_loading(false);
        }
    };

    return (
        <AdminLayout>
            <div className="animate-in fade-in duration-500">
                <div className="mb-10">
                    <h2 className="text-3xl font-clash font-bold mb-2">Morning Overview</h2>
                    <p className="text-[#7C8493]">Summary of your job board activity.</p>
                </div>

                {/* Stats Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
                    <div className="bg-white border border-[#D6DDEB] p-8 rounded-sm shadow-sm flex flex-col justify-between h-[180px]">
                        <div className="flex justify-between items-start">
                            <p className="font-bold text-[#7C8493] uppercase text-xs tracking-widest">Jobs Posted</p>
                            <div className="w-10 h-10 bg-brands-primary/10 rounded-full flex items-center justify-center text-brands-primary">
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path><polyline points="3.27 6.96 12 12.01 20.73 6.96"></polyline><line x1="12" y1="22.08" x2="12" y2="12"></line></svg>
                            </div>
                        </div>
                        <h3 className="text-5xl font-clash font-bold">{jobs.length}</h3>
                    </div>
                    <div className="bg-white border border-[#D6DDEB] p-8 rounded-sm shadow-sm flex flex-col justify-between h-[180px]">
                        <div className="flex justify-between items-start">
                            <p className="font-bold text-[#7C8493] uppercase text-xs tracking-widest">Applications</p>
                            <div className="w-10 h-10 bg-[#56CDAD]/10 rounded-full flex items-center justify-center text-[#56CDAD]">
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M23 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path></svg>
                            </div>
                        </div>
                        <h3 className="text-5xl font-clash font-bold">{applications.length}</h3>
                    </div>
                    <div className="bg-white border border-[#D6DDEB] p-8 rounded-sm shadow-sm flex flex-col justify-between h-[180px]">
                        <div className="flex justify-between items-start">
                            <p className="font-bold text-[#7C8493] uppercase text-xs tracking-widest">Active Admins</p>
                            <div className="w-10 h-10 bg-[#26A4FF]/10 rounded-full flex items-center justify-center text-[#26A4FF]">
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path></svg>
                            </div>
                        </div>
                        <h3 className="text-5xl font-clash font-bold">1</h3>
                    </div>
                </div>

                {/* Recent Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
                    <div className="bg-white border border-[#D6DDEB] rounded-sm p-8 shadow-sm">
                        <div className="flex justify-between items-center mb-8 pb-4 border-b border-[#F8F8FD]">
                            <h3 className="text-xl font-bold font-clash">Recent Jobs</h3>
                            <Link href="/admin/jobs" className="text-brands-primary font-bold text-sm">View All</Link>
                        </div>
                        <div className="space-y-6">
                            {jobs.slice(0, 4).map(job => (
                                <div key={job._id} className="flex items-center justify-between">
                                    <div className="flex items-center gap-4">
                                        <div className="w-10 h-10 border border-[#D6DDEB] rounded-lg p-1">
                                            <Image src={job.logo || "/latest-jobs/icons/nomad.svg"} alt={job.company} width={40} height={40} className="object-contain" />
                                        </div>
                                        <div>
                                            <p className="font-bold text-sm">{job.title}</p>
                                            <p className="text-xs text-[#7C8493]">{job.company}</p>
                                        </div>
                                    </div>
                                    <span className="text-xs px-2 py-1 rounded-full bg-[#56CDAD]/10 text-[#56CDAD] font-bold uppercase">Live</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="bg-white border border-[#D6DDEB] rounded-sm p-8 shadow-sm">
                        <div className="flex justify-between items-center mb-8 pb-4 border-b border-[#F8F8FD]">
                            <h3 className="text-xl font-bold font-clash">Recent Applicants</h3>
                            <Link href="/admin/applicants" className="text-brands-primary font-bold text-sm">View All</Link>
                        </div>
                        <div className="space-y-6">
                            {applications.slice(0, 4).map(app => (
                                <div key={app._id} className="flex items-center justify-between">
                                    <div className="flex items-center gap-4">
                                        <div className="w-10 h-10 bg-slate-100 rounded-full flex items-center justify-center font-bold text-brands-primary uppercase">
                                            {app.name.charAt(0)}
                                        </div>
                                        <div>
                                            <p className="font-bold text-sm">{app.name}</p>
                                            <p className="text-xs text-[#7C8493]">Applied for {app.job_id?.title}</p>
                                        </div>
                                    </div>
                                    <p className="text-xs text-[#7C8493]">{new Date(app.created_at).toLocaleDateString()}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </AdminLayout>
    );
}
