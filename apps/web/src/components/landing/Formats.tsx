import SectionBar from '@/components/landing/SectionBar.js';

const FORMATS = [
    'Base64',
    'Base32',
    'Base58',
    'Base85',
    'Hex',
    'Binary',
    'Octal',
    'URL',
    'ASCII codes',
    'Morse',
    'ROT13',
    'Caesar',
    'JWT',
    'Unicode escapes',
    'HTML entities',
    'Punycode',
    'Quoted-printable',
    'JSON escapes',
];

export default function Formats() {
    return (
        <section className="rb-section fm-section">
            <SectionBar path="~/formats" fact="19 decoders" />
            <h2 className="rb-h2 fm-title">
                Nineteen formats. <span className="rb-accent">Plus any you add.</span>
            </h2>

            <ul className="fm-list" aria-label="Supported formats">
                {FORMATS.map((name) => (
                    <li className="fm-tag" key={name}>
                        {name}
                    </li>
                ))}
                <li className="fm-tag fm-tag--hash">Hash identification</li>
            </ul>

            <p className="rb-body fm-note">
                Base64 includes the URL-safe variant. Hashes such as MD5, SHA-1 and SHA-256 are
                identified by their length, never decoded, because hashes are one-way.
            </p>
        </section>
    );
}
