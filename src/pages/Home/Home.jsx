import MainLayout from "../../layouts/MainLayout";
import Hero from "../../components/Hero/Hero";

import AppCard from "../../components/AppCard/AppCard";

import SectionTitle from "../../components/Common/SectionTitle";

import { applications }
from "../../data/applications";

function Home() {
  return (
    <MainLayout>

      <Hero />

      <section className="apps-section">
        <div className="container">

          <SectionTitle
            badge="Applications"
            title="Our Products"
            subtitle="Explore Quantbit Applications"
          />

          <div className="apps-grid">

            {applications.map((app) => (
              <AppCard
                key={app.id}
                app={app}
              />
            ))}

          </div>

        </div>
      </section>

    </MainLayout>
  );
}

export default Home;