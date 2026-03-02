"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import axios from "axios";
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

export default function AdminJobsPage() {
    const [jobs, set_jobs] = useState<Job[]>([]);
    const [loading, set_loading] = useState(true);
    const [delete_target_id, set_delete_target_id] = useState<string | null>(null);
    const [is_deleting, set_is_deleting] = useState(false);

    const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001";

    useEffect(() => {
        fetch_jobs();
    }, []);

    const fetch_jobs = async () => {
        set_loading(true);
        try {
            const response = await axios.get(`${API_URL}/api/jobs`);
            if (response.data.status === "success") set_jobs(response.data.data);
        } catch (error) {
            console.error("Error fetching jobs:", error);
        } finally {
            set_loading(false);
        }
    };

    const handle_delete = async () => {
        if (!delete_target_id) return;
        set_is_deleting(true);

        try {
            const token = localStorage.getItem("admin_token");
            const response = await axios.delete(`${API_URL}/api/jobs/${delete_target_id}`, {
                headers: { authorization: `Bearer ${token}` }
            });

            if (response.data.status === "success") {
                set_jobs(jobs.filter(job => job._id !== delete_target_id));
                set_delete_target_id(null);
            }
        } catch (error) {
            console.error("Error deleting job:", error);
        } finally {
            set_is_deleting(false);
        }
    };

    return (
        <AdminLayout>
            <div className="bg-white border border-[#D6DDEB] rounded-sm overflow-hidden shadow-sm animate-in fade-in duration-500">
                <div className="p-8 border-b border-[#D6DDEB] flex justify-between items-center bg-[#F8F8FD]/50">
                    <div>
                        <h3 className="text-xl font-bold text-[#25324B]">Current Job Listings</h3>
                        <p className="text-[#7C8493] text-sm">{jobs.length} items found</p>
                    </div>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead className="bg-[#f8f8fd] border-b border-[#D6DDEB]">
                            <tr>
                                <th className="px-8 py-5 text-sm font-bold text-[#7C8493] uppercase tracking-wider">Job Title</th>
                                <th className="px-8 py-5 text-sm font-bold text-[#7C8493] uppercase tracking-wider">Category</th>
                                <th className="px-8 py-5 text-sm font-bold text-[#7C8493] uppercase tracking-wider">Type</th>
                                <th className="px-8 py-5 text-sm font-bold text-[#7C8493] uppercase tracking-wider text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-[#D6DDEB]">
                            {loading ? (
                                <tr><td colSpan={4} className="px-8 py-20 text-center"><div className="inline-block w-8 h-8 border-4 border-brands-primary/20 border-t-brands-primary rounded-full animate-spin"></div></td></tr>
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
                                                    <p className="font-bold text-[#25324B] text-lg mb-1">{job.title}</p>
                                                    <span className="text-[#7C8493] text-sm">{job.company}</span>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-8 py-6">
                                            <span className="text-[#25324B] font-medium">{job.category}</span>
                                        </td>
                                        <td className="px-8 py-6">
                                            <span className="inline-block px-3 py-1 rounded-full border border-brands-primary text-brands-primary text-xs font-bold uppercase">
                                                {job.job_type || "Full-Time"}
                                            </span>
                                        </td>
                                        <td className="px-8 py-6 text-right">
                                            <button
                                                onClick={() => set_delete_target_id(job._id)}
                                                className="text-[#FF6550] font-bold hover:underline"
                                            >
                                                Delete
                                            </button>
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr><td colSpan={4} className="px-8 py-20 text-center text-[#7C8493]">No jobs.</td></tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Modal: Delete Confirmation */}
            {delete_target_id && (
                <div className="fixed inset-0 z-[200] flex items-center justify-center bg-black/50 p-4 animate-in fade-in duration-200">
                    <div className="bg-white w-full max-w-[400px] p-8 shadow-2xl relative animate-in zoom-in-95 duration-200 text-center">
                        <div className="w-16 h-16 bg-accents-red/10 text-accents-red rounded-full flex items-center justify-center mx-auto mb-6">
                            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 6h18m-2 0v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6m3 0V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"></path><line x1="10" y1="11" x2="10" y2="17"></line><line x1="14" y1="11" x2="14" y2="17"></line></svg>
                        </div>
                        <h3 className="text-xl font-bold text-neutrals-100 mb-2">Are you sure?</h3>
                        <p className="text-neutrals-60 mb-8">This action cannot be undone. This will permanently delete the job listing.</p>
                        <div className="flex gap-4">
                            <button onClick={() => set_delete_target_id(null)} className="flex-1 py-3 border border-border-gray font-bold text-neutrals-80 hover:bg-neutrals-10 transition-all">Cancel</button>
                            <button onClick={handle_delete} disabled={is_deleting} className="flex-1 py-3 bg-accents-red text-white font-bold hover:bg-opacity-90 transition-all disabled:opacity-50">{is_deleting ? "Deleting..." : "Yes, Delete"}</button>
                        </div>
                    </div>
                </div>
            )}
        </AdminLayout>
    );
}
