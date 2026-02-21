import { SofaViewer } from "@/components/3d";
import { ConfiguratorPanel } from "@/components/ui";

export default function Home() {
  return (
    <div className="relative flex flex-1 flex-col min-h-0">
      <section className="flex flex-1 flex-col items-center justify-center p-4 lg:p-6 min-h-0">
        <SofaViewer className="w-full max-w-4xl rounded-lg border border-border shadow-sm" />
      </section>
      <ConfiguratorPanel />
    </div>
  );
}
