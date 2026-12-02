import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

import ruHome from '../locales/ru/home.json'
import ruNews from '../locales/ru/news.json'
import ruReviews from '../locales/ru/reviews.json'
import ruPartners from '../locales/ru/partners.json'
import ruFooter from '../locales/ru/footer.json'
import ruDepartments from '../locales/ru/departments.json'
import ruCollegeManagement from '../locales/ru/collegeManagement.json'
import ruSybmols from '../locales/ru/sybmols.json'
import ruContacts from '../locales/ru/contacts.json'
import ruCompanyReviews from '../locales/ru/companyReviews.json'
import ruCharter from '../locales/ru/charter.json'
import ruCollegeHistory from '../locales/ru/collegeHistory.json'
import ruCounteringCorruption from '../locales/ru/counteringCorruption.json'
import ruGraduateReviews from '../locales/ru/graduateReviews.json'
import ruMedia from '../locales/ru/media.json'
import ruOrders from '../locales/ru/orders.json'
import ruAdmissionRules from '../locales/ru/admissionRules.json'
import ruDormitory from '../locales/ru/dormitory.json'
import ruSpecials from '../locales/ru/specials.json'
import ruSchedule from '../locales/ru/schedule.json'
import ruExamInfo from '../locales/ru/examInfo.json'
import ruScholarship from '../locales/ru/scholarship.json'
import ruStudentLive from '../locales/ru/studentLive.json'
import ruCorrespondence from '../locales/ru/correspondence.json'
import ruLicense from '../locales/ru/license.json'
import ruWorldSKills from '../locales/ru/worldSkills.json'
import ruEmployemnt from '../locales/ru/employemnt.json'
import ruDualEducation from '../locales/ru/dualEducation.json'
import ruPractice from '../locales/ru/practice.json'
import ruOurGraduates from '../locales/ru/ourGraduates.json'
import ruAlumniAssoctiation from '../locales/ru/alumniAssoctiation.json'
import ruNavbar from '../locales/ru/navbar.json'
import ruDocuments from '../locales/ru/documents.json'
import ruOlimiada from '../locales/ru/olimpiada.json'
import ruVacancies from '../locales/ru/vacancies.json'
import ruPublicServices from '../locales/ru/publicServices.json'
import ruStudentServiceCenter from '../locales/ru/studentServiceCenter.json'
import ruDirectorBlog from '../locales/ru/directorBlog.json'
import ruCollegeMission from '../locales/ru/collegeMission.json'
import kzHome from '../locales/kz/home.json'
import kzNews from '../locales/kz/news.json'
import kzReviews from '../locales/kz/reviews.json'
import kzPartners from '../locales/kz/partners.json'
import kzFooter from '../locales/kz/footer.json'
import kzDepartments from '../locales/kz/departments.json'
import kzCollegeManagement from '../locales/kz/collegeManagement.json'
import kzSybmols from '../locales/kz/sybmols.json'
import kzContacts from '../locales/kz/contacts.json'
import kzCompanyReviews from '../locales/kz/companyReviews.json'
import kzCharter from '../locales/kz/charter.json'
import kzCollegeHistory from '../locales/kz/collegeHistory.json'
import kzCounteringCorruption from '../locales/kz/counteringCorruption.json'
import kzGraduateReviews from '../locales/kz/graduateReviews.json'
import kzMedia from '../locales/kz/media.json'
import kzOrders from '../locales/kz/orders.json'
import kzAdmissionRules from '../locales/kz/admissionRules.json'
import kzDormitory from '../locales/kz/dormitory.json'
import kzSpecials from '../locales/kz/specials.json'
import kzSchedule from '../locales/kz/schedule.json'
import kzExamInfo from '../locales/kz/examInfo.json'
import kzScholarship from '../locales/kz/scholarship.json'
import kzStudentLive from '../locales/kz/studentLive.json'
import kzCorrespondence from '../locales/kz/correspondence.json'
import kzLicense from '../locales/kz/license.json'
import kzWorldSkills from '../locales/kz/worldSkills.json'
import kzEmployemnt from '../locales/kz/employemnt.json'
import kzDualEducation from '../locales/kz/dualEducation.json'
import kzPractice from '../locales/kz/practice.json'
import kzOurGraduates from '../locales/kz/ourGraduates.json'
import kzAlumniAssoctiation from '../locales/kz/alumniAssoctiation.json'
import kzNavbar from '../locales/kz/navbar.json'
import kzDocuments from '../locales/kz/documents.json'
import kzOlimiada from '../locales/kz/olimpiada.json'
import kzVacancies from '../locales/kz/vacancies.json'
import kzPublicServices from '../locales/kz/publicServices.json'
import kzStudentServiceCenter from '../locales/kz/studentServiceCenter.json'
import kzDirectorBlog from '../locales/kz/directorBlog.json'
import kzCollegeMission from '../locales/kz/collegeMission.json'
import enHome from '../locales/en/home.json'
import enNews from '../locales/en/news.json'
import enReviews from '../locales/en/reviews.json'
import enPartners from '../locales/en/partners.json'
import enFooter from '../locales/en/footer.json'
import enDepartments from '../locales/en/departments.json'
import enCollegeManagement from '../locales/en/collegeManagement.json'
import enSybmols from '../locales/en/sybmols.json'
import enContacts from '../locales/en/contacts.json'
import enCompanyReviews from '../locales/en/companyReviews.json'
import enCharter from '../locales/en/charter.json'
import enCollegeHistory from '../locales/en/collegeHistory.json'
import enCounteringCorruption from '../locales/en/counteringCorruption.json'
import enGraduateReviews from '../locales/en/graduateReviews.json'
import enMedia from '../locales/en/media.json'
import enOrders from '../locales/en/orders.json'
import enAdmissionRules from '../locales/en/admissionRules.json'
import enDormitory from '../locales/en/dormitory.json'
import enSpecials from '../locales/en/specials.json'
import enSchedule from '../locales/en/schedule.json'
import enExamInfo from '../locales/en/examInfo.json'
import enScholarship from '../locales/en/scholarship.json'
import enStudentLive from '../locales/en/studentLive.json'
import enCorrespondence from '../locales/en/correspondence.json'
import enLicense from '../locales/en/license.json'
import enWorldSkills from   '../locales/en/worldSkills.json'
import enEmployemnt from '../locales/en/employemnt.json'
import enDualEducation from '../locales/en/dualEducation.json'
import enPractice from '../locales/en/practice.json'
import enOurGraduates from '../locales/en/ourGraduates.json'
import enAlumniAssoctiation from '../locales/en/alumniAssoctiation.json'
import enNavbar from '../locales/en/navbar.json'
import enDocuments from '../locales/en/documents.json'
import enOlimiada from '../locales/en/olimpiada.json'
import enVacancies from '../locales/en/vacancies.json'
import enPublicServices from '../locales/en/publicServices.json'
import enStudentServiceCenter from '../locales/en/studentServiceCenter.json'
import enDirectorBlog from '../locales/en/directorBlog.json'
import enCollegeMission from '../locales/en/collegeMission.json'

