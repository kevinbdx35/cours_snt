import React from 'react';
import { Grid, Column, Breadcrumb, BreadcrumbItem } from '@carbon/react';
import { FlashcardDashboard } from '../components/flashcards/FlashcardDashboard';

export default function RevisionPage() {
  return (
    <Grid>
      <Column span={16}>
        <Breadcrumb style={{ marginBottom: '2rem' }}>
          <BreadcrumbItem href="/">Accueil</BreadcrumbItem>
          <BreadcrumbItem href="/revision" isCurrentPage>Mode Révision</BreadcrumbItem>
        </Breadcrumb>
        
        <FlashcardDashboard />
      </Column>
    </Grid>
  );
}