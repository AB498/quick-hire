import Image from "next/image";

interface Job {
    id: string;
    title: string;
    company: string;
    location: string;
    logo: string;
    type: string;
    tags: { label: string; color: string }[];
}

const jobsCol1: Job[] = [
    {
        id: "l1",
        title: "Social Media Assistant",
        company: "Nomad",
        location: "Paris, France",
        logo: "/latest-jobs/icons/nomad.svg",
        type: "Full-Time",
        tags: [
            { label: "Marketing", color: "yellow" },
            { label: "Design", color: "purple" },
        ],
    },
    {
        id: "l2",
        title: "Brand Designer",
        company: "Dropbox",
        location: "San Fransisco, USA",
        logo: "/latest-jobs/icons/dropbox.svg",
        type: "Full-Time",
        tags: [
            { label: "Marketing", color: "yellow" },
            { label: "Design", color: "purple" },
        ],
    },
    {
        id: "l3",
        title: "Interactive Developer",
        company: "Terraform",
        location: "Hamburg, Germany",
        logo: "/latest-jobs/icons/terraform.svg",
        type: "Full-Time",
        tags: [
            { label: "Marketing", color: "yellow" },
            { label: "Design", color: "purple" },
        ],
    },
    {
        id: "l4",
        title: "HR Manager",
        company: "Packer",
        location: "Lucern, Switzerland",
        logo: "/latest-jobs/icons/packer.svg",
        type: "Full-Time",
        tags: [
            { label: "Marketing", color: "yellow" },
            { label: "Design", color: "purple" },
        ],
    },
];

const jobsCol2: Job[] = [
    {
        id: "l5",
        title: "Social Media Assistant",
        company: "Netlify",
        location: "Paris, France",
        logo: "/latest-jobs/icons/netlify.svg",
        type: "Full-Time",
        tags: [
            { label: "Marketing", color: "yellow" },
            { label: "Design", color: "purple" },
        ],
    },
    {
        id: "l6",
        title: "Brand Designer",
        company: "Maze",
        location: "San Fransisco, USA",
        logo: "/latest-jobs/icons/maze.svg",
        type: "Full-Time",
        tags: [
            { label: "Marketing", color: "yellow" },
            { label: "Design", color: "purple" },
        ],
    },
    {
        id: "l7",
        title: "Interactive Developer",
        company: "Udacity",
        location: "Hamburg, Germany",
        logo: "/latest-jobs/icons/udacity.svg",
        type: "Full-Time",
        tags: [
            { label: "Marketing", color: "yellow" },
            { label: "Design", color: "purple" },
        ],
    },
    {
        id: "l8",
        title: "HR Manager",
        company: "Webflow",
        location: "Lucern, Switzerland",
        logo: "/latest-jobs/icons/webflow.svg",
        type: "Full-Time",
        tags: [
            { label: "Marketing", color: "yellow" },
            { label: "Design", color: "purple" },
        ],
    },
];

function JobCard({ job }: { job: Job }) {
    return (
        <div className="bg-white p-4 lg:p-6 flex flex-col lg:flex-row gap-6 lg:gap-6 items-start border border-transparent lg:border-white hover:border-brands-primary/20 transition-all cursor-pointer shadow-sm lg:shadow-none">
            <div className="w-12 h-12 lg:w-16 lg:h-16 relative flex-shrink-0">
                <Image
                    src={job.logo}
                    alt={job.company}
                    fill
                    className="object-contain"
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
                            {job.type}
                        </span>
                    </div>
                    <div className="hidden lg:block w-px h-[26px] bg-neutrals-20 mx-1 self-stretch" />
                    <div className="flex gap-2 flex-wrap">
                        {job.tags.map((tag, index) => {
                            let borderColor = "";
                            let textColor = "";

                            if (tag.color === "yellow") {
                                textColor = "text-accents-yellow";
                                borderColor = "border-accents-yellow";
                            } else if (tag.color === "purple") {
                                textColor = "text-brands-primary";
                                borderColor = "border-brands-primary";
                            }

                            return (
                                <div
                                    key={index}
                                    className={`px-[10px] py-[6px] rounded-[80px] border ${borderColor}`}
                                >
                                    <span className={`${textColor} font-epilogue font-semibold text-sm leading-[1.6]`}>
                                        {tag.label}
                                    </span>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>
        </div>
    );
}

export default function LatestJobs() {
    const allJobs = [...jobsCol1, ...jobsCol2];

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
                    <button className="hidden lg:flex items-center gap-[16px] text-brands-primary font-semibold text-base leading-[1.6] hover:gap-[20px] transition-all font-epilogue group">
                        <span>Show all jobs</span>
                        <div className="relative size-6 transition-transform group-hover:translate-x-1">
                            <Image
                                src="/featured-jobs/icons/arrow-right.svg"
                                alt="Arrow Right"
                                fill
                                className="object-contain"
                            />
                        </div>
                    </button>
                </div>

                {/* Desktop Grid Layout */}
                <div className="hidden lg:flex gap-[32px]">
                    <div className="flex-1 flex flex-col gap-[16px]">
                        {jobsCol1.map((job) => (
                            <JobCard key={job.id} job={job} />
                        ))}
                    </div>
                    <div className="flex-1 flex flex-col gap-[16px]">
                        {jobsCol2.map((job) => (
                            <JobCard key={job.id} job={job} />
                        ))}
                    </div>
                </div>

                {/* Mobile Single Column Layout */}
                <div className="flex lg:hidden flex-col gap-4">
                    {allJobs.map((job) => (
                        <JobCard key={job.id} job={job} />
                    ))}
                </div>

                {/* Mobile Show All Jobs Link */}
                <div className="mt-8 lg:hidden">
                    <button className="flex items-center gap-4 text-brands-primary font-epilogue font-semibold text-base group">
                        <span>Show all jobs</span>
                        <div className="relative size-6 transition-transform group-hover:translate-x-1">
                            <Image
                                src="/featured-jobs/icons/arrow-right.svg"
                                alt="Arrow Right"
                                fill
                                className="object-contain"
                            />
                        </div>
                    </button>
                </div>
            </div>
        </section>
    );
}
