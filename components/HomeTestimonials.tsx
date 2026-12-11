const benefits = [
  {
    title: "Travel planning",
    description:
      "Get help with flights, hotels, visas, passport processing, and tour packages.",
    icon: (
      <path
        d="M3 12.5 21 3l-6.5 18-3.2-7.3L3 12.5Zm8.3 1.2L21 3"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    ),
  },
  {
    title: "Clear guidance",
    description:
      "Talk with our team about the requirements and next steps for your request.",
    icon: (
      <path
        d="M12 3.5 19 6v5.2c0 4.3-2.8 7.5-7 9.3-4.2-1.8-7-5-7-9.3V6l7-2.5Zm-3.1 8.4 2.1 2.1 4.2-4.3"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    ),
  },
  {
    title: "Delivery services",
    description:
      "Arrange parcel, document, and goods deliveries for personal or business needs.",
    icon: (
      <path
        d="M3.5 7.5 12 3l8.5 4.5v9L12 21l-8.5-4.5v-9Zm0 0L12 12l8.5-4.5M12 12v9m-4.2-15.8 8.5 4.5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    ),
  },
];

const HomeTestimonials = () => (
  <section className="w-full bg-white px-4 py-12 sm:px-6 lg:py-14">
    <div className="mx-auto max-w-[1120px]">
      <div className="text-center">
        <p className="font-['Poppins'] text-[11px] font-semibold uppercase leading-[120%] text-[#0363F1]">
          Travel and logistics support
        </p>

        <h2 className="mx-auto mt-3 max-w-2xl font-['Poppins'] text-[22px] font-semibold leading-[130%] text-black sm:text-[26px]">
          Practical help for the journey ahead
        </h2>
      </div>

      <div className="mt-8 grid gap-4 md:grid-cols-3">
        {benefits.map((benefit) => (
          <article
            key={benefit.title}
            className="flex min-h-[180px] flex-col rounded-xl border border-[#0363F14D] bg-white p-5 shadow-[0_3px_12px_0_#0000000D] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_10px_24px_0_#0363F126] sm:p-6"
          >
            <span className="flex size-11 items-center justify-center rounded-full bg-[#E0EEFF] text-[#0363F1]">
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
              >
                {benefit.icon}
              </svg>
            </span>
            <h3 className="mt-4 font-['Poppins'] text-[16px] font-semibold text-black">
              {benefit.title}
            </h3>
            <p className="mt-2 font-['Poppins'] text-[14px] leading-[1.55] text-[#050505B2]">
              {benefit.description}
            </p>
          </article>
        ))}
      </div>
    </div>
  </section>
);

export default HomeTestimonials;
