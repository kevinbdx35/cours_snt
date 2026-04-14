import React from 'react';
import {
  Grid,
  Column,
  Heading,
  Button,
  Tile,
  Tag
} from '@carbon/react';
import { ArrowRight, Time } from '@carbon/icons-react';
import { themes } from '../utils/themes';

export function HomePage() {
  return (
    <>
      {/* Section Hero - Redesigned */}
      <div 
        className="snt-hero-modern snt-animate-fade-in" 
        style={{ 
          position: 'relative',
          background: 'linear-gradient(135deg, var(--snt-primary) 0%, var(--snt-accent) 70%, var(--snt-secondary) 100%)',
          padding: 'var(--snt-space-3xl) 0', 
          marginBottom: 'var(--snt-space-3xl)',
          borderRadius: 'var(--snt-radius-2xl)',
          overflow: 'hidden',
          boxShadow: 'var(--snt-shadow-xl)'
        }} 
        role="banner"
      >
        {/* Background decorative elements */}
        <div 
          className="hero-decoration"
          style={{
            position: 'absolute',
            top: '-100px',
            right: '-100px',
            width: '300px',
            height: '300px',
            background: 'radial-gradient(circle, rgba(255,255,255,0.1) 0%, transparent 70%)',
            borderRadius: '50%',
            animation: 'pulse 3s ease-in-out infinite'
          }} 
        />
        
        <div 
          className="hero-decoration"
          style={{
            position: 'absolute',
            bottom: '-50px',
            left: '-50px',
            width: '200px',
            height: '200px',
            background: 'radial-gradient(circle, rgba(255,255,255,0.08) 0%, transparent 70%)',
            borderRadius: '50%',
            animation: 'pulse 4s ease-in-out infinite',
            animationDelay: '1s'
          }} 
        />

        <Grid>
          <Column lg={12} md={8} sm={4}>
            <div style={{ 
              textAlign: 'center', 
              color: 'white',
              position: 'relative',
              zIndex: 1
            }}>
              {/* Badge */}
              <div 
                className="hero-badge"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 'var(--snt-space-sm)',
                  background: 'rgba(255, 255, 255, 0.15)',
                  padding: 'var(--snt-space-sm) var(--snt-space-lg)',
                  borderRadius: 'var(--snt-radius-xl)',
                  marginBottom: 'var(--snt-space-xl)',
                  backdropFilter: 'blur(10px)',
                  border: '1px solid rgba(255, 255, 255, 0.2)',
                  boxShadow: 'var(--snt-shadow-md)'
                }}
              >
                <span style={{
                  width: '8px',
                  height: '8px',
                  borderRadius: '50%',
                  background: 'var(--snt-secondary)',
                  animation: 'pulse 2s ease-in-out infinite'
                }} />
                <span style={{ fontSize: 'var(--snt-font-size-sm)', fontWeight: 'var(--snt-font-weight-medium)' }}>
                  Cours interactif • Classe de Seconde
                </span>
              </div>

              <h1 
                className="snt-heading-1" 
                style={{ 
                  marginBottom: 'var(--snt-space-xl)', 
                  color: 'white',
                  fontSize: 'clamp(2rem, 5vw, 4rem)',
                  lineHeight: '1.1',
                  textShadow: '0 4px 20px rgba(0,0,0,0.3)'
                }} 
                id="main-title"
              >
                Sciences Numériques<br />
                <span style={{
                  background: 'linear-gradient(135deg, var(--snt-accent-alt), var(--snt-white))',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text'
                }}>
                  et Technologie
                </span>
              </h1>
              
              <p 
                className="snt-body-lg" 
                style={{ 
                  marginBottom: 'var(--snt-space-2xl)', 
                  maxWidth: '700px', 
                  margin: '0 auto var(--snt-space-2xl)',
                  color: 'rgba(255, 255, 255, 0.9)',
                  fontSize: 'var(--snt-font-size-xl)',
                  lineHeight: 'var(--snt-line-height-relaxed)',
                  textShadow: '0 2px 10px rgba(0,0,0,0.2)'
                }} 
                aria-describedby="main-title"
              >
                Découvrez les enjeux du numérique dans notre société à travers 8 thèmes passionnants. 
                Développez votre esprit critique et votre culture scientifique et technologique.
              </p>

              {/* Stats */}
              <div 
                className="hero-stats"
                style={{
                  display: 'flex',
                  justifyContent: 'center',
                  gap: 'var(--snt-space-2xl)',
                  marginBottom: 'var(--snt-space-2xl)',
                  flexWrap: 'wrap'
                }}
              >
                <div style={{ textAlign: 'center' }}>
                  <div style={{ 
                    fontSize: 'var(--snt-font-size-3xl)', 
                    fontWeight: 'var(--snt-font-weight-bold)',
                    color: 'var(--snt-accent-alt)'
                  }}>8</div>
                  <div style={{ fontSize: 'var(--snt-font-size-sm)', opacity: 0.9 }}>Thèmes</div>
                </div>
                <div style={{ textAlign: 'center' }}>
                  <div style={{ 
                    fontSize: 'var(--snt-font-size-3xl)', 
                    fontWeight: 'var(--snt-font-weight-bold)',
                    color: 'var(--snt-accent-alt)'
                  }}>1h30</div>
                  <div style={{ fontSize: 'var(--snt-font-size-sm)', opacity: 0.9 }}>Par semaine</div>
                </div>
                <div style={{ textAlign: 'center' }}>
                  <div style={{ 
                    fontSize: 'var(--snt-font-size-3xl)', 
                    fontWeight: 'var(--snt-font-weight-bold)',
                    color: 'var(--snt-accent-alt)'
                  }}>17h</div>
                  <div style={{ fontSize: 'var(--snt-font-size-sm)', opacity: 0.9 }}>Au total</div>
                </div>
              </div>
              
              <button
                className="snt-btn-primary snt-focus-ring"
                onClick={() => document.getElementById('themes')?.scrollIntoView({ behavior: 'smooth' })}
                style={{
                  background: 'linear-gradient(135deg, var(--snt-white), rgba(255,255,255,0.9))',
                  color: 'var(--snt-primary)',
                  border: 'none',
                  padding: 'var(--snt-space-lg) var(--snt-space-2xl)',
                  borderRadius: 'var(--snt-radius-xl)',
                  fontSize: 'var(--snt-font-size-lg)',
                  fontWeight: 'var(--snt-font-weight-semibold)',
                  cursor: 'pointer',
                  transition: 'all var(--snt-transition-normal)',
                  boxShadow: 'var(--snt-shadow-lg)',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 'var(--snt-space-sm)',
                  backdropFilter: 'blur(10px)'
                }}
                aria-label="Accéder à la liste des thèmes de cours"
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-4px) scale(1.05)';
                  e.currentTarget.style.boxShadow = 'var(--snt-shadow-xl)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0) scale(1)';
                  e.currentTarget.style.boxShadow = 'var(--snt-shadow-lg)';
                }}
                onFocus={(e) => {
                  e.currentTarget.style.transform = 'translateY(-4px) scale(1.05)';
                  e.currentTarget.style.boxShadow = 'var(--snt-shadow-xl)';
                }}
                onBlur={(e) => {
                  e.currentTarget.style.transform = 'translateY(0) scale(1)';
                  e.currentTarget.style.boxShadow = 'var(--snt-shadow-lg)';
                }}
              >
                <span>Commencer l'exploration</span>
                <ArrowRight size={24} aria-hidden="true" />
              </button>
            </div>
          </Column>
        </Grid>

        {/* Bottom wave decoration */}
        <div style={{
          position: 'absolute',
          bottom: '0',
          left: '0',
          right: '0',
          height: '6px',
          background: 'linear-gradient(90deg, var(--snt-accent-alt), var(--snt-secondary), var(--snt-primary))',
          borderRadius: '0 0 var(--snt-radius-2xl) var(--snt-radius-2xl)'
        }} />
      </div>

      {/* Section Présentation */}
      <Grid>
        <Column lg={12} md={8} sm={4}>
          <section className="snt-section" aria-labelledby="presentation-title">
            <Heading className="cds--type-heading-04" style={{ marginBottom: '1rem' }} id="presentation-title">
              Qu'est-ce que la SNT ?
            </Heading>
            <p className="cds--type-body-long-02" style={{ marginBottom: '2rem' }}>
              La SNT (Sciences Numériques et Technologie) est une matière obligatoire du tronc commun en classe de seconde. 
              Elle vise à comprendre les enjeux du numérique, développer l'esprit critique face aux technologies 
              et découvrir les métiers du secteur numérique.
            </p>
          </section>
        </Column>
      </Grid>

      {/* Section Objectifs */}
      <Grid>
        <Column lg={6} md={4} sm={4}>
          <section className="snt-section" aria-labelledby="objectifs-title">
            <Heading className="cds--type-heading-03" style={{ marginBottom: '1rem' }} id="objectifs-title">
              Objectifs pédagogiques
            </Heading>
            <ul className="cds--type-body-long-01" role="list">
              <li style={{ marginBottom: '0.5rem' }} role="listitem">Comprendre les enjeux du numérique dans la société</li>
              <li style={{ marginBottom: '0.5rem' }} role="listitem">Développer l'esprit critique face aux technologies</li>
              <li style={{ marginBottom: '0.5rem' }} role="listitem">Acquérir une culture scientifique et technologique</li>
              <li style={{ marginBottom: '0.5rem' }} role="listitem">Découvrir les métiers du numérique</li>
            </ul>
          </section>
        </Column>
        <Column lg={6} md={4} sm={4}>
          <section className="snt-section" aria-labelledby="approche-title">
            <Heading className="cds--type-heading-03" style={{ marginBottom: '1rem' }} id="approche-title">
              Approche pédagogique
            </Heading>
            <ul className="cds--type-body-long-01" role="list">
              <li style={{ marginBottom: '0.5rem' }} role="listitem">Mélange de théorie et de pratique</li>
              <li style={{ marginBottom: '0.5rem' }} role="listitem">Projets collaboratifs</li>
              <li style={{ marginBottom: '0.5rem' }} role="listitem">Utilisation d'outils numériques</li>
              <li style={{ marginBottom: '0.5rem' }} role="listitem">Focus sur la compréhension</li>
            </ul>
          </section>
        </Column>
      </Grid>

      {/* Section Thèmes */}
      <section id="themes" style={{ marginTop: '4rem' }} aria-labelledby="themes-title">
        <Grid>
          <Column lg={12} md={8} sm={4}>
            <Heading className="cds--type-heading-04" style={{ marginBottom: '2rem', textAlign: 'center' }} id="themes-title">
              Les 8 thèmes au programme
            </Heading>
          </Column>
        </Grid>

        <Grid role="list" style={{ gap: 'var(--snt-space-xl)' }}>
          {themes.map((theme, index) => (
            <Column key={theme.id} lg={4} md={4} sm={4} style={{ marginBottom: 'var(--snt-space-2xl)' }} role="listitem">
              <div 
                className="snt-theme-card-modern snt-animate-fade-in" 
                style={{ 
                  height: '100%',
                  position: 'relative',
                  background: 'linear-gradient(135deg, var(--snt-bg-card) 0%, var(--snt-bg-surface) 100%)',
                  border: '2px solid transparent',
                  borderRadius: 'var(--snt-radius-2xl)',
                  padding: 'var(--snt-space-2xl)',
                  boxShadow: 'var(--snt-shadow-lg)',
                  overflow: 'hidden',
                  transition: 'all var(--snt-transition-normal)',
                  cursor: 'pointer',
                  animationDelay: `${index * 100}ms`
                }}
                role="article"
                aria-labelledby={`theme-title-${theme.id}`}
                onClick={(e) => {
                  const target = e.target as HTMLElement;
                  if (target.tagName !== 'BUTTON' && target.tagName !== 'A') {
                    window.location.href = theme.path;
                  }
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-8px) scale(1.02)';
                  e.currentTarget.style.boxShadow = 'var(--snt-shadow-glow), var(--snt-shadow-xl)';
                  e.currentTarget.style.borderColor = theme.color;
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0) scale(1)';
                  e.currentTarget.style.boxShadow = 'var(--snt-shadow-lg)';
                  e.currentTarget.style.borderColor = 'transparent';
                }}
              >
                {/* Background decorative elements */}
                <div 
                  className="theme-bg-decoration-large"
                  style={{
                    position: 'absolute',
                    top: '-30px',
                    right: '-30px',
                    width: '120px',
                    height: '120px',
                    background: `linear-gradient(135deg, ${theme.color}20, ${theme.color}10)`,
                    borderRadius: '50%',
                    zIndex: '0'
                  }} 
                />
                
                <div 
                  className="theme-bg-decoration-small"
                  style={{
                    position: 'absolute',
                    bottom: '-20px',
                    left: '-20px',
                    width: '80px',
                    height: '80px',
                    background: `linear-gradient(135deg, var(--snt-secondary)15, var(--snt-primary)10)`,
                    borderRadius: '50%',
                    zIndex: '0'
                  }} 
                />

                {/* Duration tag */}
                <div style={{ 
                  position: 'absolute', 
                  top: 'var(--snt-space-lg)', 
                  right: 'var(--snt-space-lg)',
                  zIndex: '2'
                }}>
                  <div 
                    className="theme-duration-tag"
                    style={{ 
                      background: `linear-gradient(135deg, ${theme.color}, ${theme.color}cc)`,
                      color: 'var(--snt-white)',
                      padding: 'var(--snt-space-xs) var(--snt-space-md)',
                      borderRadius: 'var(--snt-radius-xl)',
                      fontSize: 'var(--snt-font-size-sm)',
                      fontWeight: 'var(--snt-font-weight-semibold)',
                      display: 'flex',
                      alignItems: 'center',
                      gap: 'var(--snt-space-xs)',
                      boxShadow: 'var(--snt-shadow-md)',
                      backdropFilter: 'blur(10px)'
                    }}
                    aria-label={`Durée estimée: ${theme.duration}`}
                  >
                    <Time size={16} aria-hidden="true" />
                    {theme.duration}
                  </div>
                </div>
                
                {/* Content */}
                <div style={{ 
                  position: 'relative', 
                  zIndex: '1',
                  height: '100%',
                  display: 'flex',
                  flexDirection: 'column'
                }}>
                  {/* Header with number and icon */}
                  <div 
                    className="theme-header"
                    style={{ 
                      display: 'flex',
                      alignItems: 'center',
                      marginBottom: 'var(--snt-space-xl)',
                      paddingTop: 'var(--snt-space-lg)'
                    }}
                  >
                    <div 
                      className="theme-number-icon"
                      style={{ 
                        width: '64px', 
                        height: '64px', 
                        background: `linear-gradient(135deg, ${theme.color}, ${theme.color}dd)`,
                        borderRadius: 'var(--snt-radius-xl)', 
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        marginRight: 'var(--snt-space-lg)',
                        boxShadow: 'var(--snt-shadow-lg)',
                        position: 'relative',
                        overflow: 'hidden'
                      }}
                      aria-label={`Thème numéro ${index + 1}`}
                    >
                      {/* Inner glow effect */}
                      <div style={{
                        position: 'absolute',
                        inset: '0',
                        background: `radial-gradient(circle at center, ${theme.color}40 0%, transparent 70%)`,
                        animation: 'pulse 2s ease-in-out infinite'
                      }} />
                      
                      <span style={{ 
                        color: 'var(--snt-white)', 
                        fontSize: 'var(--snt-font-size-2xl)',
                        fontWeight: 'var(--snt-font-weight-bold)',
                        position: 'relative',
                        zIndex: '1'
                      }} aria-hidden="true">
                        {index + 1}
                      </span>
                    </div>
                    
                    {/* Progress indicator */}
                    <div 
                      className="theme-progress"
                      style={{
                        flex: '1',
                        height: '4px',
                        background: 'var(--snt-border-primary)',
                        borderRadius: 'var(--snt-radius-sm)',
                        overflow: 'hidden'
                      }}
                    >
                      <div style={{
                        height: '100%',
                        width: `${Math.min(100, (index + 1) * 12.5)}%`,
                        background: `linear-gradient(90deg, ${theme.color}, var(--snt-secondary))`,
                        borderRadius: 'var(--snt-radius-sm)',
                        transition: 'width 1s ease-out',
                        animationDelay: `${(index * 200) + 500}ms`
                      }} />
                    </div>
                  </div>
                  
                  {/* Title */}
                  <h3 
                    className="snt-heading-3" 
                    style={{ 
                      marginBottom: 'var(--snt-space-md)',
                      background: `linear-gradient(135deg, var(--snt-text-primary), ${theme.color})`,
                      WebkitBackgroundClip: 'text',
                      WebkitTextFillColor: 'transparent',
                      backgroundClip: 'text',
                      lineHeight: 'var(--snt-line-height-tight)'
                    }} 
                    id={`theme-title-${theme.id}`}
                  >
                    {theme.title}
                  </h3>
                  
                  {/* Description */}
                  <p 
                    className="snt-body" 
                    style={{ 
                      marginBottom: 'var(--snt-space-2xl)',
                      flex: '1',
                      lineHeight: 'var(--snt-line-height-relaxed)',
                      color: 'var(--snt-text-secondary)'
                    }}
                  >
                    {theme.description}
                  </p>
                  
                  {/* Action button */}
                  <div style={{ marginTop: 'auto' }}>
                    <button
                      className="snt-btn-primary snt-focus-ring"
                      onClick={(e) => {
                        e.stopPropagation();
                        window.location.href = theme.path;
                      }}
                      style={{ 
                        width: '100%',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: 'var(--snt-space-sm)',
                        background: `linear-gradient(135deg, ${theme.color}, ${theme.color}dd)`,
                        border: 'none',
                        padding: 'var(--snt-space-md) var(--snt-space-xl)',
                        borderRadius: 'var(--snt-radius-lg)',
                        color: 'var(--snt-white)',
                        fontSize: 'var(--snt-font-size-base)',
                        fontWeight: 'var(--snt-font-weight-semibold)',
                        cursor: 'pointer',
                        transition: 'all var(--snt-transition-normal)',
                        boxShadow: 'var(--snt-shadow-md)'
                      }}
                      aria-label={`Découvrir le thème ${theme.title}`}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.transform = 'translateY(-2px)';
                        e.currentTarget.style.boxShadow = 'var(--snt-shadow-lg)';
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.transform = 'translateY(0)';
                        e.currentTarget.style.boxShadow = 'var(--snt-shadow-md)';
                      }}
                    >
                      <span>Découvrir ce thème</span>
                      <ArrowRight size={20} aria-hidden="true" />
                    </button>
                  </div>
                </div>

                {/* Bottom decorative border */}
                <div style={{
                  position: 'absolute',
                  bottom: '0',
                  left: '0',
                  right: '0',
                  height: '4px',
                  background: `linear-gradient(90deg, ${theme.color}, var(--snt-secondary), var(--snt-accent))`,
                  borderRadius: '0 0 var(--snt-radius-2xl) var(--snt-radius-2xl)'
                }} />
              </div>
            </Column>
          ))}
        </Grid>
      </section>

      {/* Section À propos */}
      <section 
        style={{ marginTop: '4rem', padding: '3rem 0', backgroundColor: 'var(--snt-bg-light)' }}
        aria-labelledby="about-title"
      >
        <Grid>
          <Column lg={8} md={6} sm={4} offset={{ lg: 2, md: 1 }}>
            <div style={{ textAlign: 'center' }}>
              <Heading className="cds--type-heading-04" style={{ marginBottom: '1rem' }} id="about-title">
                Un cours interactif et moderne
              </Heading>
              <p className="cds--type-body-long-02" style={{ marginBottom: '2rem' }}>
                Ce cours a été conçu pour offrir une expérience d'apprentissage engageante et interactive. 
                Chaque thème combine contenus théoriques, exercices pratiques et quiz pour une meilleure assimilation.
              </p>
              <p className="cds--type-body-long-01">
                <strong>Volume horaire :</strong> <span aria-label="1 heure 30 minutes par semaine">1h30 par semaine</span> • <strong>Durée totale :</strong> <span aria-label="environ 17 heures">~17 heures</span>
              </p>
            </div>
          </Column>
        </Grid>
      </section>
    </>
  );
}