import React from 'react';
import {
  Header,
  HeaderName,
  HeaderNavigation,
  HeaderMenuItem,
  HeaderMenuButton,
  HeaderSideNavItems,
  SideNav,
  SideNavItems,
  SideNavMenuItem,
  SideNavMenu,
  Content,
  HeaderGlobalBar,
  HeaderGlobalAction,
  Theme
} from '@carbon/react';
import { Light, Asleep, Trophy, User } from '@carbon/icons-react';
import { themes } from '../utils/themes';
import { useTheme } from '../contexts/ThemeContext';
import { useGamification } from '../contexts/GamificationContext';
import { AchievementNotification } from '../components/gamification/AchievementNotification';

interface GlobalLayoutProps {
  children: React.ReactNode;
}

export function GlobalLayout({ children }: GlobalLayoutProps) {
  const [isSideNavExpanded, setIsSideNavExpanded] = React.useState(false);
  const { theme, toggleTheme } = useTheme();
  const { state } = useGamification();

  return (
    <Theme theme={theme === 'dark' ? 'g100' : 'g10'}>
      <Header aria-label="SNT - Sciences Numériques et Technologie">
        <HeaderMenuButton
          aria-label="Ouvrir le menu"
          onClick={() => setIsSideNavExpanded(!isSideNavExpanded)}
          isActive={isSideNavExpanded}
        />
        <HeaderName href="/" prefix="">
          SNT - Sciences Numériques et Technologie
        </HeaderName>
        
        <HeaderNavigation aria-label="Navigation principale">
          <HeaderMenuItem href="/">Accueil</HeaderMenuItem>
          <HeaderMenuItem href="/revision">📚 Révision</HeaderMenuItem>
          <HeaderMenuItem href="/badges">🏆 Badges</HeaderMenuItem>
          <HeaderMenuItem href="/a-propos">À propos</HeaderMenuItem>
        </HeaderNavigation>

        <HeaderGlobalBar>
          <HeaderGlobalAction
            aria-label={`Voir mon profil — Niveau ${state.userProgress.level} — ${state.userProgress.totalPoints} points`}
            onClick={() => { window.location.href = '/profil'; }}
            tooltipAlignment="end"
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '12px' }}>
              <User size={16} />
              <span>Niv.{state.userProgress.level}</span>
            </div>
          </HeaderGlobalAction>
          
          <HeaderGlobalAction
            aria-label={`Basculer vers le thème ${theme === 'light' ? 'sombre' : 'clair'}`}
            onClick={toggleTheme}
            tooltipAlignment="end"
          >
            {theme === 'light' ? <Asleep size={20} /> : <Light size={20} />}
          </HeaderGlobalAction>
        </HeaderGlobalBar>
      </Header>

      <SideNav
        aria-label="Navigation des thèmes"
        expanded={isSideNavExpanded}
        onOverlayClick={() => setIsSideNavExpanded(false)}
        isPersistent={false}
      >
        <SideNavItems>
          <SideNavMenu title="Thèmes SNT">
            {themes.map((theme) => (
              <SideNavMenuItem
                key={theme.id}
                href={theme.path}
              >
                {theme.title}
              </SideNavMenuItem>
            ))}
          </SideNavMenu>
          
          <SideNavMenu title="Ressources">
            <SideNavMenuItem href="/methodologie">
              Méthodologie
            </SideNavMenuItem>
            <SideNavMenuItem href="/glossaire">
              Glossaire
            </SideNavMenuItem>
            <SideNavMenuItem href="/ressources">
              Ressources externes
            </SideNavMenuItem>
          </SideNavMenu>
        </SideNavItems>
      </SideNav>

      <Content>
        <div className="snt-global-content snt-container">
          {children}
        </div>
      </Content>
      
      <AchievementNotification />
    </Theme>
  );
}