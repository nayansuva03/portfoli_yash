import { useEffect } from "react";
import { useLocation } from "react-router-dom";

export default function ScrollToSection() {
    const { pathname } = useLocation();

    useEffect(() => {
        const id = pathname.replace("/", ""); // "/work" -> "work"

        if (!id) {
            window.scrollTo({ top: 0, behavior: "smooth" });
            return;
        }

        const el = document.getElementById(id);
        if (el) {
            el.scrollIntoView({ behavior: "smooth", block: "start" });
        } else {
            window.scrollTo({ top: 0, behavior: "smooth" });
        }
    }, [pathname]);

    return null;
}