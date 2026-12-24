import React, {useMemo} from "react";
import { ClockIcon } from "../icons/ClockIcon";
import { LocationIcon } from "../icons/LocationIcon";

const iconos = [
    ClockIcon, LocationIcon
]

export const FloatingIcons = ({count = 25}: {count?: number}) => {
    
    const items = useMemo(() => {
        return Array.from({length: count}).map((_, i) => ({
            id: i,
            Icon: iconos[i % iconos.length],
            top: `${Math.random() * 95}%`,
            left: `${Math.random() * 95}%`,
            size: Math.floor(Math.random() * 28) + 24, 
            duration: `${Math.floor(Math.random() * 12) + 10}s`,
            delay: `-${Math.floor(Math.random() * 15)}s`
        }));
    }, [count]);

    return (
        <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none select-none">
            {items.map((item) => {
                const ComponenteIcono = item.Icon;

                return(
                    <div 
                        key= {item.id}
                        style={{
                            top: item.top,
                            left: item.left,
                            width: `{item.size}px`,
                            height: `${item.size}px`,
                            animationDuration: item.duration,
                            animationDelay: item.delay,
                        }}

                        className="absolute text-text-s/20 animate-float pointer-events-auto transition-all duration-300 ease-out"
                    >
                        <ComponenteIcono className="w-full h-full"></ComponenteIcono>
                        
                    </div>
                );

            })}
        </div>

    );
};