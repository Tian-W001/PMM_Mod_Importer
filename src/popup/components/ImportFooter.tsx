import ZzzButton from "./ZzzButton";

interface ImportFooterProps {
  selectedCount: number;
  isImporting: boolean;
  onImport: () => void;
}

const ImportFooter = ({ selectedCount, isImporting, onImport }: ImportFooterProps) => {
  const canImport = selectedCount > 0 && !isImporting;

  return (
    <footer className="flex shrink-0 flex-col gap-2 border-t-2 border-black bg-black/60 px-4 py-3.5 backdrop-blur-sm">
      <ZzzButton
        icon={isImporting ? "Refresh" : "Download"}
        iconClassName={isImporting ? "animate-spin" : undefined}
        disabled={!canImport}
        onClick={onImport}
      >
        {isImporting ? "Importing..." : "Import"}
      </ZzzButton>
    </footer>
  );
};

export default ImportFooter;
