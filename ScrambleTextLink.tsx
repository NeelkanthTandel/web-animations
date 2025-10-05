import { useState, useRef, useEffect } from 'react';

type ScrambleTextLinkProps = {
    linkText: string;
    animateOnHover?: boolean;
    animateOnLoad?: {
        enabled: boolean;
        delay: number;
    };
    intervalsBetween?: number; // interval between each character change in ms
    duration?: number; // total duration of the animation in ms
};

const ScrambleTextLink = ({
    linkText,
    animateOnHover,
    duration,
    intervalsBetween,
    animateOnLoad = { enabled: true, delay: 0 },
}: ScrambleTextLinkProps) => {
    const [text, setText] = useState(linkText);
    const intervalRef = useRef<NodeJS.Timeout | null>(null);
    if (!intervalsBetween) intervalsBetween = 30;
    if (!duration) duration = 5 * intervalsBetween;

    const scrambledText = (text: string) =>
        text
            .split('')
            .map((char) =>
                char === ' '
                    ? ' '
                    : String.fromCharCode(Math.floor(Math.random() * (126 - 91)) + 91),
            )
            .join('');

    const handleScramble = () => {
        let i = 0;
        intervalRef.current = setInterval(() => {
            setText(scrambledText(linkText));
            if (i++ >= duration / intervalsBetween) {
                restoreText();
            }
        }, intervalsBetween);
    };

    const restoreText = () => {
        if (intervalRef.current) {
            clearInterval(intervalRef.current);
            intervalRef.current = null;
            setText(linkText);
        }
    };

    useEffect(() => {
        if (animateOnLoad.enabled) {
            const timeout = setTimeout(handleScramble, animateOnLoad.delay);
            return () => {
                clearTimeout(timeout);
                if (intervalRef.current) clearInterval(intervalRef.current);
            };
        }
        return () => {
            if (intervalRef.current) clearInterval(intervalRef.current);
        };
    }, []);

    if (animateOnHover) {
        return (
            <span
                className="cursor-pointer"
                onPointerEnter={handleScramble}
                onMouseLeave={restoreText}
            >
                {text}
            </span>
        );
    }

    return <span className="cursor-pointer">{text}</span>;
};

export default ScrambleTextLink;
