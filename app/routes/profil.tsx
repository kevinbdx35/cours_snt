import React from 'react';
import { Grid, Column, Breadcrumb, BreadcrumbItem } from '@carbon/react';
import { UserDashboard } from '../components/gamification/UserDashboard';

export default function ProfilPage() {
  return (
    <Grid>
      <Column span={16}>
        <Breadcrumb style={{ marginBottom: '2rem' }}>
          <BreadcrumbItem href="/">Accueil</BreadcrumbItem>
          <BreadcrumbItem href="/profil" isCurrentPage>Mon Profil</BreadcrumbItem>
        </Breadcrumb>
        
        <UserDashboard />
      </Column>
    </Grid>
  );
}