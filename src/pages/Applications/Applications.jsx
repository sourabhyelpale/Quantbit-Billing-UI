import MainLayout from "../../layouts/MainLayout";
import Breadcrumb from "../../components/Common/Breadcrumb";
import PageHeader from "../../components/Common/PageHeader";

import AppCard from "../../components/AppCard/AppCard";

import { applications } from "../../data/applications";

function Applications() {
  return (
    <MainLayout>

      <Breadcrumb current="Applications" />

      <PageHeader
        title="Applications"
        description="Choose the right solution for your business."
      />

      <section className="apps-section">
        <div className="container">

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

export default Applications;