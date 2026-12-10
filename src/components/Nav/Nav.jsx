export default function Nav() {
  return (
    <>
      <nav className="flex justify-between items-center shadow-md px-[40px] md:px-[50px] lg:px-[80px] xl:px-[300px] py-4">
        <img
          src="https://assets.nicepagecdn.com/d2cc3eaa/6374224/images/logo-hostig.png"
          alt="logo"
          className="w-45 md:w-60 lg:w-65"
        />
        <div className="flex gap-6">
          <a className="text-[clamp(16px,3vw,22px)] font-[500] uppercase  underline-offset-10 hover:underline hover:decoration-3 hover:decoration-amber-500" href="#">Home</a>
          {/* TODO: convert pages anker tag to drop menu with 3 links (about, landing, our team) and add hover effect to show the drop menu */}
          <a className="text-[clamp(16px,3vw,22px)] font-[500] uppercase  underline-offset-10 hover:underline hover:decoration-3 hover:decoration-amber-500" href="#">Pages</a>
          <a className="text-[clamp(16px,3vw,22px)] font-[500] uppercase  underline-offset-10 hover:underline hover:decoration-3 hover:decoration-amber-500" href="#">Contact</a>
        </div>
      </nav>
    </>
  );
}
