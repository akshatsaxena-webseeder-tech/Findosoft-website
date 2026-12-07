import { useEffect } from "react";
import { useLocation } from "react-router";

function ScrollToTop() {
  const { pathname, hash, key } = useLocation();

  useEffect(() => {
    if (hash) {
      const targetId = decodeURIComponent(hash.slice(1));

      const frameId = requestAnimationFrame(() => {
        const target = document.getElementById(targetId);

        target?.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      });

      return () => {
        cancelAnimationFrame(frameId);
      };
    }

    window.scrollTo(0, 0);

  }, [pathname, hash, key]);

  return null;
}

export default ScrollToTop;