i18n
    .use(initReactI18next)
    .init({
        resources: {
            'ru': {
                home: ruHome,
                news: ruNews,
                reviews: ruReviews,
                partners: ruPartners,
                footer: ruFooter,
                departments: ruDepartments,
                collegeManagement: ruCollegeManagement,
                sybmols: ruSybmols,
                contacts: ruContacts,
                companyReviews: ruCompanyReviews,
                charter: ruCharter,
                collegeHistory: ruCollegeHistory,
                counteringCorruption: ruCounteringCorruption,
                graduateReviews: ruGraduateReviews,
                media: ruMedia,
                orders: ruOrders,
                admissionRules: ruAdmissionRules,
                dormitory: ruDormitory,
                specials: ruSpecials,
                schedule: ruSchedule,
                examInfo: ruExamInfo,
                scholarship: ruScholarship,
                studentLive: ruStudentLive,
                correspondence:ruCorrespondence,
                license: ruLicense,
                worldSkills: ruWorldSKills,
                employemnt: ruEmployemnt,
                dualEducation: ruDualEducation,
                practice: ruPractice,
                ourGraduates: ruOurGraduates,
                alumniAssoctiation: ruAlumniAssoctiation,
                navbar: ruNavbar,
                documents: ruDocuments,
                olimpiada: ruOlimiada,
                vacancies: ruVacancies,
                publicServices: ruPublicServices,
                studentServiceCenter: ruStudentServiceCenter,
                directorBlog: ruDirectorBlog,
                collegeMission: ruCollegeMission
            },
            'kk': {
                home: kzHome,
                news: kzNews,
                reviews: kzReviews,
                partners: kzPartners,
                footer: kzFooter,
                departments: kzDepartments,
                collegeManagement: kzCollegeManagement,
                sybmols: kzSybmols,
                contacts: kzContacts,
                companyReviews: kzCompanyReviews,
                charter: kzCharter,
                collegeHistory: kzCollegeHistory,
                counteringCorruption: kzCounteringCorruption,
                graduateReviews: kzGraduateReviews,
                media: kzMedia,
                orders: kzOrders,
                admissionRules: kzAdmissionRules,
                dormitory: kzDormitory,
                specials: kzSpecials,
                schedule: kzSchedule,
                examInfo: kzExamInfo,
                scholarship: kzScholarship,
                studentLive: kzStudentLive,
                correspondence: kzCorrespondence,
                license: kzLicense,
                worldSkills: kzWorldSkills,
                employemnt: kzEmployemnt,
                dualEducation: kzDualEducation,
                practice: kzPractice,
                ourGraduates: kzOurGraduates,
                alumniAssoctiation: kzAlumniAssoctiation,
                navbar: kzNavbar,
                documents: kzDocuments,
                olimpiada: kzOlimiada,
                vacancies: kzVacancies,
                publicServices: kzPublicServices,
                studentServiceCenter: kzStudentServiceCenter,
                directorBlog: kzDirectorBlog,
                collegeMission: kzCollegeMission
            },
            en: {
                home: enHome,
                news: enNews,
                reviews: enReviews,
                partners: enPartners,
                footer: enFooter,
                departments: enDepartments,
                collegeManagement: enCollegeManagement,
                sybmols: enSybmols,
                contacts: enContacts,
                companyReviews: enCompanyReviews,
                charter: enCharter,
                collegeHistory: enCollegeHistory,
                counteringCorruption: enCounteringCorruption,
                graduateReviews: enGraduateReviews,
                media: enMedia,
                orders: enOrders,
                admissionRules: enAdmissionRules,
                dormitory: enDormitory,
                specials: enSpecials,
                schedule: enSchedule,
                examInfo: enExamInfo,
                scholarship: enScholarship,
                studentLive: enStudentLive,
                correspondence:enCorrespondence,
                license: enLicense,
                worldSkills: enWorldSkills,
                employemnt: enEmployemnt,
                dualEducation: enDualEducation,
                practice: enPractice,
                ourGraduates: enOurGraduates,
                alumniAssoctiation: enAlumniAssoctiation,
                navbar: enNavbar,
                documents: enDocuments,
                olimpiada: enOlimiada,
                vacancies: enVacancies,
                publicServices: enPublicServices,
                studentServiceCenter: enStudentServiceCenter,
                directorBlog: enDirectorBlog,
                collegeMission: enCollegeMission
            }
        },
        lng: 'ru',
        fallbackLng: 'kk',
        ns: ['home', 'about', 'reviews', 'partners', 'footer', 'departments', 'collegeManagement', 'sybmols','contacts','companyReviews','charter',
            'collegeHistory', 'counteringCorruption','graduateReviews','media','orders','admissionRules', 'dormitory','specials',
        'schedule','examInfo', 'scholarship','studentLive','correspondence','license','worldSkills','employemnt','dualEducation',
        'practice', 'ourGraduates','alumniAssoctiation', 'navbar','documents','olimpiada','vacancies','publicServices','studentServiceCenter','directorBlog','collegeMission'],

        defaultNS: 'home',
        interpolation: {
            escapeValue: false,
        },
    });

export default i18n;
