"use client";

import Image from "next/image";
import Link from "next/link";
import React, { useState, useEffect } from "react";
import axios from "axios";
import { useRouter } from "next/navigation";

interface category_data {
    name: string;
    count: number;
}

export default function JobCategories() {
    const router = useRouter();
    const [categories, setCategories] = useState<category_data[]>([]);
    const [loading, setLoading] = useState(true);

    const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001";

    useEffect(() => {
        const fetchCategories = async () => {
            try {
                const response = await axios.get(`${API_URL}/api/jobs/categories`);
                if (response.data.status === "success") {
                    setCategories(response.data.data.slice(0, 8)); // Top 8 categories
                }
            } catch (error) {
                console.error("Error fetching job categories:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchCategories();
    }, [API_URL]);

    const handleCategoryClick = (categoryName: string) => {
        const params = new URLSearchParams();
        params.set("category", categoryName);
        router.push(`/jobs?${params.toString()}`);
    };

    // Helper to resolve icon dynamically or fallback
    const getCategoryIcon = (categoryName: string) => {
        const slug = categoryName.toLowerCase().replace(/[^a-z0-9]/g, '-');
        const knownIcons = ['design', 'sales', 'marketing', 'finance', 'technology', 'engineering', 'business', 'human-resource'];

        if (knownIcons.includes(slug)) {
            return `/job-categories/icons/${slug}.svg`;
        }
        // Fallback generic icon (business as default)
        return `/job-categories/icons/business.svg`;
    };

    return (
        <section className="bg-white py-10 lg:py-[72px] px-4 lg:px-[124px]">
            <div className="max-w-[1240px] mx-auto">
                {/* Header - Horizontal only on desktop */}
                <div className="flex flex-col lg:flex-row items-start lg:items-end justify-between mb-6 lg:mb-[48px] gap-4">
                    <h2
                        className="font-clash text-[32px] lg:text-[48px] font-semibold leading-[1.2] lg:leading-[1.1] text-neutrals-100"
                        style={{ fontFeatureSettings: "'cv11'" }}
                    >
                        Explore by <span className="text-[#26a4ff]">category</span>
                    </h2>
                    {/* Only visible on desktop/tablet */}
                    <Link
                        href="/jobs"
                        className="hidden lg:flex items-center gap-4 text-brands-primary font-epilogue font-semibold text-base group"
                    >
                        Show all jobs
                        <div className="relative size-6 transition-transform group-hover:translate-x-1">
                            <div className="relative size-full -rotate-90 flex items-center justify-center">
                                <Image src="/job-categories/icons/arrow-right-1.svg" alt="" fill />
                            </div>
                        </div>
                    </Link>
                </div>

                {loading ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-8">
                        {[1, 2, 3, 4, 5, 6, 7, 8].map(i => (
                            <div key={i} className="h-[200px] border border-border-gray bg-neutrals-10 animate-pulse" />
                        ))}
                    </div>
                ) : (
                    /* Cards Container */
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-8">
                        {categories.map((category_item) => (
                            <div
                                key={category_item.name}
                                onClick={() => handleCategoryClick(category_item.name)}
                                className="p-4 lg:p-8 border border-solid border-border-gray bg-white transition-all cursor-pointer group hover:bg-brands-primary hover:border-brands-primary hover:shadow-md flex flex-row lg:flex-col items-center lg:items-start gap-4 lg:gap-8"
                            >
                                {/* Icon Container */}
                                <div className="size-10 lg:size-12 relative flex-shrink-0 group-hover:brightness-0 group-hover:invert">
                                    <Image
                                        src={getCategoryIcon(category_item.name)}
                                        alt={category_item.name}
                                        fill
                                        className="object-contain"
                                    />
                                </div>

                                {/* Text and Actions */}
                                <div className="flex-1 lg:w-full">
                                    <h3 className="font-clash text-[20px] lg:text-2xl font-semibold leading-[1.2] lg:mb-3 text-neutrals-100 group-hover:text-white truncate" style={{ fontFeatureSettings: "'cv11'" }}>
                                        {category_item.name}
                                    </h3>
                                    <div className="flex items-center justify-between lg:justify-start lg:gap-4 group/item">
                                        <p className="font-epilogue text-base lg:text-lg leading-[1.6] text-neutrals-60 group-hover:text-white/80">
                                            {category_item.count} jobs available
                                        </p>
                                        <div className="relative size-6 transition-transform group-hover/item:translate-x-1">
                                            <Image
                                                src="/job-categories/icons/arrow-right.svg"
                                                alt=""
                                                fill
                                                className="group-hover:brightness-0 group-hover:invert"
                                            />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}

                {/* Mobile Show All Jobs - Only visible on small screens */}
                <div className="mt-8 lg:hidden">
                    <Link
                        href="/jobs"
                        className="flex items-center gap-4 text-brands-primary font-epilogue font-semibold text-base group"
                    >
                        Show all jobs
                        <div className="relative size-6 transition-transform group-hover:translate-x-1">
                            <div className="relative size-full -rotate-90 flex items-center justify-center">
                                <Image src="/job-categories/icons/arrow-right-1.svg" alt="" fill />
                            </div>
                        </div>
                    </Link>
                </div>
            </div>
        </section>
    );
}
