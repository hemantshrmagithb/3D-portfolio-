import { useScene } from '../../context/SceneContext';
import { PROFILE, ROOM_NAMES, AWARDS, EDUCATION, LINKS, CONTACT_BARRELS, SKILLS, PROJECTS } from '../../config/portfolio';
import { CONTENT_DATA } from '../canvas/rooms/Studio/contentData';
import '../../styles/ScreenReaderOverlay.scss';

function ScreenReaderOverlay() {
    const { hasEntered, currentRoom, teleportTo, requestExit } = useScene();
    const room = ROOM_NAMES[currentRoom];
    return (
        <aside className="sr-overlay" aria-label="Accessible portfolio">
            <a href="#sr-main-nav" className="sr-only sr-focusable">Skip to accessible navigation</a>
            <nav id="sr-main-nav" className="sr-only" aria-label="Portfolio rooms">
                <h1>{PROFILE.fullName} — {PROFILE.role}</h1>
                <p>{PROFILE.summary}</p>
                {hasEntered ? (
                    <ul>
                        {currentRoom && <li><button type="button" onClick={requestExit}>Go back to corridor</button></li>}
                        {Object.entries(ROOM_NAMES).filter(([id]) => id !== currentRoom).map(([id, entry]) => (
                            <li key={id}><button type="button" onClick={() => teleportTo(id)}>{entry.menu} — {entry.subtitle}</button></li>
                        ))}
                    </ul>
                ) : <p>Explore Hemant Sharma’s portfolio using the entrance doors or the text links on this page.</p>}
                {room && <h2>{room.menu}</h2>}
                {currentRoom === 'about' && <>
                    <h3>{EDUCATION.title}</h3>
                    <p>{EDUCATION.school} · {EDUCATION.date} · {EDUCATION.grade}</p>
                    <p>{EDUCATION.coursework}</p>
                    {Object.values(AWARDS).map(group => (
                        <section key={group.id}>
                            <h3>{group.title}</h3>
                            <ul>{group.items.map(item => <li key={item.label}>{item.label} — {item.detail} ({item.date})</li>)}</ul>
                        </section>
                    ))}
                    <h3>Skills</h3>
                    {Object.entries(SKILLS).map(([area, list]) => <p key={area}><strong>{area}</strong> — {list}</p>)}
                </>}
                {(currentRoom === 'studio' || currentRoom === 'gallery') && <>
                    <p>{currentRoom === 'studio' ? 'The screens show projects, an internship, certifications, honors and community roles.' : 'Flip a card for details or open its GitHub repository.'}</p>
                    {(currentRoom === 'studio' ? CONTENT_DATA : PROJECTS).map(item => (
                        <section key={item.id}>
                            <h3>{item.name || item.title}</h3>
                            <p>{item.date} · {item.description}</p>
                            {item.url && <a href={item.url}>{item.id === 'internship' ? 'Cracktier Technologies' : item.title + ' on GitHub'}</a>}
                        </section>
                    ))}
                </>}
                {currentRoom === 'contact' && <>
                    <p>{PROFILE.location}</p>
                    <a href={'mailto:' + LINKS.email}>{LINKS.email}</a>
                    <ul>{CONTACT_BARRELS.map(b => <li key={b.label}><a href={b.url}>{b.label}</a></li>)}</ul>
                </>}
            </nav>
            <div aria-live="polite" className="sr-only">{room && 'Entered ' + room.menu}</div>
        </aside>
    );
}

export default ScreenReaderOverlay;
