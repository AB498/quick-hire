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

export default function FeaturedJobs() {
    const [jobs, set_jobs] = useState<Job[]>([]);
    const [loading, set_loading] = useState(true);

    const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001";

    useEffect(() => {
        const fetch_jobs = async () => {
            try {
                const response = await axios.get(`${API_URL}/api/jobs`);
                if (response.data.status === "success") {
                    set_jobs(response.data.data.slice(0, 8)); // Limit to 8
                }
            } catch (error) {
                console.error("Error fetching featured jobs:", error);
            } finally {
                set_loading(false);
            }
        };
        fetch_jobs();
    }, []);

    return (
        <section className="bg-white px-4 lg:px-[124px] py-10 lg:pb-[72px] font-epilogue">
            <div className="max-w-[1192px] mx-auto">
                {/* Header */}
                <div className="flex flex-col lg:flex-row lg:justify-between lg:items-end mb-6 lg:mb-[48px] gap-4">
                    <h2 className="font-clash text-[32px] lg:text-[48px] font-semibold leading-[1.2] lg:leading-[1.1] text-neutrals-100 flex gap-2" style={{ fontFeatureSettings: "'cv11'" }}>
                        <span>Featured</span>
                        <span className="text-accents-blue">jobs</span>
                    </h2>
                    <Link
                        href="/jobs"
                        className="hidden lg:flex items-center gap-[16px] text-brands-primary font-semibold text-[16px] leading-[1.6] group"
                    >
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
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-[32px]">
                        {[1, 2, 3, 4].map(i => <div key={i} className="h-[300px] bg-neutrals-10 animate-pulse" />)}
                    </div>
                ) : (
                    <div className="flex lg:grid overflow-x-auto lg:overflow-visible snap-x snap-mandatory lg:snap-none no-scrollbar -mx-4 px-4 lg:mx-0 lg:px-0 grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-[32px]">
                        {jobs.map((job) => {
                            const logoSrc = job.logo || `/featured-jobs/icons/${job.company.toLowerCase()}.png`;

                            return (
                                <Link
                                    key={job._id}
                                    href={`/jobs/${job._id}`}
                                    className="bg-white border border-[#D6DDEB] p-6 lg:p-[24px] flex flex-col gap-4 lg:gap-[16px] items-start min-h-[300px] min-w-[280px] lg:min-w-0 snap-center lg:snap-align-none hover:border-brands-primary/20 transition-all cursor-pointer"
                                >
                                    <div className="flex justify-between items-start w-full">
                                        <div className="w-10 lg:w-[48px] h-10 lg:h-[48px] relative">
                                            <Image
                                                src={logoSrc}
                                                alt={job.company}
                                                fill
                                                className="object-contain"
                                                onError={(e: any) => {
                                                    e.target.src = "/featured-jobs/icons/revolut.png";
                                                }}
                                            />
                                        </div>
                                        <div className="border border-brands-primary px-3 py-1 bg-brands-primary/5">
                                            <span className="text-brands-primary font-epilogue font-normal text-base leading-[1.6]">
                                                {job.job_type || "Full Time"}
                                            </span>
                                        </div>
                                    </div>

                                    <div className="flex flex-col gap-[2px] w-full">
                                        <h3 className="text-neutrals-100 font-epilogue text-[18px] font-semibold leading-[1.6]">
                                            {job.title}
                                        </h3>
                                        <div className="flex items-center gap-[8px] text-neutrals-80 font-epilogue font-normal text-base leading-[1.6] whitespace-nowrap truncate">
                                            <span>{job.company}</span>
                                            <div className="w-1 h-1 rounded-full bg-neutrals-80 opacity-30" />
                                            <span>{job.location}</span>
                                        </div>
                                    </div>

                                    <p className="text-neutrals-60 text-base leading-[1.6] font-inter font-normal line-clamp-3">
                                        {job.description}
                                    </p>

                                    <div className="flex gap-2 flex-wrap mt-auto">
                                        {job.tags && job.tags.length > 0 ? (
                                            job.tags.map((tag, index) => {
                                                let bgColorClass = "bg-brands-primary/10";
                                                let textColorClass = "text-brands-primary";

                                                const color = tag.color?.toLowerCase();

                                                if (color === "accents-yellow" || color === "yellow") {
                                                    bgColorClass = "bg-[#ffb836]/10";
                                                    textColorClass = "text-[#ffb836]";
                                                } else if (color === "accents-green" || color === "green") {
                                                    bgColorClass = "bg-[#56cdad]/10";
                                                    textColorClass = "text-[#56cdad]";
                                                } else if (color === "accents-red" || color === "red") {
                                                    bgColorClass = "bg-[#ff6550]/10";
                                                    textColorClass = "text-[#ff6550]";
                                                } else if (color === "purple") {
                                                    bgColorClass = "bg-[#4640de]/10";
                                                    textColorClass = "text-[#4640de]";
                                                }

                                                return (
                                                    <div
                                                        key={index}
                                                        className={`px-4 py-1 rounded-[80px] ${bgColorClass}`}
                                                    >
                                                        <span className={`text-sm font-epilogue font-semibold leading-[1.6] ${textColorClass}`}>
                                                            {tag.label}
                                                        </span>
                                                    </div>
                                                );
                                            })
                                        ) : (
                                            <div className="px-4 py-1 rounded-[80px] bg-brands-primary/10">
                                                <span className="text-sm font-epilogue font-semibold leading-[1.6] text-brands-primary">
                                                    {job.category}
                                                </span>
                                            </div>
                                        )}
                                    </div>
                                </Link>
                            );
                        })}
                    </div>
                )}

                {/* Mobile Show All Jobs */}
                <div className="mt-8 lg:hidden">
                    <Link
                        href="/jobs"
                        className="flex items-center gap-4 text-brands-primary font-epilogue font-semibold text-base group"
                    >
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
