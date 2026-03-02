"use client";

import React, { useState, useEffect } from "react";
import axios from "axios";
import AdminLayout from "@/components/layout/AdminLayout";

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

export default function AdminApplicantsPage() {
    const [applications, set_applications] = useState<Application[]>([]);
    const [loading, set_loading] = useState(true);
    const [view_note_app, set_view_note_app] = useState<Application | null>(null);

    const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001";

    useEffect(() => {
        fetch_applications();
    }, []);

    const fetch_applications = async () => {
        set_loading(true);
        const token = localStorage.getItem("admin_token");
        try {
            const response = await axios.get(`${API_URL}/api/applications`, {
                headers: { authorization: `Bearer ${token}` }
            });
            if (response.data.status === "success") set_applications(response.data.data);
        } catch (error) {
            console.error("Error fetching applications:", error);
        } finally {
            set_loading(false);
        }
    };

    return (
        <AdminLayout>
            <div className="bg-white border border-[#D6DDEB] rounded-sm overflow-hidden shadow-sm animate-in fade-in duration-500">
                <div className="p-8 border-b border-[#D6DDEB] bg-[#F8F8FD]/50">
                    <h3 className="text-xl font-bold text-[#25324B]">Submitted Applications</h3>
                    <p className="text-[#7C8493] text-sm">{applications.length} candidates found in the system</p>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead className="bg-[#f8f8fd] border-b border-[#D6DDEB]">
                            <tr>
                                <th className="px-8 py-5 text-sm font-bold text-[#7C8493] uppercase tracking-wider">Candidate</th>
                                <th className="px-8 py-5 text-sm font-bold text-[#7C8493] uppercase tracking-wider">Applied For</th>
                                <th className="px-8 py-5 text-sm font-bold text-[#7C8493] uppercase tracking-wider">Resume</th>
                                <th className="px-8 py-5 text-sm font-bold text-[#7C8493] uppercase tracking-wider text-right">Notes</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-[#D6DDEB]">
                            {loading ? (
                                <tr><td colSpan={4} className="px-8 py-20 text-center"><div className="inline-block w-8 h-8 border-4 border-brands-primary/20 border-t-brands-primary rounded-full animate-spin"></div></td></tr>
                            ) : applications.length > 0 ? (
                                applications.map((app) => (
                                    <tr key={app._id} className="hover:bg-[#F8F8FD] transition-colors group">
                                        <td className="px-8 py-6">
                                            <div>
                                                <p className="font-bold text-[#25324B] text-lg leading-tight mb-1">{app.name}</p>
                                                <p className="text-[#7C8493] text-sm">{app.email}</p>
                                            </div>
                                        </td>
                                        <td className="px-8 py-6">
                                            <div className="text-[#25324B]">
                                                <p className="font-semibold">{app.job_id?.title}</p>
                                                <p className="text-xs text-[#7C8493]">{app.job_id?.company}</p>
                                            </div>
                                        </td>
                                        <td className="px-8 py-6">
                                            <a
                                                href={app.resume_link}
                                                target="_blank"
                                                className="text-brands-primary font-bold hover:underline"
                                            >
                                                View Resume ↗
                                            </a>
                                        </td>
                                        <td className="px-8 py-6 text-right">
                                            <button
                                                className="text-brands-primary font-bold border border-brands-primary px-4 py-1 hover:bg-brands-primary hover:text-white transition-all rounded"
                                                onClick={() => set_view_note_app(app)}
                                            >
                                                View Note
                                            </button>
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr><td colSpan={4} className="px-8 py-20 text-center text-[#7C8493]">No applicants found.</td></tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Modal: View Note */}
            {view_note_app && (
                <div className="fixed inset-0 z-[200] flex items-center justify-center bg-black/50 p-4 animate-in fade-in duration-200">
                    <div className="bg-white w-full max-w-[600px] shadow-2xl relative animate-in zoom-in-95 duration-200">
                        <div className="flex justify-between items-center p-6 border-b border-border-gray px-8">
                            <h2 className="text-xl font-bold text-neutrals-100">Cover Note from {view_note_app.name}</h2>
                            <button onClick={() => set_view_note_app(null)} className="text-neutrals-60 hover:text-neutrals-100 transition-colors">
                                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
                            </button>
                        </div>
                        <div className="p-8 px-10">
                            <div className="bg-[#F8F8FD] p-6 border border-border-gray rounded-sm text-neutrals-80 italic leading-relaxed whitespace-pre-wrap">
                                "{view_note_app.cover_note}"
                            </div>
                            <div className="mt-8 flex justify-end">
                                <button onClick={() => set_view_note_app(null)} className="px-8 py-3 bg-brands-primary text-white font-bold hover:bg-opacity-90 transition-all">Close</button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </AdminLayout>
    );
}
