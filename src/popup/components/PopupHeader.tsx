import DecoratedTitle from "./DecoratedTitle";
import ExitButton from "./ExitButton";

const PopupHeader = () => (
  <header className="flex shrink-0 items-center justify-between gap-1.5 bg-black/25 px-4 py-3.5 backdrop-blur-[2px]">
    <DecoratedTitle className="flex min-w-0 items-center gap-1.5">
      <h1 className="truncate text-xl leading-none font-bold text-white italic">PMM Mod Importer</h1>
    </DecoratedTitle>
    <ExitButton onClick={() => window.close()} />
  </header>
);

export default PopupHeader;
