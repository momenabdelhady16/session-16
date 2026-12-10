import GetStartedBtn from "../../GetStartedBtn/GetStartedBtn";
import team from "../../../assets/team-4-min.png";

export default function Support() {
  return (
    <div className="lg:px-[60px] xl:px-[350px] py-[50px] flex flex-col lg:flex-row justify-center items-center gap-5">
      <img src={team} alt="team-4" className="w-[75%] lg:w-[40%] xl:w-1/2 ml-12" />
      <div className="flex flex-col gap-4 w-full p-6 md:px-14 lg:w-[50%] ml-12">
        <h2 className="text-[clamp(36px,5vw,52px)] font-[500] ">24/7/365 Support</h2>
        <p className="text-[clamp(16px,3vw,18px)]">
          Sample text. Click to select the Text Element. Duis aute irure dolor
          in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla
          pariatur. Excepteur sint occaecat cupidatat non proident, sunt in
          culpa qui officia deserunt mollit anim id est laborum.
        </p>
        <p className=" text-[clamp(16px,3vw,18px)] my-7">
          Image from{" "}
          <a
            href="#"
            className=" underline-offset-8 underline decoration-1 hover:decoration-amber-500"
          >
            Freepik
          </a>
        </p>
        <GetStartedBtn bg="bg-amber-500" text="text-white text-[18px] font-semibold" hover="hover:bg-blue-600"/>
      </div>
    </div>
  );
}
