import type { Route } from "./+types/ressources";
import { Grid, Column, Heading } from '@carbon/react';

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Ressources - SNT" },
    { name: "description", content: "Ressources externes et liens utiles pour approfondir les thèmes SNT" },
  ];
}

export default function Ressources() {
  return (
    <>
      <Grid>
        <Column lg={12} md={8} sm={4}>
          <Heading className="cds--type-display-01" style={{ marginBottom: '2rem' }}>
            Ressources externes
          </Heading>
        </Column>
      </Grid>

      <Grid>
        <Column lg={12} md={8} sm={4}>
          <div className="snt-card">
            <Heading className="cds--type-heading-03" style={{ marginBottom: '1rem' }}>
              Liens utiles et ressources complémentaires
            </Heading>
            <p className="cds--type-body-long-01">
              Liste de ressources en cours de compilation...
            </p>
          </div>
        </Column>
      </Grid>
    </>
  );
}