import FeatureCard from "./FeatureCard";
import features from "../../data/features";

function BentoGrid() {
  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {features.map((feature) => (
        <FeatureCard
          key={feature.id}
          feature={feature}
        />
      ))}
    </div>
  );
}

export default BentoGrid;