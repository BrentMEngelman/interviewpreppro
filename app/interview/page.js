import InterviewSession from "@/components/InterviewSession";
import SectionHeading from "@/components/SectionHeading";

export default function InterviewPage() {
  return (
    <div>
      <SectionHeading eyebrow="Practice under pressure" title="Interview mode." description="A timed, randomized interview simulation with a score report and answer review." />
      <InterviewSession />
    </div>
  );
}
