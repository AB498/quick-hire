import Image from "next/image";

export default function FeaturedCompanies() {
    return (
        <section className="w-full bg-white flex flex-col gap-6 lg:gap-[32px] items-start py-10 lg:py-[48px] px-4 lg:px-0 max-w-[1240px] mx-auto">
            <p className="font-epilogue font-normal leading-[1.6] opacity-50 text-[#202430] text-[18px]">
                Companies we helped grow
            </p>

            {/* Logo Container: Grid on mobile, Flex justify-between on desktop */}
            <div className="grid grid-cols-2 md:grid-cols-3 lg:flex lg:flex-row lg:items-center lg:justify-between w-full gap-10 lg:gap-0">
                <div className="relative h-[40px] w-full max-w-[153px]">
                    <Image alt="Vodafone" className="object-contain object-left" fill src="/landing/logos/vodafone.svg" />
                </div>
                <div className="relative h-[32px] w-full max-w-[82px] lg:opacity-30">
                    <Image alt="Intel" className="object-contain object-left lg:object-center" fill src="/landing/logos/intel.svg" />
                </div>
                <div className="relative h-[32px] w-full max-w-[108px]">
                    <Image alt="Talkit" className="object-contain object-left lg:object-center" fill src="/landing/logos/talkit.svg" />
                </div>
                <div className="relative h-[28px] w-full max-w-[116px]">
                    <Image alt="AMD" className="object-contain object-left lg:object-center" fill src="/landing/logos/amd.svg" />
                </div>
                <div className="relative h-[24px] w-full max-w-[182px] lg:opacity-30">
                    <Image alt="Tesla" className="object-contain object-left lg:object-center" fill src="/landing/logos/tesla.svg" />
                </div>
            </div>
        </section>
    );
}
