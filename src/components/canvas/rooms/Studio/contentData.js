import { AWARDS, EXPERIENCE, PROJECTS } from '../../../../config/portfolio';

export const PLATFORM_CONFIG = {
    project: { color: '#166986', accentColor: '#135269', icon: '✎', label: 'Project', shape: 'tv' },
    internship: { color: '#6647A4', accentColor: '#483378', icon: '✦', label: 'Internship', shape: 'tv' },
    cert: { color: '#20755D', accentColor: '#165542', icon: '✓', label: 'Certification', shape: 'monitor' },
    honor: { color: '#B3630D', accentColor: '#804209', icon: '☆', label: 'Honor', shape: 'phone' },
    community: { color: '#934460', accentColor: '#823450', icon: '✎', label: 'Community', shape: 'phone' },
};

function screen(id, platform, item, texture) {
    return {
        id, platform, title: item.name || item.title || item.label,
        description: item.description || item.detail,
        date: item.date, url: item.url || '',
        frontTexture: `/textures/studio/${texture}.webp`,
        paintedFrontTexture: `/textures/studio/${texture}_painted.webp`,
    };
}

export const CONTENT_DATA = [
    ...PROJECTS.map(project => screen(project.id, 'project', project, 'tvfront_' + project.id)),
    screen('internship', 'internship', { ...EXPERIENCE, title: EXPERIENCE.title + ' · ' + EXPERIENCE.company }, 'tvfront_internship'),
    ...AWARDS.certs.items.map((item, i) => screen('cert-' + i, 'cert', item, 'monitorfront_cert' + i)),
    ...AWARDS.honors.items.map((item, i) => screen('honor-' + i, 'honor', item, 'phonefront_prof' + i)),
    ...AWARDS.community.items.map((item, i) => screen('club-' + i, 'community', item, 'phonefront_prof' + (i + AWARDS.honors.items.length))),
];

export const getContentByPlatform = platform => platform === 'all' ? CONTENT_DATA : CONTENT_DATA.filter(item => item.platform === platform);

