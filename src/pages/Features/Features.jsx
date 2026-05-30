import MainLayout from "../../layouts/MainLayout";
import Breadcrumb from "../../components/Common/Breadcrumb";
import PageHeader from "../../components/Common/PageHeader";
import FeatureCard from "../../components/FeatureCard/FeatureCard";

import { features } from "../../data/features";

function Features() {
  return (
    <MainLayout>

      <Breadcrumb current="Features" />

      <PageHeader
        title="Platform Features"
        description="Explore enterprise-grade capabilities designed for modern organizations."
      />

      <section className="features-section">
        <div className="container">

          <div className="features-grid">

            {features.map((feature) => (
              <FeatureCard
                key={feature.id}
                icon={feature.icon}
                title={feature.title}
                description={feature.description}
              />
            ))}

          </div>

        </div>
      </section>

    </MainLayout>
  );
}

export default Features;