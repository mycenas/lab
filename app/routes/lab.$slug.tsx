import { useParams } from "react-router";
import { experiments } from "../lib/experiments";
import HelloUI from "../experiments/HelloUI";

export default function LabExperiment() {
  const { slug } = useParams();
  const experiment = experiments.find(e => e.slug === slug);

  if (!experiment) {
    return <p>Unknown experiment</p>;
  }

  if (slug === "hello-ui") {
    return <HelloUI />;
  }

  return <p>Experiment not implemented yet.</p>;
}
