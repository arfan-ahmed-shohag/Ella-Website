import React, { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ArrowRight, ChevronDown, Menu, X, Phone } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { SERVICES, isServicePath } from '../data/services';
import { Logo } from './Logo';
import { NAV_ITEMS, SITE_CONFIG } from '../config/siteConfig';

export const Header: React.FC = () => {
  const { pathname } = useLocation();
  const isHomepage = pathname === SITE_CONFIG.routes.home;

  const [isScrolled, setIsScrolled] = useState(false);
  const [isHeaderHidden, setIsHeaderHidden] = useState(false);
  const [isServicesOpen, setIsServicesOpen] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [isMobileServicesOpen, setIsMobileServicesOpen] = useState(false);

  const dropdownRef = useRef<HTMLDivElement>(null);
  const closeTimeoutRef = useRef<number | null>(null);
  const lastHoverOpenRef = useRef<number>(0);
  const lastScrollYRef = useRef<number>(0);
  const directionAnchorYRef = useRef<number>(0);
  const lastDirectionRef = useRef<1 | -1 | 0>(0);

  useEffect(() => {
    const startY = Math.max(0, window.scrollY);
    lastScrollYRef.current = startY;
    directionAnchorYRef.current = startY;
    lastDirectionRef.current = 0;
    setIsScrolled(startY > 24);
    setIsHeaderHidden(false);

    let ticking = false;

    const updateOnScroll = () => {
      const currentY = Math.max(0, window.scrollY);
      const frameDelta = currentY - lastScrollYRef.current;

      setIsScrolled(currentY > 24);

      if (isMobileOpen || currentY <= 88) {
        setIsHeaderHidden(false);
        directionAnchorYRef.current = currentY;
        lastDirectionRef.current = 0;
      } else if (frameDelta !== 0) {
        const dir: 1 | -1 = frameDelta > 0 ? 1 : -1;
        if (dir !== lastDirectionRef.current) {
          // Reset directional anchor when scroll direction flips
          directionAnchorYRef.current = lastScrollYRef.current;
          lastDirectionRef.current = dir;
        }

        const cumulativeDelta = currentY - directionAnchorYRef.current;
        if (cumulativeDelta >= 10) {
          setIsHeaderHidden(true);
          setIsServicesOpen(false);
          directionAnchorYRef.current = currentY;
        } else if (cumulativeDelta <= -10) {
          setIsHeaderHidden(false);
          directionAnchorYRef.current = currentY;
        }
      }

      lastScrollYRef.current = currentY;
      ticking = false;
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(updateOnScroll);
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [pathname, isMobileOpen]);

  // Close menus & reset visibility on route change
  useEffect(() => {
    setIsMobileOpen(false);
    setIsServicesOpen(false);
    setIsHeaderHidden(false);
  }, [pathname]);

  // Body scroll lock & Escape handler when mobile menu is open
  useEffect(() => {
    if (isMobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsMobileOpen(false);
        setIsServicesOpen(false);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isMobileOpen]);

  // Close desktop dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsServicesOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleDropdownEnter = () => {
    if (closeTimeoutRef.current) {
      window.clearTimeout(closeTimeoutRef.current);
    }
    if (!isServicesOpen) {
      lastHoverOpenRef.current = Date.now();
    }
    setIsServicesOpen(true);
  };

  const handleDropdownLeave = () => {
    closeTimeoutRef.current = window.setTimeout(() => {
      setIsServicesOpen(false);
    }, 150);
  };

  const handleServicesButtonClick = () => {
    if (isServicesOpen && Date.now() - lastHoverOpenRef.current < 400) {
      return;
    }
    setIsServicesOpen((prev) => !prev);
  };

  const isHomeAtTop = isHomepage && !isScrolled;

  // Always keep Header fixed so navigating between Homepage and inner pages never causes a 76px layout jump during exit transitions.
  const positionClass = 'fixed top-0 left-0 right-0';

  return (
    <>
      <motion.header
        initial={false}
        animate={{ y: isHeaderHidden ? '-100%' : '0%' }}
        transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
        className={`${positionClass} z-40 will-change-transform transition-[background-color,border-color,box-shadow] duration-300 ${
          isHeaderHidden ? 'pointer-events-none' : 'pointer-events-auto'
        } ${
          isHomeAtTop
            ? 'border-b-0 bg-transparent shadow-none'
            : isScrolled
              ? 'border-b-0 bg-bg-main shadow-ilc-header'
              : 'border-b-0 bg-bg-main shadow-none'
        }`}
      >
        <div className="ilc-container flex h-[80px] lg:h-[88px] xl:h-[96px] items-center justify-between gap-3 xl:gap-6">
          {/* Left: Official Insight Life Care Brand Logo */}
          <Link
            to={SITE_CONFIG.routes.home}
            aria-label="Insight Life Care Home"
            className="shrink-0"
          >
            <Logo variant="dark" size="header" />
          </Link>

          {/* Center / Right: Single-Line Desktop Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-3.5 xl:gap-6"
          >
            {NAV_ITEMS.map((item) => {
              if (item.children) {
                const isServicesRoute = isServicePath(pathname);

                return (
                  <div
                    key={item.label}
                    ref={dropdownRef}
                    className="relative"
                    onMouseEnter={handleDropdownEnter}
                    onMouseLeave={handleDropdownLeave}
                  >
                    <button
                      type="button"
                      aria-expanded={isServicesOpen}
                      aria-haspopup="true"
                      onClick={handleServicesButtonClick}
                      className={`group relative inline-flex items-center gap-1 whitespace-nowrap shrink-0 py-2 text-[13px] xl:text-[14.5px] font-medium transition-colors duration-200 ${
                        isServicesRoute || isServicesOpen
                          ? 'text-brand-deep-blue'
                          : 'text-brand-navy hover:text-brand-blue-hover'
                      }`}
                    >
                      <span>{item.label}</span>
                      <ChevronDown
                        className={`h-3.5 w-3.5 transition-transform duration-200 ${
                          isServicesOpen ? 'rotate-180' : ''
                        }`}
                        aria-hidden="true"
                      />
                      <span
                        aria-hidden="true"
                        className={`pointer-events-none absolute left-0 bottom-0.5 h-[2px] bg-brand-blue transition-[width] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                          isServicesRoute || isServicesOpen
                            ? 'w-full'
                            : 'w-0 group-hover:w-full group-focus-visible:w-full'
                        }`}
                      />
                    </button>

                    <AnimatePresence>
                      {isServicesOpen && (
                        <motion.div
                          initial={{ opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 6 }}
                          transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                          className="absolute left-1/2 top-full w-[600px] -translate-x-1/2 pt-3"
                        >
                          <div
                            className="overflow-hidden rounded-editorial border border-border-default bg-bg-card shadow-[0_28px_60px_-28px_rgb(11_43_61/0.35)]"
                            role="menu"
                          >
                            <div className="grid grid-cols-2 gap-1 p-3">
                              {SERVICES.map((service) => (
                                <Link
                                  key={service.slug}
                                  to={service.to}
                                  role="menuitem"
                                  onClick={() => setIsServicesOpen(false)}
                                  className="group/item flex gap-3.5 rounded-[8px] p-3.5 transition-colors hover:bg-bg-soft-blue"
                                >
                                  <span className="pt-0.5 tabular-nums text-[11.5px] font-semibold tracking-[0.14em] text-brand-green-text">
                                    {service.number}
                                  </span>
                                  <span className="flex flex-col gap-1">
                                    <span className="text-[14px] font-semibold leading-snug text-brand-navy group-hover/item:text-brand-deep-blue">
                                      {service.title}
                                    </span>
                                    <span className="text-[12.5px] leading-snug text-body-text">
                                      {service.menuDescription}
                                    </span>
                                  </span>
                                </Link>
                              ))}
                            </div>
                            <Link
                              to={SITE_CONFIG.routes.services}
                              role="menuitem"
                              onClick={() => setIsServicesOpen(false)}
                              className="group/all flex items-center justify-between border-t border-border-subtle bg-bg-soft-blue px-6 py-3.5 text-[13.5px] font-semibold text-brand-deep-blue transition-colors hover:text-brand-blue-hover"
                            >
                              <span>View all services</span>
                              <ArrowRight
                                className="h-4 w-4 transition-transform duration-300 group-hover/all:translate-x-1"
                                aria-hidden="true"
                              />
                            </Link>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              }

              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === SITE_CONFIG.routes.home}
                  className={({ isActive }) =>
                    `group relative inline-block whitespace-nowrap shrink-0 py-2 text-[13px] xl:text-[14.5px] font-medium transition-colors duration-200 ${
                      isActive ? 'text-brand-deep-blue' : 'text-brand-navy hover:text-brand-blue-hover'
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      <span>{item.label}</span>
                      <span
                        aria-hidden="true"
                        className={`pointer-events-none absolute left-0 bottom-0.5 h-[2px] bg-brand-blue transition-[width] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                          isActive
                            ? 'w-full'
                            : 'w-0 group-hover:w-full group-focus-visible:w-full'
                        }`}
                      />
                    </>
                  )}
                </NavLink>
              );
            })}
          </nav>

          {/* Right: Desktop Primary CTA + Mobile Hamburger */}
          <div className="flex items-center gap-3 shrink-0">
            <Link
              to={SITE_CONFIG.configurableLinks.primaryLookSeeCta}
              className="ilc-btn ilc-primary-button hidden shrink-0 items-center justify-center whitespace-nowrap rounded-editorial px-3.5 py-2 text-[12.5px] transition-colors duration-300 lg:inline-flex xl:px-4 xl:py-2.5 xl:text-[13.5px]"
            >
              Request Your Free 15-Minute Look-See
            </Link>

            <button
              type="button"
              onClick={() => setIsMobileOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={isMobileOpen}
              className="inline-flex h-11 w-11 items-center justify-center rounded-editorial border border-border-default bg-bg-soft-blue text-brand-deep-blue lg:hidden"
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </motion.header>

      {/* Off-Canvas Mobile Drawer */}
      <div
        className={`fixed inset-0 z-50 lg:hidden transition-opacity duration-300 ${
          isMobileOpen ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
        }`}
        aria-hidden={!isMobileOpen}
      >
        <div
          className="fixed inset-0 bg-brand-navy/35 backdrop-blur-xs"
          onClick={() => setIsMobileOpen(false)}
        />

        <aside
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          className={`fixed right-0 top-0 flex h-full w-full max-w-[380px] flex-col bg-bg-main shadow-xl transition-transform duration-300 ease-out ${
            isMobileOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          <div className="flex h-[80px] items-center justify-between border-b border-border-default px-5">
            <Link to={SITE_CONFIG.routes.home} onClick={() => setIsMobileOpen(false)}>
              <Logo variant="dark" size="header" />
            </Link>
            <button
              type="button"
              onClick={() => setIsMobileOpen(false)}
              aria-label="Close navigation menu"
              className="inline-flex h-11 w-11 items-center justify-center rounded-editorial border border-border-default bg-bg-soft-blue text-brand-deep-blue"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto px-5 py-6">
            <nav aria-label="Mobile links" className="divide-y divide-border-default">
              {NAV_ITEMS.map((item) => {
                if (item.children) {
                  return (
                    <div key={item.label} className="py-2">
                      <button
                        type="button"
                        aria-expanded={isMobileServicesOpen}
                        onClick={() => setIsMobileServicesOpen((prev) => !prev)}
                        className="flex w-full items-center justify-between py-3 text-left font-editorial text-[24px] text-brand-navy"
                      >
                        <span>{item.label}</span>
                        <ChevronDown
                          className={`h-4 w-4 transition-transform duration-200 ${
                            isMobileServicesOpen ? 'rotate-180' : ''
                          }`}
                          aria-hidden="true"
                        />
                      </button>
                      {isMobileServicesOpen && (
                        <div className="mb-2 space-y-1 border-l border-brand-green pl-4">
                          {item.children.map((child) => (
                            <Link
                              key={child.label}
                              to={child.to}
                              onClick={() => setIsMobileOpen(false)}
                              className="block py-2 text-[15px] text-body-text hover:text-brand-blue-hover"
                            >
                              {child.label}
                            </Link>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                }

                return (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    end={item.to === SITE_CONFIG.routes.home}
                    onClick={() => setIsMobileOpen(false)}
                    className={({ isActive }) =>
                      `block py-4 font-editorial text-[24px] ${
                        isActive ? 'text-brand-deep-blue font-medium' : 'text-brand-navy'
                      }`
                    }
                  >
                    {item.label}
                  </NavLink>
                );
              })}
            </nav>

            <div className="mt-8 space-y-4">
              <Link
                to={SITE_CONFIG.configurableLinks.primaryLookSeeCta}
                onClick={() => setIsMobileOpen(false)}
                className="ilc-primary-button flex w-full items-center justify-center rounded-editorial px-5 py-3.5 text-center text-[14.5px] transition-colors"
              >
                Request Your Free 15-Minute Look-See
              </Link>

              <a
                href={SITE_CONFIG.contact.phoneHref}
                className="flex w-full items-center justify-center gap-2 rounded-editorial border border-brand-deep-blue bg-bg-main px-5 py-3 text-[15px] font-medium text-brand-deep-blue transition-colors hover:bg-bg-soft-blue"
              >
                <Phone className="h-4 w-4 text-brand-green-text" aria-hidden="true" />
                <span className="tabular-nums">{SITE_CONFIG.contact.phoneDisplay}</span>
              </a>
            </div>
          </div>
        </aside>
      </div>
    </>
  );
};
