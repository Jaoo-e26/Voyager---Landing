import { CometIcon, OrbitIcon, Telescope } from "@/components/icons";
import { FEATURE_ITEMS } from "@/data/features";

export function FeatureGrid() {
  return (
    <div className="container mt-12 grid grid-cols-1 gap-10 md:grid-cols-3 lg:mt-16 lg:gap-12">
      {FEATURE_ITEMS.map((feature) => {
        const Icon = feature.icon;
        return (
          <article key={feature.title} className="text-center">
            <Icon className="mx-auto h-12 w-12 text-paper" />
            <h3 className="mt-6 font-display text-xl">{feature.title}</h3>
            <p className="body-copy mt-3 text-sm text-paper/70">
              {feature.description}
            </p>
          </article>
        );
      })}
    </div>
  );
}
