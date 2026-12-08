export interface NavItem {
    label: string;
    to: string;
}

// Projecten staat tijdelijk uit: de code blijft, maar route, menu-item en links verdwijnen.
// Weer aanzetten: op true, en /projecten terug in public/sitemap.xml en deploy/studioln-site.caddy (@route).
export const projectsEnabled = false;

export const paths = {
    home: '/',
    approach: '/werkwijze',
    pricing: '/prijzen',
    projects: '/projecten',
    about: '/over-mij',
    contact: '/contact',
    privacy: '/privacy',
};

export const mainNavigation: NavItem[] = [
    { label: 'Home', to: paths.home },
    { label: 'Werkwijze', to: paths.approach },
    { label: 'Prijzen', to: paths.pricing },
    ...(projectsEnabled ? [{ label: 'Projecten', to: paths.projects }] : []),
    { label: 'Over mij', to: paths.about },
    { label: 'Contact', to: paths.contact },
];
