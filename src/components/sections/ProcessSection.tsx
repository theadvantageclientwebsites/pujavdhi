import {
  RiHandHeartLine,
  RiCalendarCheckLine,
  RiSparklingLine,
} from "react-icons/ri";
import ProcessSteps, { type ProcessStep } from "@/components/ui/ProcessSteps";

const STEPS: ProcessStep[] = [
  {
    icon: <RiHandHeartLine />,
    title: "Choose Your Puja",
    description: "Select the Pooja or service you want.",
  },
  {
    icon: <RiCalendarCheckLine />,
    title: "Book & Pay",
    description: "Choose your preferred date, time and payment.",
  },
  {
    icon: <RiSparklingLine />,
    title: "Puja Performed",
    description: "Our pandit on the given date and time will perform the puja and Yajman can participate.",
  },
];

export default function ProcessSection() {
  return (
    <ProcessSteps
      eyebrow="Our Process"
      heading={
        <>
          Simple Steps to Book{" "}
          <span className="text-[#FF6A00]">Your Pooja</span>
        </>
      }
      steps={STEPS}
    />
  );
}
