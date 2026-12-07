import { useEffect, useRef } from "react";
import Navbar from "../Navbar";
import { FcOrgUnit } from "react-icons/fc";
import { FcBullish } from "react-icons/fc";
import { FcBarChart } from "react-icons/fc";
import { FcSerialTasks } from "react-icons/fc";
import { FcMindMap } from "react-icons/fc";
import { FcFlowChart } from "react-icons/fc";
import { FcLinux } from "react-icons/fc";
import { FcSettings } from "react-icons/fc";
import { FcDataSheet } from "react-icons/fc";
import map from "../images/map.png";
import mapbg from "../images/map-bg.png";
import Features from "../Features";
import Footer from "../Footer";
import { useAnimation, useInView, motion } from "framer-motion";
import { useTranslation } from 'react-i18next';

/* eslint-disable no-unused-vars */
/* eslint-disable react/no-unknown-property */
/* eslint-disable */
const Services = () => {
  const { t, i18n } = useTranslation();

  useEffect(() => {
    document.title = `SabMedia | ${t('services.pageTitle')}`;
    document.documentElement.dir = i18n.language === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = i18n.language;
  }, [i18n.language, t]);

  const { innerWidth: width, innerHeight: height } = window;
  const ref = useRef(null);
  const ref2 = useRef(null);
  const isInView = useInView(ref);
  const isInView2 = useInView(ref2);

  const mainControlls = useAnimation();
  const mainControlls2 = useAnimation();

  useEffect(() => {
    if (isInView) {
      mainControlls.start("visible");
    }
  }, [isInView, mainControlls]);

  useEffect(() => {
    if (isInView2) {
      mainControlls2.start("visible");
    }
  }, [isInView2, mainControlls2]);

  /* automatically scroll to the top of the page */
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <Navbar />
      <div className="bg-gradient-to-br from-blue-100">
        {/* Web Development Services Section */}
        <section className="pt-20 pb-12 lg:pt-[120px] lg:pb-[90px]">
          <div className="container mx-auto px-10">
            <motion.div
              variants={{
                visible: { opacity: 1, y: 0 },
                hidden: { opacity: 0, y: 75 },
              }}
              initial="hidden"
              animate="visible"
              transition={{ duration: 1, delay: 0.25 }}
              className="flex flex-wrap -mx-4"
            >
              <div className="w-full px-4">
                <div className="mx-auto mb-12 max-w-[510px] text-center lg:mb-20">
                  <span className="block mb-2 text-lg font-semibold text-gray-500">
                    {t('services.hero.subtitle')}
                  </span>
                  <h2 className="mb-4 text-3xl font-bold text-blue-500 sm:text-4xl md:text-[40px]">
                    {t('services.hero.title')}
                  </h2>
                  <p className="text-lg text-gray-500">
                    {t('services.hero.description')}
                  </p>
                </div>
              </div>
            </motion.div>
            <motion.div
              variants={{
                visible: { opacity: 1, x: 0 },
                hidden: { opacity: 0, x: 75 },
              }}
              initial="hidden"
              animate="visible"
              transition={{ duration: 1, delay: 0.25 }}
              className="flex flex-wrap -mx-4"
            >
              <ServiceCard
                title={t('services.web.card1.title')}
                details={t('services.web.card1.details')}
                icon={<FcBarChart style={{ fontSize: "7rem" }} />}
              />
              <ServiceCard
                title={t('services.web.card2.title')}
                details={t('services.web.card2.details')}
                icon={<FcSerialTasks style={{ fontSize: "7rem" }} />}
              />
              <ServiceCard
                title={t('services.web.card3.title')}
                details={t('services.web.card3.details')}
                icon={<FcMindMap style={{ fontSize: "7rem" }} />}
              />
            </motion.div>
            <motion.div
              variants={{
                visible: { opacity: 1, x: 0 },
                hidden: { opacity: 0, x: -75 },
              }}
              initial="hidden"
              animate="visible"
              transition={{ duration: 1, delay: 0.25 }}
              className="flex flex-wrap -mx-4"
            >
              <ServiceCard
                title={t('services.web.card4.title')}
                details={t('services.web.card4.details')}
                icon={<FcBullish style={{ fontSize: "7rem" }} />}
              />
              <ServiceCard
                title={t('services.web.card5.title')}
                details={t('services.web.card5.details')}
                icon={<FcOrgUnit style={{ fontSize: "7rem" }} />}
              />
              <ServiceCard
                title={t('services.web.card6.title')}
                details={t('services.web.card6.details')}
                icon={<FcFlowChart style={{ fontSize: "7rem" }} />}
              />
            </motion.div>
          </div>
        </section>

        {/* Desktop Application Services Section */}
        <section className="pt-12 pb-12 lg:pt-[90px] lg:pb-[90px] bg-gradient-to-br from-blue-50">
          <div className="container mx-auto px-10">
            <motion.div
              ref={ref2}
              variants={{
                visible: { opacity: 1, y: 0 },
                hidden: { opacity: 0, y: 75 },
              }}
              initial="hidden"
              animate={mainControlls2}
              transition={{ duration: 1, delay: 0.25 }}
              className="flex flex-wrap -mx-4"
            >
              <div className="w-full px-4">
                <div className="mx-auto mb-12 max-w-[510px] text-center lg:mb-20">
                  <span className="block mb-2 text-lg font-semibold text-gray-500">
                    {t('services.desktop.subtitle')}
                  </span>
                  <h2 className="mb-4 text-3xl font-bold text-blue-500 sm:text-4xl md:text-[40px]">
                    {t('services.desktop.title')}
                  </h2>
                  <p className="text-lg text-gray-500">
                    {t('services.desktop.description')}
                  </p>
                </div>
              </div>
            </motion.div>
            <motion.div
              ref={ref2}
              variants={{
                visible: { opacity: 1, x: 0 },
                hidden: { opacity: 0, x: 75 },
              }}
              initial="hidden"
              animate={mainControlls2}
              transition={{ duration: 1, delay: 0.35 }}
              className="flex flex-wrap -mx-4"
            >
              <ServiceCard
                title={t('services.desktop.card1.title')}
                details={t('services.desktop.card1.details')}
                icon={<FcLinux style={{ fontSize: "7rem" }} />}
              />
              <ServiceCard
                title={t('services.desktop.card2.title')}
                details={t('services.desktop.card2.details')}
                icon={<FcDataSheet style={{ fontSize: "7rem" }} />}
              />
              <ServiceCard
                title={t('services.desktop.card3.title')}
                details={t('services.desktop.card3.details')}
                icon={<FcBarChart style={{ fontSize: "7rem" }} />}
              />
            </motion.div>
            <motion.div
              ref={ref2}
              variants={{
                visible: { opacity: 1, x: 0 },
                hidden: { opacity: 0, x: -75 },
              }}
              initial="hidden"
              animate={mainControlls2}
              transition={{ duration: 1, delay: 0.45 }}
              className="flex flex-wrap -mx-4"
            >
              <ServiceCard
                title={t('services.desktop.card4.title')}
                details={t('services.desktop.card4.details')}
                icon={<FcSettings style={{ fontSize: "7rem" }} />}
              />
              <ServiceCard
                title={t('services.desktop.card5.title')}
                details={t('services.desktop.card5.details')}
                icon={<FcMindMap style={{ fontSize: "7rem" }} />}
              />
              <ServiceCard
                title={t('services.desktop.card6.title')}
                details={t('services.desktop.card6.details')}
                icon={<FcFlowChart style={{ fontSize: "7rem" }} />}
              />
            </motion.div>
          </div>
        </section>

        <Features />
        <div className="xl:px-20 px-6 py-20 xl:mx-auto xl:container">
          <div className="mx-auto mb-12 text-center lg:mb-20">
            <span className="block mb-2 text-lg font-semibold text-gray-500"></span>
            <h2 className="mb-4 text-3xl font-bold text-blue-500 sm:text-4xl md:text-[40px]">
              {t('services.more.titleLine1')}
              <br className="md:block hidden" />
              {t('services.more.titleLine2')}
            </h2>
            <p className="text-lg text-gray-500">
              {t('services.more.description')}
            </p>
          </div>
          <div className="md:mt-14 mt-4 relative sm:flex items-center justify-center">
            <img
              src={map}
              alt={t('services.mapAlt')}
              className="w-full xl:h-full h-80 sm:block hidden"
            />
            <img
              src={mapbg}
              alt={t('services.mapAltMobile')}
              className="sm:hidden -mt-10 block w-full h-96  absolute z-0"
            />
            <motion.div
              ref={ref}
              variants={{
                visible: { opacity: 1, x: 0 },
                hidden: { opacity: 0, x: -75 },
              }}
              initial="hidden"
              animate={mainControlls}
              transition={{ duration: 1, delay: 0.25 }}
              className="shadow-lg xl:p-6 p-4 sm:w-auto w-full bg-white sm:absolute relative z-0  mt-4 left-0 xl:ml-56 sm:ml-12 xl:-mt-40 sm:-mt-12"
            >
              <p className="text-3xl font-semibold text-gray-800">{t('services.stats.companiesNumber')}</p>
              <p className="text-base leading-4 xl:mt-4 mt-2 text-gray-600">
                {t('services.stats.companiesLabel')}
              </p>
            </motion.div>
            <motion.div
              ref={ref}
              variants={{
                visible: { opacity: 1, y: 0 },
                hidden: { opacity: 0, y: 75 },
              }}
              initial="hidden"
              animate={mainControlls}
              transition={{ duration: 1, delay: 0.25 }}
              className="shadow-lg xl:p-6 p-4 sm:w-auto w-full bg-white sm:absolute relative z-0 sm:mt-0 mt-4 xl:mt-80  xl:-ml-0 sm:-ml-12"
            >
              <p className="text-3xl font-semibold text-gray-800">{t('services.stats.performanceNumber')}</p>
              <p className="text-base leading-4 xl:mt-4 mt-2 text-gray-600">
                {t('services.stats.performanceLabel')}
              </p>
            </motion.div>
            <motion.div
              ref={ref}
              variants={{
                visible: { opacity: 1, x: 0 },
                hidden: { opacity: 0, x: 75 },
              }}
              initial="hidden"
              animate={mainControlls}
              transition={{ duration: 1, delay: 0.25 }}
              className="shadow-lg xl:p-6 p-4 sm:w-auto w-full bg-white sm:absolute relative z-0 md:mt-0 sm:-mt-5 mt-4 right-0 xl:mr-56 sm:mr-24"
            >
              <p className="text-3xl font-semibold text-gray-800">{t('services.stats.repeatNumber')}</p>
              <p className="text-base leading-4 xl:mt-4 mt-2 text-gray-600">
                {t('services.stats.repeatLabel')}
              </p>
            </motion.div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
};
export default Services;
const ServiceCard = ({ icon, title, details }: any) => {
  return (
    <>
      <div className="w-full px-4 md:w-1/2 lg:w-1/3">
        <div className="mb-8 rounded-[20px] bg-white p-10 shadow-md cursor-pointer hover:shadow-lg  hover:-translate-y-4 transition ease-in-out duration-300 md:px-7 xl:px-10">
          <div
            className={`mb-8 flex h-[80px] w-[80px] p-0 items-center justify-center`}
          >
            {icon}
          </div>
          <h4 className="mb-3 text-xl font-semibold text-dark">{title}</h4>
          <p className="text-body-color max-words">{details}</p>
        </div>
      </div>
    </>
  );
};
