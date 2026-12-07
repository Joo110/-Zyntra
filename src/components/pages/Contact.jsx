import { useEffect, useRef } from "react";
import Navbar from "../Navbar";
import Footer from "../Footer";
import { motion, useInView, useAnimation } from 'framer-motion';
import { useTranslation } from 'react-i18next';

/* eslint-disable no-unused-vars */
/* eslint-disable react/no-unknown-property */
/* eslint-disable */
const Contact = () => {
    const { t, i18n } = useTranslation();

    useEffect(() => {
        document.title = `SabMedia | ${t('contact.pageTitle')}`;
        // set html dir & lang in case not handled globally
        document.documentElement.dir = i18n.language === 'ar' ? 'rtl' : 'ltr';
        document.documentElement.lang = i18n.language;
    }, [i18n.language, t]);

    const ref = useRef(null);
    const isInView = useInView(ref);
    const mainControlls = useAnimation(isInView);

    useEffect(() => {
        if (isInView) {
            mainControlls.start("visible");
        }
    }, [isInView, mainControlls]);

    /* automatically scroll to the top of the page */
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    // WhatsApp handler
    const handleWhatsAppClick = () => {
        window.open('https://wa.me/201096472454', '_blank');
    };

    return (
        <>
            <Navbar />
            <div className="bg-gradient-to-br from-blue-100">
                <div className="max-w-screen font-poppins overflow-hidden ">
                    <section className="relative z-10 bg-gradient-to-br from-blue-100  py-20  sm:px-20 sm:py-40 ">
                        <div className="container mx-auto">
                            <div className="-mx-4 flex flex-wrap lg:justify-between">

                                <motion.div
                                    variants={{
                                        visible: { opacity: 1, y: 0 },
                                        hidden: { opacity: 0, y: -75 },
                                    }}
                                    initial="hidden"
                                    animate="visible"
                                    transition={{ duration: 0.75, delay: 0.25 }}
                                    className="w-full px-4 lg:w-1/2 xl:w-6/12"
                                >
                                    <div className="mb-12 max-w-[570px] lg:mb-0 pl-4">
                                        <h2 className="text-blue-500 mb-6 text-[32px] font-bold uppercase sm:text-[40px] lg:text-[36px] xl:text-[40px]">
                                            {t('contact.heading')}
                                        </h2>
                                        <p className="text-gray-500 mb-9 text-base leading-relaxed">
                                            {t('contact.description')}
                                        </p>

                                        {/* Phone Numbers */}
                                        <motion.div
                                            variants={{
                                                visible: { opacity: 1, x: 0 },
                                                hidden: { opacity: 0, x: -75 },
                                            }}
                                            initial="hidden"
                                            animate="visible"
                                            transition={{ duration: 0.50, delay: 0.50 }}
                                            className="mb-8 flex w-full max-w-[370px]"
                                        >
                                            <div className="bg-blue-400/20 text-blue-500 mr-6 flex h-[60px] w-full max-w-[60px] items-center justify-center overflow-hidden rounded  sm:h-[70px] sm:max-w-[70px]">
                                                <svg
                                                    width="24"
                                                    height="26"
                                                    viewBox="0 0 24 26"
                                                    className="fill-current text-blue-500"
                                                >
                                                    <path d="M22.6149 15.1386C22.5307 14.1704 21.7308 13.4968 20.7626 13.4968H2.82869C1.86042 13.4968 1.10265 14.2125 0.97636 15.1386L0.092295 23.9793C0.0501967 24.4845 0.21859 25.0317 0.555377 25.4106C0.892163 25.7895 1.39734 26 1.94462 26H21.6887C22.1939 26 22.6991 25.7895 23.078 25.4106C23.4148 25.0317 23.5832 24.5266 23.5411 23.9793L22.6149 15.1386ZM21.9413 24.4424C21.8992 24.4845 21.815 24.5687 21.6466 24.5687H1.94462C1.81833 24.5687 1.69203 24.4845 1.64993 24.4424C1.60783 24.4003 1.52364 24.3161 1.56574 24.1477L2.4498 15.2649C2.4498 15.0544 2.61819 14.9281 2.82869 14.9281H20.8047C21.0152 14.9281 21.1415 15.0544 21.1835 15.2649L22.0676 24.1477C22.0255 24.274 21.9834 24.4003 21.9413 24.4424Z" />
                                                    <path d="M11.7965 16.7805C10.1547 16.7805 8.84961 18.0855 8.84961 19.7273C8.84961 21.3692 10.1547 22.6742 11.7965 22.6742C13.4383 22.6742 14.7434 21.3692 14.7434 19.7273C14.7434 18.0855 13.4383 16.7805 11.7965 16.7805ZM11.7965 21.2008C10.9966 21.2008 10.3231 20.5272 10.3231 19.7273C10.3231 18.9275 10.9966 18.2539 11.7965 18.2539C12.5964 18.2539 13.2699 18.9275 13.2699 19.7273C13.2699 20.5272 12.5964 21.2008 11.7965 21.2008Z" />
                                                    <path d="M1.10265 7.85562C1.18684 9.70794 2.82868 10.4657 3.67064 10.4657H6.61752C6.65962 10.4657 6.65962 10.4657 6.65962 10.4657C7.92257 10.3815 9.18552 9.53955 9.18552 7.85562V6.84526C10.5748 6.84526 13.7742 6.84526 15.1635 6.84526V7.85562C15.1635 9.53955 16.4264 10.3815 17.6894 10.4657H17.7315H20.6363C21.4782 10.4657 23.1201 9.70794 23.2043 7.85562C23.2043 7.72932 23.2043 7.26624 23.2043 6.84526C23.2043 6.50847 23.2043 6.21378 23.2043 6.17169C23.2043 6.12959 23.2043 6.08749 23.2043 6.08749C23.078 4.90874 22.657 3.94047 21.9413 3.18271L21.8992 3.14061C20.8468 2.17235 19.5838 1.62507 18.6155 1.28828C15.795 0.193726 12.2587 0.193726 12.0903 0.193726C9.6065 0.235824 8.00677 0.446315 5.60716 1.28828C4.681 1.58297 3.41805 2.13025 2.36559 3.09851L2.3235 3.14061C1.60782 3.89838 1.18684 4.86664 1.06055 6.04539C1.06055 6.08749 1.06055 6.12959 1.06055 6.12959C1.06055 6.21378 1.06055 6.46637 1.06055 6.80316C1.10265 7.18204 1.10265 7.68722 1.10265 7.85562ZM3.37595 4.15097C4.21792 3.3932 5.27038 2.93012 6.15444 2.59333C8.34355 1.79346 9.7749 1.62507 12.1745 1.58297C12.3429 1.58297 15.6266 1.62507 18.1525 2.59333C19.0365 2.93012 20.089 3.3511 20.931 4.15097C21.394 4.65615 21.6887 5.32972 21.7729 6.12959C21.7729 6.25588 21.7729 6.46637 21.7729 6.80316C21.7729 7.22414 21.7729 7.68722 21.7729 7.81352C21.7308 8.78178 20.8047 8.99227 20.6784 8.99227H17.7736C17.3526 8.95017 16.679 8.78178 16.679 7.85562V6.12959C16.679 5.7928 16.4685 5.54021 16.1738 5.41392C15.9213 5.32972 8.55405 5.32972 8.30146 5.41392C8.00677 5.49811 7.79628 5.7928 7.79628 6.12959V7.85562C7.79628 8.78178 7.1227 8.95017 6.70172 8.99227H3.79694C3.67064 8.99227 2.74448 8.78178 2.70238 7.81352C2.70238 7.68722 2.70238 7.22414 2.70238 6.80316C2.70238 6.46637 2.70238 6.29798 2.70238 6.17169C2.61818 5.32972 2.91287 4.65615 3.37595 4.15097Z" />
                                                </svg>
                                            </div>
                                            <div className="w-full">
                                                <h4 className="text-dark mb-1 text-xl font-bold">
                                                    {t('contact.phoneTitle')}
                                                </h4>
                                                <p className="text-body-color text-base mb-1">
                                                    +20 1096472454
                                                </p>
                                                <p className="text-body-color text-base">
                                                    +20 1096897418
                                                </p>
                                            </div>
                                        </motion.div>

                                        {/* Email */}
                                        <motion.div
                                            variants={{
                                                visible: { opacity: 1, x: 0 },
                                                hidden: { opacity: 0, x: -75 },
                                            }}
                                            initial="hidden"
                                            animate="visible"
                                            transition={{ duration: 0.50, delay: 0.75 }}
                                            className="mb-8 flex w-full max-w-[370px]"
                                        >
                                            <div className="bg-blue-400/20 text-blue-500 mr-6 flex h-[60px] w-full max-w-[60px] items-center justify-center overflow-hidden rounded  sm:h-[70px] sm:max-w-[70px]">
                                                <svg
                                                    width="28"
                                                    height="19"
                                                    viewBox="0 0 28 19"
                                                    className="fill-current text-blue-500"
                                                >
                                                    <path d="M25.3636 0H2.63636C1.18182 0 0 1.16785 0 2.6052V16.3948C0 17.8322 1.18182 19 2.63636 19H25.3636C26.8182 19 28 17.8322 28 16.3948V2.6052C28 1.16785 26.8182 0 25.3636 0ZM25.3636 1.5721C25.5909 1.5721 25.7727 1.61702 25.9545 1.75177L14.6364 8.53428C14.2273 8.75886 13.7727 8.75886 13.3636 8.53428L2.04545 1.75177C2.22727 1.66194 2.40909 1.5721 2.63636 1.5721H25.3636ZM25.3636 17.383H2.63636C2.09091 17.383 1.59091 16.9338 1.59091 16.3499V3.32388L12.5 9.8818C12.9545 10.1513 13.4545 10.2861 13.9545 10.2861C14.4545 10.2861 14.9545 10.1513 15.4091 9.8818L26.3182 3.32388V16.3499C26.4091 16.9338 25.9091 17.383 25.3636 17.383Z" />
                                                </svg>
                                            </div>
                                            <div className="w-full">
                                                <h4 className="text-dark mb-1 text-xl font-bold">
                                                    {t('contact.emailTitle')}
                                                </h4>
                                                <p className="text-body-color text-base">
                                                    zyntra.soft.contact@gmail.com
                                                </p>
                                            </div>
                                        </motion.div>

                                        {/* WhatsApp Button */}
                                        <motion.div
                                            variants={{
                                                visible: { opacity: 1, x: 0 },
                                                hidden: { opacity: 0, x: -75 },
                                            }}
                                            initial="hidden"
                                            animate="visible"
                                            transition={{ duration: 0.50, delay: 1 }}
                                            className="mb-8 flex w-full max-w-[370px]"
                                        >
                                            <div className="bg-green-400/20 text-green-500 mr-6 flex h-[60px] w-full max-w-[60px] items-center justify-center overflow-hidden rounded  sm:h-[70px] sm:max-w-[70px]">
                                                <svg
                                                    width="28"
                                                    height="28"
                                                    viewBox="0 0 24 24"
                                                    className="fill-current text-green-500"
                                                >
                                                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
                                                </svg>
                                            </div>
                                            <div className="w-full flex items-center">
                                                <button
                                                    onClick={handleWhatsAppClick}
                                                    className="bg-green-500 hover:bg-green-600 text-white font-bold py-3 px-6 rounded-lg transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl flex items-center gap-2"
                                                >
                                                    <svg
                                                        width="20"
                                                        height="20"
                                                        viewBox="0 0 24 24"
                                                        className="fill-current"
                                                    >
                                                        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
                                                    </svg>
                                                    {t('contact.whatsappButton')}
                                                </button>
                                            </div>
                                        </motion.div>

                                        {/* Social Media Links */}
                                        <motion.div
                                            variants={{
                                                visible: { opacity: 1, scale: 1 },
                                                hidden: { opacity: 0, scale: 0.8 },
                                            }}
                                            initial="hidden"
                                            animate="visible"
                                            transition={{ duration: 0.50, delay: 1.25 }}
                                            className="flex gap-4 mt-8"
                                        >
                                            <h4 className="text-dark text-lg font-semibold mr-2">{t('contact.followUs')}</h4>
                                            <a href="https://www.facebook.com/share/1CYzjU6Qp3/?mibextid=wwXIfr" className="text-blue-600 hover:text-blue-700 transition-colors transform hover:scale-110 duration-300" aria-label="facebook">
                                                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                                                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                                                </svg>
                                            </a>
                                            <a href="#" className="text-blue-400 hover:text-blue-500 transition-colors transform hover:scale-110 duration-300" aria-label="twitter">
                                                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                                                    <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z" />
                                                </svg>
                                            </a>
                                            <a href="#" className="text-pink-600 hover:text-pink-700 transition-colors transform hover:scale-110 duration-300" aria-label="instagram">
                                                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                                                    <path d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.067.06 1.407.06 4.123v.08c0 2.643-.012 2.987-.06 4.043-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.067.048-1.407.06-4.123.06h-.08c-2.643 0-2.987-.012-4.043-.06-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.047-1.024-.06-1.379-.06-3.808v-.63c0-2.43.013-2.784.06-3.808.049-1.064.218-1.791.465-2.427a4.902 4.902 0 011.153-1.772A4.902 4.902 0 015.45 2.525c.636-.247 1.363-.416 2.427-.465C8.901 2.013 9.256 2 11.685 2h.63zm-.081 1.802h-.468c-2.456 0-2.784.011-3.807.058-.975.045-1.504.207-1.857.344-.467.182-.8.398-1.15.748-.35.35-.566.683-.748 1.15-.137.353-.3.882-.344 1.857-.047 1.023-.058 1.351-.058 3.807v.468c0 2.456.011 2.784.058 3.807.045.975.207 1.504.344 1.857.182.466.399.8.748 1.15.35.35.683.566 1.15.748.353.137.882.3 1.857.344 1.054.048 1.37.058 4.041.058h.08c2.597 0 2.917-.01 3.96-.058.976-.045 1.505-.207 1.858-.344.466-.182.8-.398 1.15-.748.35-.35.566-.683.748-1.15.137-.353.3-.882.344-1.857.048-1.055.058-1.37.058-4.041v-.08c0-2.597-.01-2.917-.058-3.96-.045-.976-.207-1.505-.344-1.858a3.097 3.097 0 00-.748-1.15 3.098 3.098 0 00-1.15-.748c-.353-.137-.882-.3-1.857-.344-1.023-.047-1.351-.058-3.807-.058zM12 6.865a5.135 5.135 0 110 10.27 5.135 5.135 0 010-10.27zm0 1.802a3.333 3.333 0 100 6.666 3.333 3.333 0 000-6.666zm5.338-3.205a1.2 1.2 0 110 2.4 1.2 1.2 0 010-2.4z" />
                                                </svg>
                                            </a>
                                            <a href="#" className="text-blue-700 hover:text-blue-800 transition-colors transform hover:scale-110 duration-300" aria-label="linkedin">
                                                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                                                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                                                </svg>
                                            </a>
                                        </motion.div>
                                    </div>
                                </motion.div>


                                <motion.div
                                    variants={{
                                        visible: { opacity: 1, y: 0 },
                                        hidden: { opacity: 0, y: 75 },
                                    }}
                                    initial="hidden"
                                    animate="visible"
                                    transition={{ duration: 0.75, delay: 0.25 }}
                                    className="w-full px-4 lg:w-1/2 xl:w-5/12"
                                >
                                    <div className="relative rounded-lg bg-white p-8 shadow-lg sm:p-12">
                                        <form>
                                            <motion.div
                                                variants={{
                                                    visible: { opacity: 1, x: 0 },
                                                    hidden: { opacity: 0, x: 75 },
                                                }}
                                                initial="hidden"
                                                animate="visible"
                                                transition={{ duration: 0.50, delay: 0.50 }}
                                                className="mb-6"
                                            >
                                                <input
                                                    type="text"
                                                    placeholder={t('contact.form.namePlaceholder')}
                                                    className="text-body-color border-[f0f0f0] focus:border-blue-500 w-full rounded border py-3 px-[14px] text-base outline-none focus-visible:shadow-none"
                                                />
                                            </motion.div>

                                            <motion.div
                                                variants={{
                                                    visible: { opacity: 1, x: 0 },
                                                    hidden: { opacity: 0, x: 75 },
                                                }}
                                                initial="hidden"
                                                animate="visible"
                                                transition={{ duration: 0.50, delay: 0.75 }}
                                                className="mb-6"
                                            >
                                                <input
                                                    type="email"
                                                    placeholder={t('contact.form.emailPlaceholder')}
                                                    className="text-body-color border-[f0f0f0] focus:border-blue-500 w-full rounded border py-3 px-[14px] text-base outline-none focus-visible:shadow-none"
                                                />
                                            </motion.div>
                                            <motion.div
                                                variants={{
                                                    visible: { opacity: 1, x: 0 },
                                                    hidden: { opacity: 0, x: 75 },
                                                }}
                                                initial="hidden"
                                                animate="visible"
                                                transition={{ duration: 0.50, delay: 0.75 }}
                                                className="mb-6"
                                            >
                                                <input
                                                    type="text"
                                                    placeholder={t('contact.form.phonePlaceholder')}
                                                    className="text-body-color border-[f0f0f0] focus:border-blue-500 w-full rounded border py-3 px-[14px] text-base outline-none focus-visible:shadow-none"
                                                />
                                            </motion.div>
                                            <motion.div
                                                variants={{
                                                    visible: { opacity: 1, x: 0 },
                                                    hidden: { opacity: 0, x: 75 },
                                                }}
                                                initial="hidden"
                                                animate="visible"
                                                transition={{ duration: 0.50, delay: 1 }}
                                                className="mb-6"
                                            >
                                                <textarea
                                                    rows={6}
                                                    placeholder={t('contact.form.messagePlaceholder')}
                                                    className="text-body-color border-[f0f0f0] focus:border-blue-500 w-full resize-none rounded border py-3 px-[14px] text-base outline-none focus-visible:shadow-none"
                                                ></textarea>
                                            </motion.div>
                                            <motion.div
                                                variants={{
                                                    visible: { opacity: 1, x: 0 },
                                                    hidden: { opacity: 0, x: 75 },
                                                }}
                                                initial="hidden"
                                                animate="visible"
                                                transition={{ duration: 0.50, delay: 1.25 }}
                                            >
                                                <button
                                                    type="submit"
                                                    className="bg-blue-500 border-blue-500 w-full rounded border p-3 text-white transition hover:bg-opacity-90"
                                                >
                                                    {t('contact.form.sendButton')}
                                                </button>
                                            </motion.div>
                                        </form>

                                    </div>
                                </motion.div>
                            </div>
                        </div>
                    </section>
                </div>

                {/* Decorative Elements */}
                <div className="w-full flex justify-center my-10">
                    <div className="w-[70%] h-[2px] bg-gradient-to-r from-transparent via-blue-500 to-transparent"></div>
                </div>

                {/* Additional Info Section */}
                <motion.div
                    ref={ref}
                    variants={{
                        visible: { opacity: 1, y: 0 },
                        hidden: { opacity: 0, y: 75 },
                    }}
                    initial="hidden"
                    animate={mainControlls}
                    transition={{ duration: 0.50, delay: 0.25 }}
                    className="max-w-6xl mx-auto px-4 pb-20"
                >
                    <div className="grid md:grid-cols-3 gap-8">
                        <div className="bg-white rounded-lg p-6 shadow-lg hover:shadow-xl transition-shadow duration-300">
                            <div className="text-blue-500 mb-4">
                                <svg className="w-12 h-12 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>
                            </div>
                            <h3 className="text-xl font-bold text-center mb-2">{t('contact.card.hoursTitle')}</h3>
                            <p className="text-gray-600 text-center">{t('contact.card.hoursWeek')}</p>
                            <p className="text-gray-600 text-center">{t('contact.card.hoursSat')}</p>
                        </div>

                        <div className="bg-white rounded-lg p-6 shadow-lg hover:shadow-xl transition-shadow duration-300">
                            <div className="text-blue-500 mb-4">
                                <svg className="w-12 h-12 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
                                </svg>
                            </div>
                            <h3 className="text-xl font-bold text-center mb-2">{t('contact.card.quickTitle')}</h3>
                            <p className="text-gray-600 text-center">{t('contact.card.quickLine1')}</p>
                            <p className="text-gray-600 text-center">{t('contact.card.quickLine2')}</p>
                        </div>

                        <div className="bg-white rounded-lg p-6 shadow-lg hover:shadow-xl transition-shadow duration-300">
                            <div className="text-blue-500 mb-4">
                                <svg className="w-12 h-12 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>
                            </div>
                            <h3 className="text-xl font-bold text-center mb-2">{t('contact.card.supportTitle')}</h3>
                            <p className="text-gray-600 text-center">{t('contact.card.supportLine1')}</p>
                            <p className="text-gray-600 text-center">{t('contact.card.supportLine2')}</p>
                        </div>
                    </div>
                </motion.div>
            </div>
            <Footer />
        </>
    );
};

export default Contact;
