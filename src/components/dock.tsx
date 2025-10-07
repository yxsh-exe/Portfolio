import { Home, User, Folder, Mail } from "lucide-react";
import { useNavigate, useLocation } from "react-router-dom";
import { ExpandableTabs } from "@/components/ui/expandable-tabs";
import { cn } from "@/lib/utils";
import { useState, useEffect } from "react";

interface DockProps {
    className?: string;
}

export function Dock({ className }: DockProps) {
    const navigate = useNavigate();
    const location = useLocation();
    const [activeIndex, setActiveIndex] = useState(0);

    const navigationTabs = [
        { title: "Home", icon: Home },
        { title: "About", icon: User },
        { title: "Projects", icon: Folder },
        { title: "Contact", icon: Mail },
    ];

    const handleTabClick = (index: number | null) => {
        if (index !== null) {
            setActiveIndex(index);
            // Navigation tabs - scroll to section
            const sections = ["home", "about", "projects", "contact"];
            const element = document.getElementById(sections[index]);
            if (element) {
                element.scrollIntoView({ behavior: "smooth" });
            }
        }
    };

    const getActiveIndex = () => {
        const sections = ["home", "about", "projects", "contact"];
        const scrollPosition = window.scrollY + window.innerHeight / 3;

        for (let i = sections.length - 1; i >= 0; i--) {
            const element = document.getElementById(sections[i]);
            if (element && element.offsetTop <= scrollPosition) {
                return i;
            }
        }
        return 0;
    };

    useEffect(() => {
        const handleScroll = () => {
            const newActiveIndex = getActiveIndex();
            if (newActiveIndex !== activeIndex) {
                setActiveIndex(newActiveIndex);
            }
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, [activeIndex]);

    return (
        <div className={cn(
            "fixed bottom-4 left-0 right-0 z-50 flex justify-center",
            className
        )}>
            <div className="max-w-xs sm:max-w-md flex items-center">
                <ExpandableTabs
                    tabs={navigationTabs}
                    activeColor="text-white"
                    inactiveColor="text-white"
                    className="shadow-xl border-2 border-white/50 backdrop-blur-xl bg-background/90 hover:bg-background/95 transition-all duration-300 flex-1"
                    onChange={handleTabClick}
                    defaultActive={activeIndex}
                />
            </div>
        </div>
    );
} 
