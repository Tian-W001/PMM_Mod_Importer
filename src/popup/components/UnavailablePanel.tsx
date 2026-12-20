import warningIcon from "@/assets/icons/FairyWarning.png";

const UnavailablePanel = () => (
  <section className="chess-background flex min-h-[340px] flex-col items-center justify-center gap-4 rounded-2xl rounded-tr-md border-4 border-black bg-[#333] px-6 py-8 text-center shadow-[1px_1px_2px_#fff2,-1px_-1px_2px_#0009]">
    <img src={warningIcon} alt="" className="size-12 object-contain" />
    <div className="flex flex-col gap-1.5">
      <h2 className="text-xl leading-tight font-bold text-white italic">No mod information available.</h2>
      <p className="text-sm leading-snug font-bold text-[#999]">
        Open a mod page with downloadable files, then open this extension again.
      </p>
    </div>
  </section>
);

export default UnavailablePanel;
