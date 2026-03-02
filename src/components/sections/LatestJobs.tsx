"use client";

import Image from "next/image";
import Link from "next/link";
import React, { useState, useEffect } from "react";
import axios from "axios";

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

function JobCard({ job }: { job: Job }) {
    // Use the logo from the database if available, otherwise fallback to name-based logic
    const logoSrc = job.logo || `/latest-jobs/icons/${job.company.toLowerCase()}.svg`;

    return (
        <Link href={`/jobs/${job._id}`} className="bg-white p-4 lg:p-6 flex flex-col lg:flex-row gap-6 lg:gap-6 items-start border border-transparent lg:border-white hover:border-brands-primary/20 transition-all cursor-pointer shadow-sm lg:shadow-none w-full">
            <div className="w-12 h-12 lg:w-16 lg:h-16 relative flex-shrink-0">
                <Image
                    src={logoSrc}
                    alt={job.company}
                    fill
                    className="object-contain"
                    onError={(e: any) => {
                        e.target.src = "/latest-jobs/icons/nomad.svg";
                    }}
                />
            </div>
            <div className="flex flex-col gap-2 flex-grow w-full">
                <div className="flex flex-col gap-1 items-start">
                    <h3 className="text-neutrals-100 font-epilogue text-[20px] font-semibold leading-[1.2]">
                        {job.title}
                    </h3>
                    <div className="flex items-center gap-2 text-neutrals-80 font-epilogue font-normal text-base leading-[1.6]">
                        <span>{job.company}</span>
                        <div className="w-1 h-1 rounded-full bg-neutrals-80 opacity-30" />
                        <span>{job.location}</span>
                    </div>
                </div>
                <div className="flex gap-2 items-center mt-2 flex-wrap">
                    <div className="px-[10px] py-[6px] rounded-[80px] bg-accents-green/10">
                        <span className="text-accents-green font-epilogue font-semibold text-sm leading-[1.6]">
                            {job.job_type || "Full-Time"}
                        </span>
                    </div>
                    <div className="hidden lg:block w-px h-[26px] bg-neutrals-20 mx-1 self-stretch" />
                    <div className="flex gap-2 flex-wrap">
                        {job.tags && job.tags.length > 0 ? (
                            job.tags.map((tag, index) => {
                                let bgColorClass = "bg-brands-primary/10";
                                let textColorClass = "text-brands-primary";
                                const color = tag.color?.toLowerCase();

                                if (color === "yellow" || color === "accents-yellow") {
                                    bgColorClass = "bg-[#ffb836]/10";
                                    textColorClass = "text-[#ffb836]";
                                } else if (color === "green" || color === "accents-green") {
                                    bgColorClass = "bg-[#56cdad]/10";
                                    textColorClass = "text-[#56cdad]";
                                } else if (color === "purple") {
                                    bgColorClass = "bg-[#4640de]/10";
                                    textColorClass = "text-[#4640de]";
                                }

                                return (
                                    <div
                                        key={index}
                                        className={`px-[10px] py-[6px] rounded-[80px] ${bgColorClass}`}
                                    >
                                        <span className={`${textColorClass} font-epilogue font-semibold text-sm leading-[1.6]`}>
                                            {tag.label}
                                        </span>
                                    </div>
                                );
                            })
                        ) : (
                            <div className="px-[10px] py-[6px] rounded-[80px] border border-brands-primary">
                                <span className="text-brands-primary font-epilogue font-semibold text-sm leading-[1.6]">
                                    {job.category}
                                </span>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </Link>
    );
}

export default function LatestJobs() {
    const [jobs, set_jobs] = useState<Job[]>([]);
    const [loading, set_loading] = useState(true);

    const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001";

    useEffect(() => {
        const fetch_jobs = async () => {
            try {
                const response = await axios.get(`${API_URL}/api/jobs`);
                if (response.data.status === "success") {
                    set_jobs(response.data.data.slice(0, 8)); // Limit to 8 for preview
                }
            } catch (error) {
                console.error("Error fetching latest jobs:", error);
            } finally {
                set_loading(false);
            }
        };
        fetch_jobs();
    }, []);

    const jobsCol1 = jobs.slice(0, 4);
    const jobsCol2 = jobs.slice(4, 8);

    return (
        <section className="relative bg-neutrals-10 pb-10 pt-10 lg:py-[72px] px-4 lg:px-[124px] overflow-hidden">
            {/* Background Pattern */}
            <div className="absolute top-[83px] right-[-100px] w-full max-w-[860px] h-[794px] opacity-40 pointer-events-none">
                <Image
                    src="/latest-jobs/bg/pattern.svg"
                    alt="Pattern"
                    width={860}
                    height={794}
                    className="object-contain"
                    priority
                />
            </div>

            <div className="max-w-[1192px] mx-auto relative z-10">
                {/* Header */}
                <div className="flex flex-col lg:flex-row lg:justify-between lg:items-end mb-8 lg:mb-[48px] gap-4">
                    <h2 className="font-clash text-[32px] lg:text-[48px] font-semibold leading-[1.2] lg:leading-[1.1] text-neutrals-100 flex gap-2" style={{ fontFeatureSettings: "'cv11'" }}>
                        <span>Latest</span>
                        <span className="text-accents-blue">jobs open</span>
                    </h2>
                    <Link href="/jobs" className="hidden lg:flex items-center gap-[16px] text-brands-primary font-semibold text-base leading-[1.6] hover:gap-[20px] transition-all font-epilogue group">
                        <span>Show all jobs</span>
                        <div className="relative size-6 transition-transform group-hover:translate-x-1">
                            <Image
                                src="/featured-jobs/icons/arrow-right.svg"
                                alt="Arrow Right"
                                fill
                                className="object-contain"
                            />
                        </div>
                    </Link>
                </div>

                {loading ? (
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-[32px]">
                        <div className="flex flex-col gap-4">
                            {[1, 2, 3, 4].map(i => <div key={i} className="h-24 bg-white animate-pulse" />)}
                        </div>
                        <div className="flex flex-col gap-4">
                            {[1, 2, 3, 4].map(i => <div key={i} className="h-24 bg-white animate-pulse" />)}
                        </div>
                    </div>
                ) : (
                    <>
                        {/* Desktop Grid Layout */}
                        <div className="hidden lg:flex gap-[32px]">
                            <div className="flex-1 flex flex-col gap-[16px]">
                                {jobsCol1.map((job) => (
                                    <JobCard key={job._id} job={job} />
                                ))}
                            </div>
                            <div className="flex-1 flex flex-col gap-[16px]">
                                {jobsCol2.map((job) => (
                                    <JobCard key={job._id} job={job} />
                                ))}
                            </div>
                        </div>

                        {/* Mobile Single Column Layout */}
                        <div className="flex lg:hidden flex-col gap-4">
                            {jobs.map((job) => (
                                <JobCard key={job._id} job={job} />
                            ))}
                        </div>
                    </>
                )}

                {/* Mobile Show All Jobs Link */}
                <div className="mt-8 lg:hidden">
                    <Link href="/jobs" className="flex items-center gap-4 text-brands-primary font-epilogue font-semibold text-base group">
                        <span>Show all jobs</span>
                        <div className="relative size-6 transition-transform group-hover:translate-x-1">
                            <Image
                                src="/featured-jobs/icons/arrow-right.svg"
                                alt="Arrow Right"
                                fill
                                className="object-contain"
                            />
                        </div>
                    </Link>
                </div>
            </div>
        </section>
    );
}
