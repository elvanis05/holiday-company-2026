import { useEffect, useState } from 'react';

export default function PlaneFollower() {
    const [position, setPosition] = useState({ x: 0, y: 0 });

    useEffect(() => {
        const handleMouseMove = (e) => {
            setPosition({ x: e.clientX, y: e.clientY });
        };

        window.addEventListener('mousemove', handleMouseMove);
        return () => window.removeEventListener('mousemove', handleMouseMove);
    }, []);

    return (
        <div
            className="plane-follower"
            style={{
                left: `${position.x}px`,
                top: `${position.y}px`,
            }}
        >
            <i className="fa-solid fa-plane"></i>
        </div>
    );
}
