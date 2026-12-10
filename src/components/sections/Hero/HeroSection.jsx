import GetStartedBtn from "../../GetStartedBtn/GetStartedBtn";

export default function Hero() {
  return (
    <>
      <section className="w-full bg-linear-to-r from-indigo-700 from-30% to-blue-600 to-70% flex flex-col lg:flex-row gap-10  py-[80px] px-[40px] md:px-[50px] lg:px-[80px] xl:px-[300px] items-center">
        <div className="flex flex-col justify-center gap-4 grow-1">
          <p className="text-white text-[clamp(17px,3vw,20px)] font-bold">
            🔥 Don't miss limited-time savings:
            <span className="text-orange-400 text-[clamp(17px,3vw,20px)]">
              {" "}
              Savings 20%
            </span>
          </p>
          <h1 className="text-white text-[clamp(42px,5vw,64px)] font-semibold leading-[1.15] mb-4">
            Everything for Your Site to Succeed
          </h1>
          <p className="text-white text-[clamp(17px,3vw,19px)] font-semibold">
            Image from{" "}
            <a
              href="#"
              className="text-white underline-offset-8 underline decoration-1 hover:decoration-amber-500"
            >
              Freepik
            </a>
          </p>
          <div className="flex gap-14 md:gap-18 lg:gap-20 mt-4 h-15 items-center ">
            <GetStartedBtn
              bg="bg-amber-500"
              text="text-white"
              hover="hover:bg-white hover:text-gray-800"
            />
            <div className="h-full  flex flex-col justify-between items-start ">
              <span className="text-white text-[clamp(16px,3vw,18px)] font-bold">
                Startinng at only
              </span>
              <span className="text-orange-400 font-semibold text-[clamp(16px,3vw,18px)]">
                $4.75/mo*
              </span>
            </div>
          </div>
        </div>
        <img
          src="https://assets.nicepagecdn.com/d2cc3eaa/6374224/images/website-min.png"
          alt="Website Preview"
          className=" w-[90%] lg:w-[50%]"
        />
      </section>
    </>
  );
}
