import Image from "next/image";
import Link from "next/link";

export default function Footer() {
    return (
        <footer className="bg-[#202430] py-10 px-4 lg:py-[64px] lg:px-[124px] text-white">
            <div className="max-w-[1192px] mx-auto">
                <div className="flex flex-col lg:flex-row lg:justify-between items-start mb-10 lg:mb-[80px] gap-12 lg:gap-4">
                    {/* Left Column: Logo & Description */}
                    <div className="w-full lg:max-w-[376px]">
                        <div className="flex items-center gap-[8px] mb-6">
                            <div className="w-[32px] h-[32px] relative cursor-pointer">
                                <Image
                                    src="/footer/icons/logo-icon.svg"
                                    alt="QuickHire Logo"
                                    fill
                                    className="object-contain"
                                />
                            </div>
                            <span className="font-clash font-bold text-[24px] leading-[1.5] tracking-[-0.24px]" style={{ fontFeatureSettings: "'cv11'" }}>
                                QuickHire
                            </span>
                        </div>
                        <p className="text-[#D6DDEB] font-epilogue text-[16px] leading-[1.6]">
                            Great platform for the job seeker that passionate about startups. Find your dream job easier.
                        </p>
                    </div>

                    {/* Middle Columns: About & Resources */}
                    <div className="grid grid-cols-2 lg:flex gap-12 lg:gap-[100px] w-full lg:w-auto">
                        <div>
                            <h4 className="text-white font-epilogue font-semibold text-[18px] leading-[1.6] mb-6">
                                About
                            </h4>
                            <ul className="flex flex-col gap-4">
                                {["Companies", "Pricing", "Terms", "Advice", "Privacy Policy"].map((item) => (
                                    <li key={item}>
                                        <Link href="#" className="text-[#D6DDEB] font-epilogue text-[16px] leading-[1.6] hover:text-white transition-colors">
                                            {item}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                        <div>
                            <h4 className="text-white font-epilogue font-semibold text-[18px] leading-[1.6] mb-6">
                                Resources
                            </h4>
                            <ul className="flex flex-col gap-4">
                                {["Help Docs", "Guide", "Updates", "Contact Us"].map((item) => (
                                    <li key={item}>
                                        <Link href="#" className="text-[#D6DDEB] font-epilogue text-[16px] leading-[1.6] hover:text-white transition-colors">
                                            {item}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>

                    {/* Right Column: Subscribe */}
                    <div className="w-full lg:max-w-[361px]">
                        <h4 className="text-white font-epilogue font-semibold text-[18px] leading-[1.6] mb-6">
                            Get job notifications
                        </h4>
                        <p className="text-[#D6DDEB] font-epilogue text-[16px] leading-[1.6] mb-6">
                            The latest job news, articles, sent to your inbox weekly.
                        </p>
                        <div className="flex flex-col lg:flex-row gap-2 lg:gap-2">
                            <input
                                type="email"
                                placeholder="Email Address"
                                className="w-full lg:flex-grow bg-white border border-[#D6DDEB] px-4 py-3 text-neutrals-100 font-epilogue text-[16px] outline-none"
                            />
                            <button className="w-auto self-start sm:self-auto bg-brands-primary px-6 py-3 text-white font-epilogue font-bold text-[16px] hover:bg-opacity-90 transition-opacity shrink-0">
                                Subscribe
                            </button>
                        </div>
                    </div>
                </div>

                {/* Bottom Part */}
                <div className="pt-10 border-t border-white/10 flex flex-col lg:flex-row justify-center lg:justify-between items-center gap-6 lg:gap-0">
                    <p className="text-white/50 font-epilogue font-medium text-[16px] leading-[1.6] text-center lg:text-left">
                        2021 @ QuickHire. All rights reserved.
                    </p>
                    <div className="flex gap-4">
                        {[
                            { icon: "/footer/icons/facebook.svg", label: "Facebook" },
                            { icon: "/footer/icons/instagram.svg", label: "Instagram" },
                            { icon: "/footer/icons/dribbble.svg", label: "Dribbble" },
                            { icon: "/footer/icons/linkedin.svg", label: "LinkedIn" },
                            { icon: "/footer/icons/twitter.svg", label: "Twitter" },
                        ].map((social) => (
                            <Link
                                key={social.label}
                                href="#"
                                className="w-8 h-8 lg:w-8 lg:h-8 bg-white/10 rounded-full flex items-center justify-center hover:bg-white/20 transition-all overflow-hidden"
                            >
                                <div className="w-full h-full relative">
                                    <Image
                                        src={social.icon}
                                        alt={social.label}
                                        fill
                                        className="object-contain"
                                    />
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>
            </div>
        </footer>
    );
}
