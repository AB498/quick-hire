"use client";

import Image from "next/image";
import Link from "next/link";

interface category_data {
    id: string;
    name: string;
    count: number;
    icon: string;
    active?: boolean;
}

const job_categories: category_data[] = [
    {
        id: "design",
        name: "Design",
        count: 235,
        icon: "/job-categories/icons/design.svg",
    },
    {
        id: "sales",
        name: "Sales",
        count: 756,
        icon: "/job-categories/icons/sales.svg",
    },
    {
        id: "marketing",
        name: "Marketing",
        count: 140,
        icon: "/job-categories/icons/marketing.svg",
    },
    {
        id: "finance",
        name: "Finance",
        count: 325,
        icon: "/job-categories/icons/finance.svg",
    },
    {
        id: "technology",
        name: "Technology",
        count: 436,
        icon: "/job-categories/icons/technology.svg",
    },
    {
        id: "engineering",
        name: "Engineering",
        count: 542,
        icon: "/job-categories/icons/engineering.svg",
    },
    {
        id: "business",
        name: "Business",
        count: 211,
        icon: "/job-categories/icons/business.svg",
    },
    {
        id: "human-resource",
        name: "Human Resource",
        count: 346,
        icon: "/job-categories/icons/human-resource.svg",
    },
];

export default function JobCategories() {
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

                {/* Cards Container */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-8">
                    {job_categories.map((category_item) => (
                        <div
                            key={category_item.id}
                            className="p-4 lg:p-8 border border-solid border-border-gray bg-white transition-all cursor-pointer group hover:bg-brands-primary hover:border-brands-primary hover:shadow-md flex flex-row lg:flex-col items-center lg:items-start gap-4 lg:gap-8"
                        >
                            {/* Icon Container */}
                            <div className="size-10 lg:size-12 relative flex-shrink-0 group-hover:brightness-0 group-hover:invert">
                                <Image
                                    src={category_item.icon}
                                    alt=""
                                    fill
                                    className="object-contain"
                                />
                            </div>

                            {/* Text and Actions */}
                            <div className="flex-1 lg:w-full">
                                <h3 className="font-clash text-[20px] lg:text-2xl font-semibold leading-[1.2] lg:mb-3 text-neutrals-100 group-hover:text-white" style={{ fontFeatureSettings: "'cv11'" }}>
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


