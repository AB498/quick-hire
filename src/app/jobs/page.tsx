"use client";

import React, { useState, useEffect, useRef, Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import axios from "axios";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import JobSearchBar from "@/components/common/JobSearchBar";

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

const CATEGORIES = [
    "All",
    "Design",
    "Marketing",
    "Technology",
    "Customer Service",
    "HR",
];

const JOB_TYPES = [
    "Full-Time",
    "Part-Time",
    "Remote",
    "Internship",
    "Contract",
];

function JobsContent() {
    const router = useRouter();
    const searchParams = useSearchParams();

    const [jobs, set_jobs] = useState<Job[]>([]);
    const [loading, set_loading] = useState(true);

    const [search_query, set_search_query] = useState(searchParams.get("search") || "");
    const [location_query, set_location_query] = useState(searchParams.get("location") || "");
    const [selected_category, set_selected_category] = useState(searchParams.get("category") || "All");

    const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001";

    const fetch_jobs = async () => {
        set_loading(true);
        try {
            const params: any = {};
            const q = searchParams.get("search");
            const loc = searchParams.get("location");
            const cat = searchParams.get("category");

            if (q) params.search = q;
            if (cat && cat !== "All") params.category = cat;
            if (loc) params.location = loc;

            const response = await axios.get(`${API_URL}/api/jobs`, { params });
            if (response.data.status === "success") {
                set_jobs(response.data.data);
            }
        } catch (error) {
            console.error("Error fetching jobs:", error);
        } finally {
            set_loading(false);
        }
    };

    const update_url = (q?: string, loc?: string, cat?: string) => {
        const params = new URLSearchParams(searchParams.toString());

        if (q !== undefined) {
            q ? params.set("search", q) : params.delete("search");
        }
        if (loc !== undefined) {
            loc ? params.set("location", loc) : params.delete("location");
        }
        if (cat !== undefined) {
            (cat && cat !== "All") ? params.set("category", cat) : params.delete("category");
        }

        router.push(`/jobs?${params.toString()}`);
    };

    useEffect(() => {
        fetch_jobs();
        set_search_query(searchParams.get("search") || "");
        set_location_query(searchParams.get("location") || "");
        set_selected_category(searchParams.get("category") || "All");
    }, [searchParams]);

    const handle_search = (search: string, location: string) => {
        set_search_query(search);
        set_location_query(location);
        update_url(search, location, selected_category);
    };

    const handle_category_change = (cat: string) => {
        set_selected_category(cat);
        update_url(undefined, undefined, cat);
    };

    return (
        <main className="min-h-screen bg-white font-epilogue pt-[80px]">
            <Navbar />

            {/* Header / Search Section */}
            <section className="bg-[#f8f8fd] py-16 px-4 lg:px-[124px] relative">
                <div className="max-w-[1192px] mx-auto relative z-10 text-center flex flex-col items-center">
                    <h1 className="font-clash text-[48px] lg:text-[72px] font-semibold text-neutrals-100 mb-4 leading-tight">
                        Find your <span className="text-accents-blue">dream job</span>
                    </h1>
                    <p className="text-neutrals-80 text-lg lg:text-xl max-w-[600px] mb-10 opacity-70">
                        Browse through thousands of job opportunities and find the one that fits you best.
                    </p>

                    {/* Search Bar */}
                    <div className="w-full max-w-[900px]">
                        <JobSearchBar
                            initialSearch={search_query}
                            initialLocation={location_query}
                            onSearch={handle_search}
                            buttonText="Search"
                        />
                    </div>

                    <div className="mt-6 text-neutrals-80 opacity-60 flex gap-2 flex-wrap justify-center">
                        <span>Popular:</span>
                        {["Design", "Engineering", "Marketing"].map(tag => (
                            <button
                                key={tag}
                                onClick={() => { set_selected_category(tag); update_url("", "", tag); }}
                                className="font-medium hover:text-brands-primary transition-colors"
                            >
                                {tag}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Decorative Pattern */}
                <div className="absolute top-0 right-0 opacity-10 pointer-events-none">
                    <svg width="400" height="400" viewBox="0 0 400 400">
                        <circle cx="400" cy="0" r="300" stroke="#4640de" strokeWidth="2" fill="none" />
                        <circle cx="400" cy="0" r="250" stroke="#4640de" strokeWidth="2" fill="none" />
                    </svg>
                </div>
            </section>

            {/* Main Content */}
            <section className="py-16 px-4 lg:px-[124px] max-w-[1440px] mx-auto">
                <div className="flex flex-col lg:flex-row gap-10">

                    {/* Sidebar Filters */}
                    <aside className="w-full lg:w-[280px] shrink-0">
                        <div className="flex flex-col gap-10">
                            {/* Category Filter */}
                            <div>
                                <h3 className="text-xl font-bold text-neutrals-100 mb-6">Categories</h3>
                                <div className="flex flex-col gap-4">
                                    {CATEGORIES.map(cat => (
                                        <label key={cat} className="flex items-center gap-3 cursor-pointer group">
                                            <input
                                                type="radio"
                                                name="category"
                                                checked={selected_category === cat}
                                                onChange={() => handle_category_change(cat)}
                                                className="w-5 h-5 accent-brands-primary"
                                            />
                                            <span className={`text-lg ${selected_category === cat ? 'text-brands-primary font-semibold' : 'text-neutrals-80 group-hover:text-neutrals-100'}`}>
                                                {cat}
                                            </span>
                                        </label>
                                    ))}
                                </div>
                            </div>

                            {/* Job Type Filter (Mock UI) */}
                            <div>
                                <h3 className="text-xl font-bold text-neutrals-100 mb-6">Job Type</h3>
                                <div className="flex flex-col gap-4">
                                    {JOB_TYPES.map(type => (
                                        <label key={type} className="flex items-center gap-3 cursor-pointer group">
                                            <input
                                                type="checkbox"
                                                defaultChecked={type === "Full-Time"}
                                                className="w-5 h-5 rounded border-border-gray accent-brands-primary"
                                            />
                                            <span className="text-lg text-neutrals-80 group-hover:text-neutrals-100">
                                                {type}
                                            </span>
                                        </label>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </aside>

                    {/* Job Listings List */}
                    <div className="flex-1">
                        <div className="flex justify-between items-center mb-8">
                            <div>
                                <h2 className="text-2xl font-bold text-neutrals-100">All Jobs</h2>
                                <p className="text-neutrals-60">Showing {jobs.length} results</p>
                            </div>
                            <div className="flex items-center gap-2">
                                <span className="text-neutrals-60">Sort by:</span>
                                <select className="bg-transparent font-semibold text-neutrals-100 outline-none cursor-pointer">
                                    <option>Newest</option>
                                    <option>Oldest</option>
                                </select>
                            </div>
                        </div>

                        {loading ? (
                            <div className="flex flex-col gap-6">
                                {[1, 2, 3].map(i => (
                                    <div key={i} className="h-[140px] bg-neutrals-10 animate-pulse rounded-lg" />
                                ))}
                            </div>
                        ) : jobs.length > 0 ? (
                            <div className="flex flex-col gap-6">
                                {jobs.map((job) => (
                                    <Link
                                        key={job._id}
                                        href={`/jobs/${job._id}`}
                                        className="bg-white border border-border-gray p-6 lg:p-8 flex flex-col md:flex-row gap-6 items-start md:items-center hover:border-brands-primary/30 hover:shadow-lg transition-all cursor-pointer"
                                    >
                                        <div className="w-16 h-16 bg-neutrals-10 rounded-lg flex items-center justify-center p-3 shrink-0">
                                            <Image
                                                src={job.logo || `/latest-jobs/icons/${job.company.toLowerCase()}.svg`}
                                                alt={job.company}
                                                width={40}
                                                height={40}
                                                onError={(e: any) => {
                                                    e.target.src = "/latest-jobs/icons/nomad.svg"; // Fallback
                                                }}
                                                className="object-contain"
                                            />
                                        </div>
                                        <div className="flex-1">
                                            <h3 className="text-xl font-bold text-neutrals-100 mb-1">{job.title}</h3>
                                            <div className="flex items-center gap-3 text-neutrals-60 flex-wrap">
                                                <span>{job.company}</span>
                                                <div className="w-1 h-1 bg-neutrals-40 rounded-full" />
                                                <span>{job.location}</span>
                                                <div className="w-1 h-1 bg-neutrals-40 rounded-full" />
                                                <span className="text-brands-primary font-semibold">{job.category}</span>
                                                {job.job_type && (
                                                    <>
                                                        <div className="w-1 h-1 bg-neutrals-40 rounded-full" />
                                                        <span className="text-accents-green font-semibold">{job.job_type}</span>
                                                    </>
                                                )}
                                            </div>
                                        </div>
                                        <div className="flex flex-col items-end gap-3 w-full md:w-auto">
                                            <div className="w-full md:w-auto px-6 py-3 bg-brands-primary text-white font-bold hover:bg-opacity-90 transition-all text-center">
                                                Apply Now
                                            </div>
                                            <span className="text-neutrals-60 text-sm">
                                                {new Date(job.created_at).toLocaleDateString()}
                                            </span>
                                        </div>
                                    </Link>
                                ))}
                            </div>
                        ) : (
                            <div className="text-center py-20 bg-neutrals-10 rounded-xl">
                                <p className="text-xl text-neutrals-80">No jobs found matching your criteria.</p>
                                <button
                                    onClick={() => {
                                        set_search_query("");
                                        set_selected_category("All");
                                        set_location_query("");
                                        router.push("/jobs");
                                    }}
                                    className="text-brands-primary font-bold mt-4 underline"
                                >
                                    Clear all filters
                                </button>
                            </div>
                        )}

                        {/* Pagination (Mock) */}
                        {!loading && jobs.length > 0 && (
                            <div className="mt-12 flex justify-center items-center gap-2">
                                <button className="p-2 border border-border-gray rounded hover:bg-neutrals-10 transition-colors">
                                    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                                        <path d="M12.5 15L7.5 10L12.5 5" stroke="#25324B" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                    </svg>
                                </button>
                                {[1, 2, 3].map(p => (
                                    <button
                                        key={p}
                                        className={`w-10 h-10 flex items-center justify-center rounded transition-colors ${p === 1 ? 'bg-brands-primary text-white' : 'hover:bg-neutrals-10'}`}
                                    >
                                        {p}
                                    </button>
                                ))}
                                <button className="p-2 border border-border-gray rounded hover:bg-neutrals-10 transition-colors">
                                    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                                        <path d="M7.5 15L12.5 10L7.5 5" stroke="#25324B" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                    </svg>
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            </section>

            <Footer />
        </main>
    );
}

export default function JobsPage() {
    return (
        <Suspense fallback={<div className="min-h-screen flex items-center justify-center bg-white"><div className="w-12 h-12 border-4 border-brands-primary/20 border-t-brands-primary rounded-full animate-spin"></div></div>}>
            <JobsContent />
        </Suspense>
    );
}
