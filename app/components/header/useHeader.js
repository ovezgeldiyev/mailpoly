import { useEffect, useState, useCallback } from "react";

const useHeader = (stickyOffset = 60) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSticky, setIsSticky] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsSticky(window.scrollY >= stickyOffset);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [stickyOffset]);

  useEffect(() => {
    if (isMenuOpen) {
      document.body.classList.add("no-scroll");
    } else {
      document.body.classList.remove("no-scroll");
    }

    return () => document.body.classList.remove("no-scroll");
  }, [isMenuOpen]);

  const toggleMenu = useCallback(() => {
    setIsMenuOpen((prev) => !prev);
  }, []);

  const closeMenu = useCallback(() => {
    setIsMenuOpen(false);
  }, []);

  const handleOverlayClick = useCallback(
    (e) => {
      if (e.currentTarget === e.target) {
        closeMenu();
      }
    },
    [closeMenu]
  );

  const handleLinkClick = useCallback(() => {
    closeMenu();
    window.scrollTo(0, 0);
  }, [closeMenu]);

  return {
    isMenuOpen,
    isSticky,
    toggleMenu,
    closeMenu,
    handleOverlayClick,
    handleLinkClick,
  };
};

export default useHeader;
