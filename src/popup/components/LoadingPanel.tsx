import bangbooLoading from "@/assets/images/bangboo_loading.gif";

const LoadingPanel = () => (
  <section className="chess-background flex min-h-[340px] flex-col items-center justify-center gap-3 rounded-2xl rounded-tr-md border-4 border-black bg-[#333] p-6 shadow-[1px_1px_2px_#fff2,-1px_-1px_2px_#0009]">
    <img src={bangbooLoading} alt="" className="size-24 object-contain" />
    <p className="font-bold text-white">Reading mod page...</p>
  </section>
);

export default LoadingPanel;
