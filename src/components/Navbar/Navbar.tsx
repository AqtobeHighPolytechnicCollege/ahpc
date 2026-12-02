import { useTranslation } from 'react-i18next';
import './Navbar.css';
import '/img/logo.png';
import { Link } from "@tanstack/react-router";
import { useEffect, useState } from 'react';
import { BviButton } from '@sk1llahh/react-bvi';

const langs = {
    "ru": "RU",
    "kk": "KZ",
    "en": "EN",
};

export default function Header() {
    const { i18n: i18 } = useTranslation();
    const { t, i18n } = useTranslation('navbar');
    const currentLang = i18.language;
    const [scrolled, setScrolled] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);
    const [langDropdownOpen, setLangDropdownOpen] = useState(false);

    const changeLanguage = (lang: string) => {
        i18.changeLanguage(lang);
        setLangDropdownOpen(false);
    };

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 10);
        };

        handleScroll()

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const toggleMenu = () => {
        setMenuOpen(!menuOpen);
    };

    const toggleLangDropdown = () => {
        setLangDropdownOpen(!langDropdownOpen);
    };

    const [activeTab, setActiveTab] = useState("abiturient");

    const abiturientLinks = (
        <ul onClick={toggleMenu}>
            <li><Link to="/admissionRules">{t('admissionRules')}</Link></li>
            <li><Link to="/Dormitory">{t('dormitory')}</Link></li>
            <li><Link to="/Specials">{t('specials')}</Link></li>
        </ul>
    );

    const studentLinks = (
        <ul onClick={toggleMenu}>
            <li><Link to="/schedule">{t('schedule')}</Link></li>
            <li><Link to="/examInfo">{t('examInfo')}</Link></li>
            <li><Link to="/scholarship">{t('sholarship')}</Link></li>
            <li><Link to="/studentLive">{t('studentLive')}</Link></li>
        </ul>
    );

    return (
        <>
            <nav className={scrolled ? 'scrolled' : ''}>
                <button
                    className="hamburgerMenu"
                    onClick={toggleMenu}
                    aria-label={menuOpen ? t('closeMenu') : t('openMenu')}
                    aria-expanded={menuOpen}
                    aria-controls="fullscreen-menu"
                >
                    <svg
                        width="59"
                        height="38"
                        viewBox="0 0 59 38"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                        className={`hamburger-icon ${menuOpen ? 'open' : ''}`}
                        aria-hidden="true"
                    >
                        <path d="M55 8C57.2091 8 59 6.20914 59 4C59 1.79086 57.2091 0 55 0V8ZM0 4V8H55V4V0H0V4Z"
                              fill="#000E3B"/>
                        <path
                            d="M41 23C43.2091 23 45 21.2091 45 19C45 16.7909 43.2091 15 41 15V23ZM0 19V23H41V19V15H0V19Z"
                            fill="#000E3B"/>
                        <path
                            d="M30 38C32.2091 38 34 36.2091 34 34C34 31.7909 32.2091 30 30 30V38ZM0 34V38H30V34V30H0V34Z"
                            fill="#000E3B"/>
                    </svg>
                </button>

                <div className="logo">
                    <Link className="logo" to={`/`}>
                        <img src="/img/logo.png" alt="Актюбинский высший политехнический колледж" width={60} height={60} />
                    </Link>
                </div>

                <div className="lang-switch">
                    <BviButton aria-label={t('accessibleVersion')}>
                        <svg width="28" height="20" viewBox="0 0 28 20" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                            <path d="M14 0C7.636 0 2.258 4.058 0 10C2.258 15.942 7.636 20 14 20C20.364 20 25.742 15.942 28 10C25.742 4.058 20.364 0 14 0ZM14 16.667C10.318 16.667 7.333 13.682 7.333 10C7.333 6.318 10.318 3.333 14 3.333C17.682 3.333 20.667 6.318 20.667 10C20.667 13.682 17.682 16.667 14 16.667ZM14 6C11.794 6 10 7.794 10 10C10 12.206 11.794 14 14 14C16.206 14 18 12.206 18 10C18 7.794 16.206 6 14 6Z" fill="#000E3B"/>
                        </svg>
                    </BviButton>
                    <div className="lang-dropdown">
                        <span
                            className="lang-current"
                            onClick={toggleLangDropdown}
                        >
                            {langs[currentLang as keyof typeof langs]}
                            <svg
                                className={`dropdown-arrow ${langDropdownOpen ? 'open' : ''}`}
                                width="12"
                                height="8"
                                viewBox="0 0 12 8"
                                fill="none"
                            >
                                <path d="M1 1L6 6L11 1" stroke="#000E3B" strokeWidth="2"/>
                            </svg>
                        </span>
                        {langDropdownOpen && (
                            <div className="lang-dropdown-menu">
                                {Object.entries(langs).map(([lang, label]) => (
                                    lang !== currentLang && (
                                        <span
                                            key={lang}
                                            onClick={() => changeLanguage(lang)}
                                        >
                                            {label}
                                        </span>
                                    )
                                ))}
                            </div>
                        )}
                    </div>
                    <div className="lang-desktop">
                        {Object.entries(langs).map(([lang, label]) => (
                            <span
                                key={lang}
                                className={currentLang === lang ? 'active' : ''}
                                onClick={() => changeLanguage(lang)}
                            >
                                {label}
                            </span>
                        ))}
                    </div>
                </div>
            </nav>

            <div id="fullscreen-menu" className={`fullscreen-menu ${menuOpen ? 'show' : ''}`} role="navigation" aria-label={t('mainMenu')}>
                <button className="close-btn" onClick={toggleMenu} aria-label={t('closeMenu')}>×</button>
                {<div className="menu-content">
                    <div className="menu-section">
                        <div className='menu-section-header'>
                            <h2>{t('collegeAbout')}</h2>
                            <div className="lang-switch burger-lang-switch">
                                {Object.entries(langs).map(([lang, label]) => (
                                    <span
                                        key={lang}
                                        className={currentLang === lang ? 'active' : ''}
                                        onClick={() => changeLanguage(lang)}
                                    >
                                     {label}
                                    </span>
                                ))}
                            </div>

                        </div>
                        <ul onClick={toggleMenu}>
                            <li><Link to="/directorBlog">{t('directorBlog')}</Link></li>
                            <li><Link to="/collegeMission">{t('collegeMission')}</Link></li>
                            <li><Link to="/CollegeManagement">{t('collegeManagement')}</Link></li>
                            <li><Link to="/companyReviews">{t('companyReviews')}</Link></li>
                            <li><Link to="/Symbols">{t('symbols')}</Link></li>
                            <li><Link to="/Contacts">{t('contacts')}</Link></li>
                            <li><Link to="/charter">{t('charter')}</Link></li>
                            <li><Link to="/collegeHistory">{t('collegeHistory')}</Link></li>
                            <li><Link to="/counteringCorruption">{t('counteringCorruption')}</Link></li>
                            <li><Link to="/graduatesReviews">{t('graduatesReviews')}</Link></li>
                            <li><Link to="/media">{t('media')}</Link></li>
                            <li><Link to="/orders">{t('orders')}</Link></li>
                            <li><Link to="/TeachingStaff">{t('teachingStaff')}</Link></li>
                            <li><Link to="/documents">{t('documents')}</Link></li>
                            <li><Link to="/olimpiada">{t('olimpiada')}</Link></li>
                            <li><Link to="/vacancies">{t('vacancies')}</Link></li>
                            <li><Link to="/publicServices">{t('publicServices')}</Link></li>
                            <li><Link to="/studentServiceCenter">{t('studentServiceCenter')}</Link></li>
                        </ul>
                    </div>

                    <div className="menu-section">
                        <div className="menu-tabs">
                            <span
                                className={activeTab === "abiturient" ? "tab-active" : "tab"}
                                onClick={() => setActiveTab("abiturient")}
                            >
                                {t('applicant')}
                            </span>
                            <span
                                className={activeTab === "student" ? "tab-active" : "tab"}
                                onClick={() => setActiveTab("student")}
                            >
                                {t('students')}
                            </span>
                        </div>
                        {activeTab === "abiturient" ? abiturientLinks : studentLinks}
                    </div>

                    <div className="menu-section">
                        <h2>{t('education')}</h2>
                        <ul onClick={toggleMenu}>
                            <li><Link to="/dualEducation">{t('dualEducation')}</Link></li>
                            <li><Link to="/correspondence">{t('correspodence')}</Link></li>
                            <li><Link to="/license">{t('license')}</Link></li>
                        </ul>
                    </div>

                    <div className="menu-section">
                        <h2>{t('employment')}</h2>
                        <ul onClick={toggleMenu}>
                            <li><Link to="/WorldSkills">{t('worldSkills')}</Link></li>
                            <li><Link to="/employment">{t('employment')}</Link></li>
                            <li><Link to="/practice">{t('practice')}</Link></li>
                            <li><Link to="/ourGraduates">{t('ourGraduates')}</Link></li>
                            <li><Link to="/alumniAssociation">{t('alumniAssoctiation')}</Link></li>
                        </ul>
                    </div>
                </div>}
            </div>
        </>
    );
}