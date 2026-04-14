import type { Route } from "./+types/apropos";
import { Grid, Column, Heading, Tag } from '@carbon/react';

export function meta({}: Route.MetaArgs) {
  return [
    { title: "À propos - SNT" },
    { name: "description", content: "Informations sur ce cours interactif de Sciences Numériques et Technologie" },
  ];
}

export default function APropos() {
  return (
    <>
      {/* Hero Section */}
      <div 
        className="snt-hero-section snt-animate-fade-in"
        style={{
          position: 'relative',
          background: 'linear-gradient(135deg, var(--snt-primary-50) 0%, var(--snt-primary-100) 50%, var(--snt-accent-50) 100%)',
          borderRadius: 'var(--snt-radius-2xl)',
          padding: 'var(--snt-space-3xl)',
          marginBottom: 'var(--snt-space-3xl)',
          overflow: 'hidden',
          border: '2px solid var(--snt-border-subtle)',
          boxShadow: 'var(--snt-shadow-2xl)'
        }}
      >
        {/* Background decorations */}
        <div 
          className="hero-background"
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: 'radial-gradient(circle at 20% 80%, var(--snt-accent-20) 0%, transparent 50%), radial-gradient(circle at 80% 20%, var(--snt-primary-20) 0%, transparent 50%)',
            opacity: 0.3
          }}
        />
        <div 
          className="hero-pattern"
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23000000' fill-opacity='0.03'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
            opacity: 0.5
          }}
        />
        
        <Grid style={{ position: 'relative', zIndex: 2 }}>
          <Column lg={12} md={8} sm={4}>
            <div style={{ textAlign: 'center' }}>
              <div 
                style={{
                  fontSize: '4rem',
                  marginBottom: 'var(--snt-space-lg)',
                  filter: 'drop-shadow(0 4px 8px rgba(0, 0, 0, 0.1))'
                }}
              >
                🎓
              </div>
              <Heading 
                className="cds--type-display-02" 
                style={{ 
                  marginBottom: 'var(--snt-space-lg)',
                  color: 'var(--snt-text-primary)',
                  fontWeight: 700,
                  textShadow: '0 2px 4px rgba(0, 0, 0, 0.1)'
                }}
              >
                À propos du cours SNT
              </Heading>
              <p 
                className="cds--type-heading-03" 
                style={{ 
                  color: 'var(--snt-text-secondary)',
                  maxWidth: '900px',
                  margin: '0 auto',
                  lineHeight: 1.6,
                  marginBottom: 'var(--snt-space-xl)'
                }}
              >
                Plateforme interactive de Sciences Numériques et Technologie conçue pour accompagner 
                les élèves de seconde dans leur découverte du monde numérique
              </p>
              
              {/* Stats */}
              <div style={{ 
                display: 'flex', 
                justifyContent: 'center', 
                gap: 'var(--snt-space-xl)',
                flexWrap: 'wrap'
              }}>
                <div style={{ textAlign: 'center' }}>
                  <div 
                    className="cds--type-display-01" 
                    style={{ 
                      color: 'var(--snt-primary-70)',
                      fontWeight: 700,
                      marginBottom: 'var(--snt-space-xs)'
                    }}
                  >
                    8
                  </div>
                  <div className="cds--type-body-compact-01" style={{ color: 'var(--snt-text-secondary)' }}>
                    Thèmes
                  </div>
                </div>
                <div style={{ textAlign: 'center' }}>
                  <div 
                    className="cds--type-display-01" 
                    style={{ 
                      color: 'var(--snt-accent-70)',
                      fontWeight: 700,
                      marginBottom: 'var(--snt-space-xs)'
                    }}
                  >
                    40+
                  </div>
                  <div className="cds--type-body-compact-01" style={{ color: 'var(--snt-text-secondary)' }}>
                    Quiz
                  </div>
                </div>
                <div style={{ textAlign: 'center' }}>
                  <div 
                    className="cds--type-display-01" 
                    style={{ 
                      color: 'var(--snt-success-70)',
                      fontWeight: 700,
                      marginBottom: 'var(--snt-space-xs)'
                    }}
                  >
                    20h
                  </div>
                  <div className="cds--type-body-compact-01" style={{ color: 'var(--snt-text-secondary)' }}>
                    De contenu
                  </div>
                </div>
              </div>
            </div>
          </Column>
        </Grid>
      </div>

      {/* Main Content Cards */}
      <Grid style={{ marginBottom: 'var(--snt-space-3xl)' }}>
        <Column lg={4} md={8} sm={4}>
          <div 
            className="snt-theme-card-modern snt-animate-scale-in" 
            style={{ 
              height: '100%',
              position: 'relative',
              background: 'linear-gradient(135deg, var(--snt-bg-card) 0%, var(--snt-bg-surface) 100%)',
              border: '2px solid var(--snt-primary-20)',
              borderRadius: 'var(--snt-radius-2xl)',
              padding: 'var(--snt-space-2xl)',
              boxShadow: 'var(--snt-shadow-lg)',
              overflow: 'hidden',
              transition: 'all var(--snt-transition-normal)',
              marginBottom: 'var(--snt-space-xl)',
              animationDelay: '100ms',
              cursor: 'default'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-4px)';
              e.currentTarget.style.boxShadow = 'var(--snt-shadow-2xl)';
              e.currentTarget.style.borderColor = 'var(--snt-primary-40)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = 'var(--snt-shadow-lg)';
              e.currentTarget.style.borderColor = 'var(--snt-primary-20)';
            }}
          >
            <div 
              style={{
                fontSize: '3rem',
                marginBottom: 'var(--snt-space-lg)',
                textAlign: 'center',
                background: 'linear-gradient(135deg, var(--snt-primary-60), var(--snt-accent-60))',
                width: '80px',
                height: '80px',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto var(--snt-space-lg)',
                boxShadow: 'var(--snt-shadow-md)'
              }}
            >
              🎯
            </div>
            <Heading 
              className="cds--type-heading-03" 
              style={{ 
                marginBottom: 'var(--snt-space-lg)',
                color: 'var(--snt-text-primary)',
                textAlign: 'center'
              }}
            >
              Objectifs pédagogiques
            </Heading>
            <ul className="cds--type-body-long-01" style={{ listStyle: 'none', padding: 0 }}>
              <li style={{ 
                marginBottom: 'var(--snt-space-md)',
                padding: 'var(--snt-space-md)',
                background: 'var(--snt-primary-10)',
                borderRadius: 'var(--snt-radius-lg)',
                borderLeft: '4px solid var(--snt-primary-60)',
                transition: 'all var(--snt-transition-fast)'
              }}>
                <strong>🧠 Comprendre</strong> les enjeux du numérique dans la société
              </li>
              <li style={{ 
                marginBottom: 'var(--snt-space-md)',
                padding: 'var(--snt-space-md)',
                background: 'var(--snt-accent-10)',
                borderRadius: 'var(--snt-radius-lg)',
                borderLeft: '4px solid var(--snt-accent-60)',
                transition: 'all var(--snt-transition-fast)'
              }}>
                <strong>🔍 Développer</strong> l'esprit critique face aux technologies
              </li>
              <li style={{ 
                marginBottom: 'var(--snt-space-md)',
                padding: 'var(--snt-space-md)',
                background: 'var(--snt-success-10)',
                borderRadius: 'var(--snt-radius-lg)',
                borderLeft: '4px solid var(--snt-success-60)',
                transition: 'all var(--snt-transition-fast)'
              }}>
                <strong>🔬 Acquérir</strong> une culture scientifique et technologique
              </li>
              <li style={{ 
                marginBottom: '0',
                padding: 'var(--snt-space-md)',
                background: 'var(--snt-warning-10)',
                borderRadius: 'var(--snt-radius-lg)',
                borderLeft: '4px solid var(--snt-warning-60)',
                transition: 'all var(--snt-transition-fast)'
              }}>
                <strong>💼 Découvrir</strong> les métiers du numérique
              </li>
            </ul>
          </div>
        </Column>

        <Column lg={4} md={8} sm={4}>
          <div 
            className="snt-theme-card-modern snt-animate-scale-in" 
            style={{ 
              height: '100%',
              position: 'relative',
              background: 'linear-gradient(135deg, var(--snt-bg-card) 0%, var(--snt-bg-surface) 100%)',
              border: '2px solid var(--snt-accent-20)',
              borderRadius: 'var(--snt-radius-2xl)',
              padding: 'var(--snt-space-2xl)',
              boxShadow: 'var(--snt-shadow-lg)',
              overflow: 'hidden',
              transition: 'all var(--snt-transition-normal)',
              marginBottom: 'var(--snt-space-xl)',
              animationDelay: '200ms',
              cursor: 'default'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-4px)';
              e.currentTarget.style.boxShadow = 'var(--snt-shadow-2xl)';
              e.currentTarget.style.borderColor = 'var(--snt-accent-40)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = 'var(--snt-shadow-lg)';
              e.currentTarget.style.borderColor = 'var(--snt-accent-20)';
            }}
          >
            <div 
              style={{
                fontSize: '3rem',
                marginBottom: 'var(--snt-space-lg)',
                textAlign: 'center',
                background: 'linear-gradient(135deg, var(--snt-accent-60), var(--snt-primary-60))',
                width: '80px',
                height: '80px',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto var(--snt-space-lg)',
                boxShadow: 'var(--snt-shadow-md)'
              }}
            >
              📚
            </div>
            <Heading 
              className="cds--type-heading-03" 
              style={{ 
                marginBottom: 'var(--snt-space-lg)',
                color: 'var(--snt-text-primary)',
                textAlign: 'center'
              }}
            >
              Programme officiel
            </Heading>
            <p 
              className="cds--type-body-long-01" 
              style={{ 
                marginBottom: 'var(--snt-space-xl)',
                textAlign: 'center',
                color: 'var(--snt-text-secondary)',
                lineHeight: 1.6
              }}
            >
              Ce cours couvre l'intégralité du programme de SNT défini par le 
              Ministère de l'Éducation Nationale pour la classe de seconde.
            </p>
            <div style={{ 
              display: 'flex', 
              flexDirection: 'column',
              gap: 'var(--snt-space-md)',
              alignItems: 'center'
            }}>
              <Tag 
                type="outline" 
                style={{
                  background: 'var(--snt-primary-10)',
                  color: 'var(--snt-primary-70)',
                  border: '1px solid var(--snt-primary-30)',
                  fontSize: '0.875rem',
                  padding: 'var(--snt-space-sm) var(--snt-space-lg)'
                }}
              >
                📋 8 thèmes officiels
              </Tag>
              <Tag 
                type="outline"
                style={{
                  background: 'var(--snt-accent-10)',
                  color: 'var(--snt-accent-70)',
                  border: '1px solid var(--snt-accent-30)',
                  fontSize: '0.875rem',
                  padding: 'var(--snt-space-sm) var(--snt-space-lg)'
                }}
              >
                ⏱️ ~20h de cours
              </Tag>
              <Tag 
                type="outline"
                style={{
                  background: 'var(--snt-success-10)',
                  color: 'var(--snt-success-70)',
                  border: '1px solid var(--snt-success-30)',
                  fontSize: '0.875rem',
                  padding: 'var(--snt-space-sm) var(--snt-space-lg)'
                }}
              >
                🎮 Quiz interactifs
              </Tag>
            </div>
          </div>
        </Column>

        <Column lg={4} md={8} sm={4}>
          <div 
            className="snt-theme-card-modern snt-animate-scale-in" 
            style={{ 
              height: '100%',
              position: 'relative',
              background: 'linear-gradient(135deg, var(--snt-bg-card) 0%, var(--snt-bg-surface) 100%)',
              border: '2px solid var(--snt-success-20)',
              borderRadius: 'var(--snt-radius-2xl)',
              padding: 'var(--snt-space-2xl)',
              boxShadow: 'var(--snt-shadow-lg)',
              overflow: 'hidden',
              transition: 'all var(--snt-transition-normal)',
              marginBottom: 'var(--snt-space-xl)',
              animationDelay: '300ms',
              cursor: 'default'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-4px)';
              e.currentTarget.style.boxShadow = 'var(--snt-shadow-2xl)';
              e.currentTarget.style.borderColor = 'var(--snt-success-40)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = 'var(--snt-shadow-lg)';
              e.currentTarget.style.borderColor = 'var(--snt-success-20)';
            }}
          >
            <div 
              style={{
                fontSize: '3rem',
                marginBottom: 'var(--snt-space-lg)',
                textAlign: 'center',
                background: 'linear-gradient(135deg, var(--snt-success-60), var(--snt-accent-60))',
                width: '80px',
                height: '80px',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto var(--snt-space-lg)',
                boxShadow: 'var(--snt-shadow-md)'
              }}
            >
              🎨
            </div>
            <Heading 
              className="cds--type-heading-03" 
              style={{ 
                marginBottom: 'var(--snt-space-lg)',
                color: 'var(--snt-text-primary)',
                textAlign: 'center'
              }}
            >
              Expérience utilisateur
            </Heading>
            <ul className="cds--type-body-long-01" style={{ listStyle: 'none', padding: 0 }}>
              <li style={{ 
                marginBottom: 'var(--snt-space-md)',
                padding: 'var(--snt-space-md)',
                background: 'var(--snt-bg-subtle)',
                borderRadius: 'var(--snt-radius-lg)',
                borderLeft: '4px solid var(--snt-success-60)',
                display: 'flex',
                alignItems: 'center',
                gap: 'var(--snt-space-sm)'
              }}>
                <span style={{ fontSize: '1.25rem' }}>🌓</span>
                <span>Thèmes clair et sombre</span>
              </li>
              <li style={{ 
                marginBottom: 'var(--snt-space-md)',
                padding: 'var(--snt-space-md)',
                background: 'var(--snt-bg-subtle)',
                borderRadius: 'var(--snt-radius-lg)',
                borderLeft: '4px solid var(--snt-success-60)',
                display: 'flex',
                alignItems: 'center',
                gap: 'var(--snt-space-sm)'
              }}>
                <span style={{ fontSize: '1.25rem' }}>📱</span>
                <span>Design responsive</span>
              </li>
              <li style={{ 
                marginBottom: 'var(--snt-space-md)',
                padding: 'var(--snt-space-md)',
                background: 'var(--snt-bg-subtle)',
                borderRadius: 'var(--snt-radius-lg)',
                borderLeft: '4px solid var(--snt-success-60)',
                display: 'flex',
                alignItems: 'center',
                gap: 'var(--snt-space-sm)'
              }}>
                <span style={{ fontSize: '1.25rem' }}>⌨️</span>
                <span>Navigation au clavier</span>
              </li>
              <li style={{ 
                marginBottom: '0',
                padding: 'var(--snt-space-md)',
                background: 'var(--snt-bg-subtle)',
                borderRadius: 'var(--snt-radius-lg)',
                borderLeft: '4px solid var(--snt-success-60)',
                display: 'flex',
                alignItems: 'center',
                gap: 'var(--snt-space-sm)'
              }}>
                <span style={{ fontSize: '1.25rem' }}>🎯</span>
                <span>Suivi de progression</span>
              </li>
            </ul>
          </div>
        </Column>
      </Grid>

      {/* Technologies Section */}
      <div 
        className="snt-theme-card-modern snt-animate-fade-in" 
        style={{ 
          position: 'relative',
          background: 'linear-gradient(135deg, var(--snt-bg-card) 0%, var(--snt-bg-surface) 100%)',
          border: '2px solid var(--snt-primary-20)',
          borderRadius: 'var(--snt-radius-2xl)',
          padding: 'var(--snt-space-3xl)',
          boxShadow: 'var(--snt-shadow-lg)',
          overflow: 'hidden',
          marginBottom: 'var(--snt-space-3xl)'
        }}
      >
        <div style={{ textAlign: 'center', marginBottom: 'var(--snt-space-2xl)' }}>
          <div 
            style={{
              fontSize: '3rem',
              marginBottom: 'var(--snt-space-lg)',
              background: 'linear-gradient(135deg, var(--snt-primary-60), var(--snt-accent-60))',
              width: '100px',
              height: '100px',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto var(--snt-space-lg)',
              boxShadow: 'var(--snt-shadow-lg)'
            }}
          >
            🚀
          </div>
          <Heading 
            className="cds--type-heading-02" 
            style={{ 
              marginBottom: 'var(--snt-space-lg)',
              color: 'var(--snt-text-primary)'
            }}
          >
            Technologies & Architecture
          </Heading>
          <p 
            className="cds--type-body-long-01" 
            style={{ 
              color: 'var(--snt-text-secondary)',
              maxWidth: '600px',
              margin: '0 auto',
              lineHeight: 1.6
            }}
          >
            Plateforme moderne construite avec les meilleures pratiques du développement web
          </p>
        </div>
        
        <Grid>
          <Column lg={4} md={8} sm={4}>
            <div 
              style={{ 
                background: 'var(--snt-primary-10)',
                borderRadius: 'var(--snt-radius-xl)',
                padding: 'var(--snt-space-xl)',
                height: '100%',
                border: '1px solid var(--snt-primary-20)',
                transition: 'all var(--snt-transition-normal)'
              }}
            >
              <div style={{ 
                fontSize: '2rem',
                marginBottom: 'var(--snt-space-md)',
                textAlign: 'center'
              }}>
                ⚛️
              </div>
              <Heading 
                className="cds--type-heading-03" 
                style={{ 
                  marginBottom: 'var(--snt-space-lg)',
                  color: 'var(--snt-primary-70)',
                  textAlign: 'center'
                }}
              >
                Frontend
              </Heading>
              <ul className="cds--type-body-long-01" style={{ listStyle: 'none', padding: 0 }}>
                <li style={{ 
                  marginBottom: 'var(--snt-space-sm)',
                  padding: 'var(--snt-space-sm)',
                  background: 'var(--snt-bg-card)',
                  borderRadius: 'var(--snt-radius-md)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 'var(--snt-space-sm)'
                }}>
                  <span style={{ color: 'var(--snt-primary-60)' }}>▸</span>
                  React Router v7
                </li>
                <li style={{ 
                  marginBottom: 'var(--snt-space-sm)',
                  padding: 'var(--snt-space-sm)',
                  background: 'var(--snt-bg-card)',
                  borderRadius: 'var(--snt-radius-md)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 'var(--snt-space-sm)'
                }}>
                  <span style={{ color: 'var(--snt-primary-60)' }}>▸</span>
                  TypeScript
                </li>
                <li style={{ 
                  marginBottom: 'var(--snt-space-sm)',
                  padding: 'var(--snt-space-sm)',
                  background: 'var(--snt-bg-card)',
                  borderRadius: 'var(--snt-radius-md)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 'var(--snt-space-sm)'
                }}>
                  <span style={{ color: 'var(--snt-primary-60)' }}>▸</span>
                  Carbon Design System
                </li>
                <li style={{ 
                  padding: 'var(--snt-space-sm)',
                  background: 'var(--snt-bg-card)',
                  borderRadius: 'var(--snt-radius-md)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 'var(--snt-space-sm)'
                }}>
                  <span style={{ color: 'var(--snt-primary-60)' }}>▸</span>
                  SCSS + CSS Variables
                </li>
              </ul>
            </div>
          </Column>
          
          <Column lg={4} md={8} sm={4}>
            <div 
              style={{ 
                background: 'var(--snt-accent-10)',
                borderRadius: 'var(--snt-radius-xl)',
                padding: 'var(--snt-space-xl)',
                height: '100%',
                border: '1px solid var(--snt-accent-20)',
                transition: 'all var(--snt-transition-normal)'
              }}
            >
              <div style={{ 
                fontSize: '2rem',
                marginBottom: 'var(--snt-space-md)',
                textAlign: 'center'
              }}>
                🔧
              </div>
              <Heading 
                className="cds--type-heading-03" 
                style={{ 
                  marginBottom: 'var(--snt-space-lg)',
                  color: 'var(--snt-accent-70)',
                  textAlign: 'center'
                }}
              >
                Build & Deploy
              </Heading>
              <ul className="cds--type-body-long-01" style={{ listStyle: 'none', padding: 0 }}>
                <li style={{ 
                  marginBottom: 'var(--snt-space-sm)',
                  padding: 'var(--snt-space-sm)',
                  background: 'var(--snt-bg-card)',
                  borderRadius: 'var(--snt-radius-md)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 'var(--snt-space-sm)'
                }}>
                  <span style={{ color: 'var(--snt-accent-60)' }}>▸</span>
                  Vite + esbuild
                </li>
                <li style={{ 
                  marginBottom: 'var(--snt-space-sm)',
                  padding: 'var(--snt-space-sm)',
                  background: 'var(--snt-bg-card)',
                  borderRadius: 'var(--snt-radius-md)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 'var(--snt-space-sm)'
                }}>
                  <span style={{ color: 'var(--snt-accent-60)' }}>▸</span>
                  GitHub Pages
                </li>
                <li style={{ 
                  marginBottom: 'var(--snt-space-sm)',
                  padding: 'var(--snt-space-sm)',
                  background: 'var(--snt-bg-card)',
                  borderRadius: 'var(--snt-radius-md)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 'var(--snt-space-sm)'
                }}>
                  <span style={{ color: 'var(--snt-accent-60)' }}>▸</span>
                  GitHub Actions CI/CD
                </li>
                <li style={{ 
                  padding: 'var(--snt-space-sm)',
                  background: 'var(--snt-bg-card)',
                  borderRadius: 'var(--snt-radius-md)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 'var(--snt-space-sm)'
                }}>
                  <span style={{ color: 'var(--snt-accent-60)' }}>▸</span>
                  Docker (optionnel)
                </li>
              </ul>
            </div>
          </Column>
          
          <Column lg={4} md={8} sm={4}>
            <div 
              style={{ 
                background: 'var(--snt-success-10)',
                borderRadius: 'var(--snt-radius-xl)',
                padding: 'var(--snt-space-xl)',
                height: '100%',
                border: '1px solid var(--snt-success-20)',
                transition: 'all var(--snt-transition-normal)'
              }}
            >
              <div style={{ 
                fontSize: '2rem',
                marginBottom: 'var(--snt-space-md)',
                textAlign: 'center'
              }}>
                📝
              </div>
              <Heading 
                className="cds--type-heading-03" 
                style={{ 
                  marginBottom: 'var(--snt-space-lg)',
                  color: 'var(--snt-success-70)',
                  textAlign: 'center'
                }}
              >
                Contenu & UX
              </Heading>
              <ul className="cds--type-body-long-01" style={{ listStyle: 'none', padding: 0 }}>
                <li style={{ 
                  marginBottom: 'var(--snt-space-sm)',
                  padding: 'var(--snt-space-sm)',
                  background: 'var(--snt-bg-card)',
                  borderRadius: 'var(--snt-radius-md)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 'var(--snt-space-sm)'
                }}>
                  <span style={{ color: 'var(--snt-success-60)' }}>▸</span>
                  Markdown dynamique
                </li>
                <li style={{ 
                  marginBottom: 'var(--snt-space-sm)',
                  padding: 'var(--snt-space-sm)',
                  background: 'var(--snt-bg-card)',
                  borderRadius: 'var(--snt-radius-md)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 'var(--snt-space-sm)'
                }}>
                  <span style={{ color: 'var(--snt-success-60)' }}>▸</span>
                  Images Unsplash
                </li>
                <li style={{ 
                  marginBottom: 'var(--snt-space-sm)',
                  padding: 'var(--snt-space-sm)',
                  background: 'var(--snt-bg-card)',
                  borderRadius: 'var(--snt-radius-md)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 'var(--snt-space-sm)'
                }}>
                  <span style={{ color: 'var(--snt-success-60)' }}>▸</span>
                  Thèmes adaptatifs
                </li>
                <li style={{ 
                  padding: 'var(--snt-space-sm)',
                  background: 'var(--snt-bg-card)',
                  borderRadius: 'var(--snt-radius-md)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 'var(--snt-space-sm)'
                }}>
                  <span style={{ color: 'var(--snt-success-60)' }}>▸</span>
                  Responsive design
                </li>
              </ul>
            </div>
          </Column>
        </Grid>
      </div>

      {/* Methodology Section */}
      <Grid style={{ marginBottom: 'var(--snt-space-3xl)' }}>
        <Column lg={8} md={8} sm={4}>
          <div 
            className="snt-theme-card-modern snt-animate-fade-in" 
            style={{ 
              height: '100%',
              position: 'relative',
              background: 'linear-gradient(135deg, var(--snt-bg-card) 0%, var(--snt-bg-surface) 100%)',
              border: '2px solid var(--snt-accent-20)',
              borderRadius: 'var(--snt-radius-2xl)',
              padding: 'var(--snt-space-2xl)',
              boxShadow: 'var(--snt-shadow-lg)',
              overflow: 'hidden'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', marginBottom: 'var(--snt-space-xl)' }}>
              <div 
                style={{
                  fontSize: '2.5rem',
                  marginRight: 'var(--snt-space-lg)',
                  background: 'linear-gradient(135deg, var(--snt-accent-60), var(--snt-primary-60))',
                  width: '60px',
                  height: '60px',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  boxShadow: 'var(--snt-shadow-md)'
                }}
              >
                📖
              </div>
              <div>
                <Heading 
                  className="cds--type-heading-03" 
                  style={{ 
                    marginBottom: 'var(--snt-space-xs)',
                    color: 'var(--snt-text-primary)'
                  }}
                >
                  Méthodologie pédagogique
                </Heading>
                <p 
                  className="cds--type-body-compact-01" 
                  style={{ color: 'var(--snt-text-secondary)' }}
                >
                  Approche interactive et progressive
                </p>
              </div>
            </div>
            
            <div style={{ 
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
              gap: 'var(--snt-space-lg)'
            }}>
              <div style={{ 
                padding: 'var(--snt-space-lg)',
                background: 'var(--snt-primary-10)',
                borderRadius: 'var(--snt-radius-lg)',
                border: '1px solid var(--snt-primary-20)'
              }}>
                <div style={{ 
                  display: 'flex',
                  alignItems: 'center',
                  marginBottom: 'var(--snt-space-md)'
                }}>
                  <span style={{ fontSize: '1.5rem', marginRight: 'var(--snt-space-sm)' }}>📚</span>
                  <strong className="cds--type-heading-04">Contenu structuré</strong>
                </div>
                <p className="cds--type-body-compact-01" style={{ margin: 0, color: 'var(--snt-text-secondary)' }}>
                  Sections claires avec objectifs définis et progression logique
                </p>
              </div>
              
              <div style={{ 
                padding: 'var(--snt-space-lg)',
                background: 'var(--snt-accent-10)',
                borderRadius: 'var(--snt-radius-lg)',
                border: '1px solid var(--snt-accent-20)'
              }}>
                <div style={{ 
                  display: 'flex',
                  alignItems: 'center',
                  marginBottom: 'var(--snt-space-md)'
                }}>
                  <span style={{ fontSize: '1.5rem', marginRight: 'var(--snt-space-sm)' }}>🎮</span>
                  <strong className="cds--type-heading-04">Quiz interactifs</strong>
                </div>
                <p className="cds--type-body-compact-01" style={{ margin: 0, color: 'var(--snt-text-secondary)' }}>
                  Évaluation des connaissances avec feedback immédiat et explications
                </p>
              </div>
              
              <div style={{ 
                padding: 'var(--snt-space-lg)',
                background: 'var(--snt-success-10)',
                borderRadius: 'var(--snt-radius-lg)',
                border: '1px solid var(--snt-success-20)'
              }}>
                <div style={{ 
                  display: 'flex',
                  alignItems: 'center',
                  marginBottom: 'var(--snt-space-md)'
                }}>
                  <span style={{ fontSize: '1.5rem', marginRight: 'var(--snt-space-sm)' }}>🎨</span>
                  <strong className="cds--type-heading-04">Ressources visuelles</strong>
                </div>
                <p className="cds--type-body-compact-01" style={{ margin: 0, color: 'var(--snt-text-secondary)' }}>
                  Images, schémas et illustrations pour faciliter la compréhension
                </p>
              </div>
              
              <div style={{ 
                padding: 'var(--snt-space-lg)',
                background: 'var(--snt-warning-10)',
                borderRadius: 'var(--snt-radius-lg)',
                border: '1px solid var(--snt-warning-20)'
              }}>
                <div style={{ 
                  display: 'flex',
                  alignItems: 'center',
                  marginBottom: 'var(--snt-space-md)'
                }}>
                  <span style={{ fontSize: '1.5rem', marginRight: 'var(--snt-space-sm)' }}>📊</span>
                  <strong className="cds--type-heading-04">Suivi de progression</strong>
                </div>
                <p className="cds--type-body-compact-01" style={{ margin: 0, color: 'var(--snt-text-secondary)' }}>
                  Tracking de l'avancement et des compétences acquises
                </p>
              </div>
            </div>
          </div>
        </Column>

        <Column lg={4} md={8} sm={4}>
          <div 
            className="snt-theme-card-modern snt-animate-fade-in" 
            style={{ 
              height: '100%',
              position: 'relative',
              background: 'linear-gradient(135deg, var(--snt-bg-card) 0%, var(--snt-bg-surface) 100%)',
              border: '2px solid var(--snt-success-20)',
              borderRadius: 'var(--snt-radius-2xl)',
              padding: 'var(--snt-space-2xl)',
              boxShadow: 'var(--snt-shadow-lg)',
              overflow: 'hidden'
            }}
          >
            <div style={{ textAlign: 'center', marginBottom: 'var(--snt-space-xl)' }}>
              <div 
                style={{
                  fontSize: '2.5rem',
                  marginBottom: 'var(--snt-space-lg)',
                  background: 'linear-gradient(135deg, var(--snt-success-60), var(--snt-primary-60))',
                  width: '80px',
                  height: '80px',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  margin: '0 auto',
                  boxShadow: 'var(--snt-shadow-md)'
                }}
              >
                ♿
              </div>
              <Heading 
                className="cds--type-heading-03" 
                style={{ 
                  marginBottom: 'var(--snt-space-md)',
                  color: 'var(--snt-text-primary)'
                }}
              >
                Accessibilité
              </Heading>
              <p 
                className="cds--type-body-compact-01" 
                style={{ 
                  color: 'var(--snt-text-secondary)',
                  marginBottom: 'var(--snt-space-lg)'
                }}
              >
                Conçu pour être accessible à tous
              </p>
            </div>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--snt-space-md)' }}>
              <div style={{ 
                padding: 'var(--snt-space-md)',
                background: 'var(--snt-bg-subtle)',
                borderRadius: 'var(--snt-radius-lg)',
                display: 'flex',
                alignItems: 'center',
                gap: 'var(--snt-space-sm)',
                border: '1px solid var(--snt-border-subtle)'
              }}>
                <span style={{ fontSize: '1.25rem' }}>🌓</span>
                <span className="cds--type-body-compact-01">Thèmes clair/sombre</span>
              </div>
              <div style={{ 
                padding: 'var(--snt-space-md)',
                background: 'var(--snt-bg-subtle)',
                borderRadius: 'var(--snt-radius-lg)',
                display: 'flex',
                alignItems: 'center',
                gap: 'var(--snt-space-sm)',
                border: '1px solid var(--snt-border-subtle)'
              }}>
                <span style={{ fontSize: '1.25rem' }}>📱</span>
                <span className="cds--type-body-compact-01">Design responsive</span>
              </div>
              <div style={{ 
                padding: 'var(--snt-space-md)',
                background: 'var(--snt-bg-subtle)',
                borderRadius: 'var(--snt-radius-lg)',
                display: 'flex',
                alignItems: 'center',
                gap: 'var(--snt-space-sm)',
                border: '1px solid var(--snt-border-subtle)'
              }}>
                <span style={{ fontSize: '1.25rem' }}>⌨️</span>
                <span className="cds--type-body-compact-01">Navigation clavier</span>
              </div>
              <div style={{ 
                padding: 'var(--snt-space-md)',
                background: 'var(--snt-bg-subtle)',
                borderRadius: 'var(--snt-radius-lg)',
                display: 'flex',
                alignItems: 'center',
                gap: 'var(--snt-space-sm)',
                border: '1px solid var(--snt-border-subtle)'
              }}>
                <span style={{ fontSize: '1.25rem' }}>🔤</span>
                <span className="cds--type-body-compact-01">Polices lisibles</span>
              </div>
              <div style={{ 
                padding: 'var(--snt-space-md)',
                background: 'var(--snt-bg-subtle)',
                borderRadius: 'var(--snt-radius-lg)',
                display: 'flex',
                alignItems: 'center',
                gap: 'var(--snt-space-sm)',
                border: '1px solid var(--snt-border-subtle)'
              }}>
                <span style={{ fontSize: '1.25rem' }}>🎨</span>
                <span className="cds--type-body-compact-01">Contraste optimisé</span>
              </div>
            </div>
          </div>
        </Column>
      </Grid>

      {/* Call to Action Section */}
      <div 
        className="snt-theme-card-modern snt-animate-fade-in" 
        style={{ 
          position: 'relative',
          background: 'linear-gradient(135deg, var(--snt-primary-50) 0%, var(--snt-accent-50) 100%)',
          border: '2px solid var(--snt-primary-30)',
          borderRadius: 'var(--snt-radius-2xl)',
          padding: 'var(--snt-space-3xl)',
          boxShadow: 'var(--snt-shadow-2xl)',
          overflow: 'hidden',
          textAlign: 'center'
        }}
      >
        {/* Background decorations */}
        <div 
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: 'radial-gradient(circle at 30% 70%, var(--snt-accent-20) 0%, transparent 50%), radial-gradient(circle at 70% 30%, var(--snt-primary-20) 0%, transparent 50%)',
            opacity: 0.4
          }}
        />
        
        <Grid style={{ position: 'relative', zIndex: 2 }}>
          <Column lg={12} md={8} sm={4}>
            <div 
              style={{
                fontSize: '3.5rem',
                marginBottom: 'var(--snt-space-lg)',
                filter: 'drop-shadow(0 4px 8px rgba(0, 0, 0, 0.1))'
              }}
            >
              🚀
            </div>
            <Heading 
              className="cds--type-heading-02" 
              style={{ 
                marginBottom: 'var(--snt-space-lg)',
                color: 'var(--snt-text-primary)',
                fontWeight: 700
              }}
            >
              Contribuer au projet
            </Heading>
            <p 
              className="cds--type-body-long-01" 
              style={{ 
                marginBottom: 'var(--snt-space-2xl)',
                color: 'var(--snt-text-secondary)',
                maxWidth: '800px',
                margin: '0 auto var(--snt-space-2xl)',
                lineHeight: 1.6,
                fontSize: '1.125rem'
              }}
            >
              Ce projet est open source et les contributions sont les bienvenues ! 
              Vous pouvez proposer des améliorations, signaler des bugs ou ajouter du contenu 
              pour enrichir l'expérience d'apprentissage.
            </p>
            
            {/* Features grid */}
            <div style={{ 
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
              gap: 'var(--snt-space-xl)',
              marginBottom: 'var(--snt-space-2xl)',
              maxWidth: '900px',
              margin: '0 auto var(--snt-space-2xl)'
            }}>
              <div style={{ 
                background: 'rgba(255, 255, 255, 0.1)',
                backdropFilter: 'blur(10px)',
                borderRadius: 'var(--snt-radius-xl)',
                padding: 'var(--snt-space-xl)',
                border: '1px solid rgba(255, 255, 255, 0.2)'
              }}>
                <div style={{ fontSize: '2rem', marginBottom: 'var(--snt-space-md)' }}>📝</div>
                <h4 className="cds--type-heading-04" style={{ 
                  marginBottom: 'var(--snt-space-sm)',
                  color: 'var(--snt-text-primary)'
                }}>
                  Améliorer le contenu
                </h4>
                <p className="cds--type-body-compact-01" style={{ 
                  margin: 0,
                  color: 'var(--snt-text-secondary)'
                }}>
                  Proposer des corrections, ajouts ou mises à jour du contenu pédagogique
                </p>
              </div>
              
              <div style={{ 
                background: 'rgba(255, 255, 255, 0.1)',
                backdropFilter: 'blur(10px)',
                borderRadius: 'var(--snt-radius-xl)',
                padding: 'var(--snt-space-xl)',
                border: '1px solid rgba(255, 255, 255, 0.2)'
              }}>
                <div style={{ fontSize: '2rem', marginBottom: 'var(--snt-space-md)' }}>🐛</div>
                <h4 className="cds--type-heading-04" style={{ 
                  marginBottom: 'var(--snt-space-sm)',
                  color: 'var(--snt-text-primary)'
                }}>
                  Signaler des bugs
                </h4>
                <p className="cds--type-body-compact-01" style={{ 
                  margin: 0,
                  color: 'var(--snt-text-secondary)'
                }}>
                  Identifier et reporter les problèmes techniques ou d'affichage
                </p>
              </div>
              
              <div style={{ 
                background: 'rgba(255, 255, 255, 0.1)',
                backdropFilter: 'blur(10px)',
                borderRadius: 'var(--snt-radius-xl)',
                padding: 'var(--snt-space-xl)',
                border: '1px solid rgba(255, 255, 255, 0.2)'
              }}>
                <div style={{ fontSize: '2rem', marginBottom: 'var(--snt-space-md)' }}>⚡</div>
                <h4 className="cds--type-heading-04" style={{ 
                  marginBottom: 'var(--snt-space-sm)',
                  color: 'var(--snt-text-primary)'
                }}>
                  Nouvelles fonctionnalités
                </h4>
                <p className="cds--type-body-compact-01" style={{ 
                  margin: 0,
                  color: 'var(--snt-text-secondary)'
                }}>
                  Suggérer des améliorations ou développer de nouvelles features
                </p>
              </div>
            </div>
            
            {/* Tags */}
            <div style={{ 
              display: 'flex', 
              justifyContent: 'center', 
              gap: 'var(--snt-space-lg)',
              flexWrap: 'wrap'
            }}>
              <Tag 
                type="outline"
                style={{
                  background: 'rgba(255, 255, 255, 0.15)',
                  color: 'var(--snt-text-primary)',
                  border: '1px solid rgba(255, 255, 255, 0.3)',
                  fontSize: '0.875rem',
                  padding: 'var(--snt-space-sm) var(--snt-space-lg)',
                  backdropFilter: 'blur(10px)'
                }}
              >
                📄 MIT License
              </Tag>
              <Tag 
                type="outline"
                style={{
                  background: 'rgba(255, 255, 255, 0.15)',
                  color: 'var(--snt-text-primary)',
                  border: '1px solid rgba(255, 255, 255, 0.3)',
                  fontSize: '0.875rem',
                  padding: 'var(--snt-space-sm) var(--snt-space-lg)',
                  backdropFilter: 'blur(10px)'
                }}
              >
                🌍 Open Source
              </Tag>
              <Tag 
                type="outline"
                style={{
                  background: 'rgba(255, 255, 255, 0.15)',
                  color: 'var(--snt-text-primary)',
                  border: '1px solid rgba(255, 255, 255, 0.3)',
                  fontSize: '0.875rem',
                  padding: 'var(--snt-space-sm) var(--snt-space-lg)',
                  backdropFilter: 'blur(10px)'
                }}
              >
                🤝 Contributions bienvenues
              </Tag>
            </div>
          </Column>
        </Grid>
      </div>
    </>
  );
}