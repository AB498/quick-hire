import Image from "next/image";

export default function StartPostingCTA() {
    return (
        <section className="bg-white px-4 py-10 lg:px-[124px] lg:py-[72px] overflow-hidden" data-node-id="501:1598">
            <div className="mx-auto max-w-[1192px] h-[640px] lg:h-[414px] relative" data-node-id="I501:1598;292:10039">
                {/* Background Shape */}
                <div className="absolute inset-0 z-0">
                    <Image
                        src="/cta/images/cta-bg-pattern-mobile.svg"
                        alt="Background Shape"
                        fill
                        className="object-cover lg:hidden"
                        priority
                    />
                    <Image
                        src="/cta/images/cta-bg-pattern.svg"
                        alt="Background Shape"
                        fill
                        className="object-contain hidden lg:block"
                        priority
                    />
                </div>

                {/* Content Layer */}
                <div className="relative z-10 w-full h-full flex flex-col items-center lg:block">
                    {/* Text Group */}
                    <div
                        className="w-full lg:w-[364px] flex flex-col items-center lg:items-start text-center lg:text-left gap-4 lg:gap-[24px] mt-20 lg:mt-0 lg:absolute lg:left-[70px] lg:top-[93px]"
                        data-node-id="I501:1598;292:10040"
                    >
                        <h2 className="font-clash text-[32px] lg:text-[48px] px-6 lg:px-0 font-semibold leading-[1.2] lg:leading-[1.1] text-white" style={{ fontFeatureSettings: "'cv11'" }} data-node-id="I501:1598;292:10041">
                            Start posting jobs today
                        </h2>
                        <p className="font-epilogue text-[16px] font-medium leading-[1.6] text-white max-w-[280px] lg:max-w-none" data-node-id="I501:1598;292:10042">
                            Start posting jobs for only $10.
                        </p>
                        <button className="bg-white text-[#4640DE] px-[24px] py-[12px] font-epilogue font-bold text-[16px] leading-[1.6] hover:bg-neutral-50 transition-all shadow-sm w-[calc(100%-48px)] lg:w-fit" data-node-id="I501:1598;292:10043">
                            Sign Up For Free
                        </button>
                    </div>

                    {/* Dashboard Preview Overlay */}
                    <div
                        className="ml-12 sm:ml-0 mt-12 lg:mt-0 w-[404px] h-[246px] lg:w-[564px] lg:h-[346px] lg:absolute lg:left-[558px] lg:top-[68px] overflow-hidden bg-white shadow-2xl"
                        data-node-id="I501:1598;2017:39896"
                    >
                        <div className="w-full h-full relative">
                            <Image
                                src="/cta/images/dashboard-preview-mobile.png"
                                alt="Dashboard Preview"
                                fill
                                className="object-cover lg:hidden"
                            />
                            <Image
                                src="/cta/images/dashboard-preview.png"
                                alt="Dashboard Preview"
                                fill
                                className="object-cover object-left-top hidden lg:block"
                            />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
