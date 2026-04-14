import React from 'react';
import { Grid, Column, Breadcrumb, BreadcrumbItem } from '@carbon/react';
import { BadgeCollection } from '../components/gamification/BadgeCollection';

export default function BadgesPage() {
  return (
    <Grid>
      <Column span={16}>
        <Breadcrumb style={{ marginBottom: '2rem' }}>
          <BreadcrumbItem href="/">Accueil</BreadcrumbItem>
          <BreadcrumbItem href="/badges" isCurrentPage>Collection de Badges</BreadcrumbItem>
        </Breadcrumb>
        
        <BadgeCollection />
      </Column>
    </Grid>
  );
}