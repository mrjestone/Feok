import Stepper from "@/components/frontend/orderingProcess/Stepper";

export default function Page() {
  return (
    <div className="lg:flex  lg:justify-center lg:items-center lg:min-h-screen">
      {/* This will center Stepper on desktop, but keep normal layout on mobile */}
      <Stepper />
    </div>
  );
}
