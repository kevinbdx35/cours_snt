import type { Route } from "./+types/methodologie";
import { Grid, Column, Heading } from '@carbon/react';

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Méthodologie - SNT" },
    { name: "description", content: "Méthodologie et conseils pour réussir en SNT" },
  ];
}

export default function Methodologie() {
  return (
    <>
      <Grid>
        <Column lg={12} md={8} sm={4}>
          <Heading className="cds--type-display-01" style={{ marginBottom: '2rem' }}>
            Méthodologie SNT
          </Heading>
        </Column>
      </Grid>

      <Grid>
        <Column lg={12} md={8} sm={4}>
          <div className="snt-card">
            <Heading className="cds--type-heading-03" style={{ marginBottom: '1rem' }}>
              Comment utiliser ce cours efficacement
            </Heading>
            <p className="cds--type-body-long-01">
              Contenu méthodologique en cours de développement...
            </p>
          </div>
        </Column>
      </Grid>
    </>
  );
}