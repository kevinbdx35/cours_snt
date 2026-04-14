import type { Route } from "./+types/glossaire";
import { Grid, Column, Heading } from '@carbon/react';

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Glossaire - SNT" },
    { name: "description", content: "Glossaire des termes techniques utilisés en SNT" },
  ];
}

export default function Glossaire() {
  return (
    <>
      <Grid>
        <Column lg={12} md={8} sm={4}>
          <Heading className="cds--type-display-01" style={{ marginBottom: '2rem' }}>
            Glossaire SNT
          </Heading>
        </Column>
      </Grid>

      <Grid>
        <Column lg={12} md={8} sm={4}>
          <div className="snt-card">
            <Heading className="cds--type-heading-03" style={{ marginBottom: '1rem' }}>
              Définitions des termes techniques
            </Heading>
            <p className="cds--type-body-long-01">
              Glossaire en cours de développement...
            </p>
          </div>
        </Column>
      </Grid>
    </>
  );
}