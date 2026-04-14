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
  Theme
} from '@carbon/react';
import { themes } from '../utils/themes';

interface LayoutProps {
  children: React.ReactNode;
}

export function Layout({ children }: LayoutProps) {
  const [isSideNavExpanded, setIsSideNavExpanded] = React.useState(false);

  return (
    <Theme theme="g10">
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
          <HeaderMenuItem href="/a-propos">À propos</HeaderMenuItem>
        </HeaderNavigation>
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
        </SideNavItems>
      </SideNav>

      <Content>
        {children}
      </Content>
    </Theme>
  );
}