import Image from "next/image";

const Hero = () => {
  return (
    <div className="relative min-h-[420px] w-full overflow-hidden sm:min-h-[480px]">
      <Image
      src="/optimized/services-hero.webp"
        alt="WOW The World services"
        fill
        className="object-cover"
        sizes="100vw"
        preload
      />
    </div>
  );
};

export default Hero;
