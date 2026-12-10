import GetStartedBtn from "../GetStartedBtn/GetStartedBtn";
export default function IntroBox({ head, para, style }) {
  return (
    <div className={style}>
      <h2 className="text-[clamp(38px,5vw,48px)] font-bold mb-4">{head}</h2>
      <p className="text-[clamp(16px,3vw,18px)] font-semibold leading-[2]">
        {para}
      </p>
      <GetStartedBtn
        bg="bg-white"
        text="text-gray-800"
        hover="hover:bg-blue-600"
        border="border-3 border-white"
      />
    </div>
  );
}
