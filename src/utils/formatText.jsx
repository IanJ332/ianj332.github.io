import React from 'react';

export const formatText = (text) => {
    if (typeof text !== 'string') return text;
    return text.split(/(\*\*.*?\*\*|\[[^\]]+\]\(https?:\/\/[^)]+\))/g).map((part, i) => {
        if (part.startsWith('**') && part.endsWith('**')) {
            return <strong key={i} className="font-semibold text-[var(--text-main)]">{part.slice(2, -2)}</strong>;
        }

        const link = part.match(/^\[([^\]]+)\]\((https?:\/\/[^)]+)\)$/);
        return link ? (
            <a
                key={i}
                href={link[2]}
                target="_blank"
                rel="noopener noreferrer"
                className="link-underline cursor-pointer"
            >
                {link[1]}
            </a>
        ) : part;
    });
};
