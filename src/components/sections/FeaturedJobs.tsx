import Image from "next/image";
import Link from "next/link";

interface Job {
    id: string;
    title: string;
    company: string;
    location: string;
    logo: string;
    type: string;
    description: string;
    tags: { label: string; color: string }[];
}

const jobs: Job[] = [
    {
        id: "1",
        title: "Email Marketing",
        company: "Revolut",
        location: "Madrid, Spain",
        logo: "/featured-jobs/icons/revolut.png",
        type: "Full Time",
        description: "Revolut is looking for Email Marketing to help team ma ...",
        tags: [
            { label: "Marketing", color: "accents-yellow" },
            { label: "Design", color: "accents-green" },
        ],
    },
    {
        id: "2",
        title: "Brand Designer",
        company: "Dropbox",
        location: "San Fransisco, US",
        logo: "/featured-jobs/icons/dropbox.png",
        type: "Full Time",
        description: "Dropbox is looking for Brand Designer to help the team t ...",
        tags: [
            { label: "Design", color: "accents-green" },
            { label: "Business", color: "brands-primary" },
        ],
    },
    {
        id: "3",
        title: "Email Marketing",
        company: "Pitch",
        location: "Berlin, Germany",
        logo: "/featured-jobs/icons/pitch.png",
        type: "Full Time",
        description: "Pitch is looking for Customer Manager to join marketing t ...",
        tags: [
            { label: "Marketing", color: "accents-yellow" },
        ],
    },
    {
        id: "4",
        title: "Visual Designer",
        company: "Blinkist",
        location: "Granada, Spain",
        logo: "/featured-jobs/icons/blinkist.png",
        type: "Full Time",
        description: "Blinkist is looking for Visual Designer to help team desi ...",
        tags: [
            { label: "Design", color: "accents-green" },
        ],
    },
    {
        id: "5",
        title: "Product Designer",
        company: "ClassPass",
        location: "Manchester, UK",
        logo: "/featured-jobs/icons/classpass.png",
        type: "Full Time",
        description: "ClassPass is looking for Product Designer to help us...",
        tags: [
            { label: "Marketing", color: "accents-yellow" },
            { label: "Design", color: "accents-green" },
        ],
    },
    {
        id: "6",
        title: "Lead Designer",
        company: "Canva",
        location: "Ontario, Canada",
        logo: "/featured-jobs/icons/canva.png",
        type: "Full Time",
        description: "Canva is looking for Lead Engineer to help develop n ...",
        tags: [
            { label: "Design", color: "accents-green" },
            { label: "Business", color: "brands-primary" },
        ],
    },
    {
        id: "7",
        title: "Brand Strategist",
        company: "GoDaddy",
        location: "Marseille, France",
        logo: "/featured-jobs/icons/godaddy.png",
        type: "Full Time",
        description: "GoDaddy is looking for Brand Strategist to join the team...",
        tags: [
            { label: "Marketing", color: "accents-yellow" },
        ],
    },
    {
        id: "8",
        title: "Data Analyst",
        company: "Twitter",
        location: "San Diego, US",
        logo: "/featured-jobs/icons/twitter.png",
        type: "Full Time",
        description: "Twitter is looking for Data Analyst to help team desi ...",
        tags: [
            { label: "Technology", color: "accents-red" },
        ],
    },
];

export default function FeaturedJobs() {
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

                {/* Jobs Carousel/Grid */}
                <div className="flex lg:grid overflow-x-auto lg:overflow-visible snap-x snap-mandatory lg:snap-none no-scrollbar -mx-4 px-4 lg:mx-0 lg:px-0 grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-[32px]">
                    {jobs.map((job) => (
                        <div
                            key={job.id}
                            className="bg-white border border-[#D6DDEB] p-6 lg:p-[24px] flex flex-col gap-4 lg:gap-[16px] items-start min-h-[300px] min-w-[280px] lg:min-w-0 snap-center lg:snap-align-none"
                        >
                            <div className="flex justify-between items-start w-full">
                                <div className="w-10 lg:w-[48px] h-10 lg:h-[48px] relative">
                                    <Image
                                        src={job.logo}
                                        alt={job.company}
                                        fill
                                        className="object-contain"
                                    />
                                </div>
                                <div className="border border-brands-primary px-3 py-1 bg-brands-primary/5">
                                    <span className="text-brands-primary font-epilogue font-normal text-base leading-[1.6]">
                                        {job.type}
                                    </span>
                                </div>
                            </div>

                            <div className="flex flex-col gap-[2px]">
                                <h3 className="text-neutrals-100 font-epilogue text-[18px] font-semibold leading-[1.6]">
                                    {job.title}
                                </h3>
                                <div className="flex items-center gap-[8px] text-neutrals-80 font-epilogue font-normal text-base leading-[1.6]">
                                    <span>{job.company}</span>
                                    <div className="w-1 h-1 rounded-full bg-neutrals-80 opacity-30" />
                                    <span>{job.location}</span>
                                </div>
                            </div>

                            <p className="text-neutrals-60 text-base leading-[1.6] font-inter font-normal">
                                {job.description}
                            </p>

                            <div className="flex gap-2 flex-wrap mt-auto">
                                {job.tags.map((tag, index) => {
                                    let bgColorClass = "";
                                    let textColorClass = "";

                                    if (tag.color === "accents-yellow") {
                                        bgColorClass = "bg-[#ffb836]/10";
                                        textColorClass = "text-accents-yellow";
                                    } else if (tag.color === "accents-green") {
                                        bgColorClass = "bg-[#56cdad]/10";
                                        textColorClass = "text-accents-green";
                                    } else if (tag.color === "brands-primary") {
                                        bgColorClass = "bg-brands-primary/10";
                                        textColorClass = "text-brands-primary";
                                    } else if (tag.color === "accents-red") {
                                        bgColorClass = "bg-[#ff6550]/10";
                                        textColorClass = "text-accents-red";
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
                                })}
                            </div>
                        </div>
                    ))}
                </div>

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
