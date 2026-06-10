import PathHero from "../components/path/PathHero";
import ExperienceTimeline from "../components/path/ExperienceTimeline";
import TechnicalArsenal from "../components/path/TechnicalArsenal";

function PathPage() {
  return (
    <div className="pb-8">
      <PathHero />
      <ExperienceTimeline />
      <TechnicalArsenal />
    </div>
  );
}

export default PathPage;
