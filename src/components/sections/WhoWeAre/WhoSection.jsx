import IntroBox from "../../IntroBox/IntroBox";

export default function WhoSection() {
  const Data = [
    {
      head: "Who We Are",
      para: "Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit",
      style: "w-full rounded-b-xl p-10  md:absolute bg-amber-500 md:rounded-r-xl top-0 left-0 md:w-[50%] md:h-full",
    },
    {
      head: "20+ Years Experience",
      para: "Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit",
      style: "w-full rounded-b-xl p-10 md:w-[50%] md:ml-auto ",
    },
  ];
  return (
    <>
      <section className="w-full bg-linear-to-b from-indigo-700 from-30% to-blue-600 to-70% relative ">
        {Data.map((item, index) => (
          <IntroBox
            key={index}
            head={item.head}
            para={item.para}
            style={` text-white text-[clamp(20px,3vw,24px)] font-bold text-center w-1/2 h-full px-10 md:py-[70px] lg:py-[130px] flex flex-col gap-4 justify-between items-center ${item.style}`}
          />
        ))}
      </section>
    </>
  );
}
