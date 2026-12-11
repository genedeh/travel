import Image from "next/image";

const Hero = () => {
  return (
    <section className="relative min-h-[420px] w-full overflow-hidden sm:min-h-[478px]">
      <Image
        src="/optimized/tour-packages-hero.webp"
        alt="Tour packages"
        fill
        className="object-cover"
        sizes="100vw"
        preload
      />
    </section>
  );
};

export default Hero;
