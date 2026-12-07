import { useEffect } from "react";
import Navbar from "../Navbar";
import Footer from "../Footer";
import { motion } from "framer-motion";
import { FaGlobe, FaShoppingCart, FaChartLine, FaUsers, FaWarehouse } from "react-icons/fa";
import { MdDashboard, MdInventory, MdPointOfSale, MdSchool } from "react-icons/md";

/* eslint-disable no-unused-vars */
/* eslint-disable react/no-unknown-property */
/* eslint-disable */
import { useTranslation } from 'react-i18next';

const Projects = () => {
  const { t, i18n } = useTranslation();

  useEffect(() => {
    document.title = `SabMedia | ${t('projects.pageTitle')}`;
    document.documentElement.dir = i18n.language === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = i18n.language;
  }, [i18n.language, t]);

  /* automatically scroll to the top of the page */
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <Navbar />
      <section className="pt-20 pb-10 lg:pt-[120px] lg:pb-20 bg-gradient-to-br from-blue-100">
        <div className="container mx-auto px-4">
          <motion.div
            variants={{
              visible: { opacity: 1, y: 0 },
              hidden: { opacity: 0, y: -75 },
            }}
            initial="hidden"
            animate="visible"
            transition={{ duration: 0.75, delay: 0.25 }}
            className="-mx-4 flex flex-wrap justify-center"
          >
            <div className="w-full px-4">
              <div className="mx-auto mb-12 text-center lg:mb-20">
                <h2 className="mb-4 text-3xl font-bold text-blue-500 sm:text-4xl md:text-[40px]">
                  {t('projects.hero.heading')}
                </h2>
                <p className="text-lg text-gray-500">
                  {t('projects.hero.description')}
                </p>
              </div>
            </div>
          </motion.div>

          {/* Web Projects Section */}
          <div className="mb-16">
            <motion.h3
              variants={{
                visible: { opacity: 1, x: 0 },
                hidden: { opacity: 0, x: -75 },
              }}
              initial="hidden"
              animate="visible"
              transition={{ duration: 0.75, delay: 0.3 }}
              className="text-2xl font-bold text-blue-600 mb-8 text-center"
            >
              {t('projects.web.heading')}
            </motion.h3>
            <div className="-mx-4 flex flex-wrap">
              <motion.div
                variants={{
                  visible: { opacity: 1, y: 0 },
                  hidden: { opacity: 0, y: 75 },
                }}
                initial="hidden"
                animate="visible"
                transition={{ duration: 0.75, delay: 0.2 }}
                className="w-full px-4 md:w-1/2 lg:w-1/3"
              >
                <ProjectCard
                  icon={<FaShoppingCart className="text-6xl text-blue-500" />}
                  type={t('projects.web.project1.type')}
                  title={t('projects.web.project1.title')}
                  description={t('projects.web.project1.description')}
                  technologies={t('projects.web.project1.technologies')}
                  client={t('projects.web.project1.client')}
                  badge={t('projects.web.project1.badge')}
                />
              </motion.div>

              <motion.div
                variants={{
                  visible: { opacity: 1, y: 0 },
                  hidden: { opacity: 0, y: 75 },
                }}
                initial="hidden"
                animate="visible"
                transition={{ duration: 0.75, delay: 0.4 }}
                className="w-full px-4 md:w-1/2 lg:w-1/3"
              >
                <ProjectCard
                  icon={<FaUsers className="text-6xl text-blue-500" />}
                  type={t('projects.web.project2.type')}
                  title={t('projects.web.project2.title')}
                  description={t('projects.web.project2.description')}
                  technologies={t('projects.web.project2.technologies')}
                  client={t('projects.web.project2.client')}
                  badge={t('projects.web.project2.badge')}
                />
              </motion.div>

              <motion.div
                variants={{
                  visible: { opacity: 1, y: 0 },
                  hidden: { opacity: 0, y: 75 },
                }}
                initial="hidden"
                animate="visible"
                transition={{ duration: 0.75, delay: 0.6 }}
                className="w-full px-4 md:w-1/2 lg:w-1/3"
              >
                <ProjectCard
                  icon={<MdDashboard className="text-6xl text-blue-500" />}
                  type={t('projects.web.project3.type')}
                  title={t('projects.web.project3.title')}
                  description={t('projects.web.project3.description')}
                  technologies={t('projects.web.project3.technologies')}
                  client={t('projects.web.project3.client')}
                  badge={t('projects.web.project3.badge')}
                />
              </motion.div>

              <motion.div
                variants={{
                  visible: { opacity: 1, y: 0 },
                  hidden: { opacity: 0, y: 75 },
                }}
                initial="hidden"
                animate="visible"
                transition={{ duration: 0.75, delay: 0.8 }}
                className="w-full px-4 md:w-1/2 lg:w-1/3"
              >
                <ProjectCard
                  icon={<MdSchool className="text-6xl text-blue-500" />}
                  type={t('projects.web.project4.type')}
                  title={t('projects.web.project4.title')}
                  description={t('projects.web.project4.description')}
                  technologies={t('projects.web.project4.technologies')}
                  client={t('projects.web.project4.client')}
                  badge={t('projects.web.project4.badge')}
                />
              </motion.div>

              <motion.div
                variants={{
                  visible: { opacity: 1, y: 0 },
                  hidden: { opacity: 0, y: 75 },
                }}
                initial="hidden"
                animate="visible"
                transition={{ duration: 0.75, delay: 1.0 }}
                className="w-full px-4 md:w-1/2 lg:w-1/3"
              >
                <ProjectCard
                  icon={<FaGlobe className="text-6xl text-blue-500" />}
                  type={t('projects.web.project5.type')}
                  title={t('projects.web.project5.title')}
                  description={t('projects.web.project5.description')}
                  technologies={t('projects.web.project5.technologies')}
                  client={t('projects.web.project5.client')}
                  badge={t('projects.web.project5.badge')}
                />
              </motion.div>

              <motion.div
                variants={{
                  visible: { opacity: 1, y: 0 },
                  hidden: { opacity: 0, y: 75 },
                }}
                initial="hidden"
                animate="visible"
                transition={{ duration: 0.75, delay: 1.2 }}
                className="w-full px-4 md:w-1/2 lg:w-1/3"
              >
                <ProjectCard
                  icon={<FaChartLine className="text-6xl text-blue-500" />}
                  type={t('projects.web.project6.type')}
                  title={t('projects.web.project6.title')}
                  description={t('projects.web.project6.description')}
                  technologies={t('projects.web.project6.technologies')}
                  client={t('projects.web.project6.client')}
                  badge={t('projects.web.project6.badge')}
                />
              </motion.div>
            </div>
          </div>

          {/* Desktop Projects Section */}
          <div className="mb-16">
            <motion.h3
              variants={{
                visible: { opacity: 1, x: 0 },
                hidden: { opacity: 0, x: 75 },
              }}
              initial="hidden"
              animate="visible"
              transition={{ duration: 0.75, delay: 0.3 }}
              className="text-2xl font-bold text-blue-600 mb-8 text-center"
            >
              {t('projects.desktop.heading')}
            </motion.h3>
            <div className="-mx-4 flex flex-wrap">
              <motion.div
                variants={{
                  visible: { opacity: 1, y: 0 },
                  hidden: { opacity: 0, y: 75 },
                }}
                initial="hidden"
                animate="visible"
                transition={{ duration: 0.75, delay: 0.2 }}
                className="w-full px-4 md:w-1/2 lg:w-1/3"
              >
                <ProjectCard
                  icon={<MdInventory className="text-6xl text-green-500" />}
                  type={t('projects.desktop.project1.type')}
                  title={t('projects.desktop.project1.title')}
                  description={t('projects.desktop.project1.description')}
                  technologies={t('projects.desktop.project1.technologies')}
                  client={t('projects.desktop.project1.client')}
                  badge={t('projects.desktop.project1.badge')}
                  isDesktop={true}
                />
              </motion.div>

              <motion.div
                variants={{
                  visible: { opacity: 1, y: 0 },
                  hidden: { opacity: 0, y: 75 },
                }}
                initial="hidden"
                animate="visible"
                transition={{ duration: 0.75, delay: 0.4 }}
                className="w-full px-4 md:w-1/2 lg:w-1/3"
              >
                <ProjectCard
                  icon={<MdPointOfSale className="text-6xl text-green-500" />}
                  type={t('projects.desktop.project2.type')}
                  title={t('projects.desktop.project2.title')}
                  description={t('projects.desktop.project2.description')}
                  technologies={t('projects.desktop.project2.technologies')}
                  client={t('projects.desktop.project2.client')}
                  badge={t('projects.desktop.project2.badge')}
                  isDesktop={true}
                />
              </motion.div>

              <motion.div
                variants={{
                  visible: { opacity: 1, y: 0 },
                  hidden: { opacity: 0, y: 75 },
                }}
                initial="hidden"
                animate="visible"
                transition={{ duration: 0.75, delay: 0.6 }}
                className="w-full px-4 md:w-1/2 lg:w-1/3"
              >
                <ProjectCard
                  icon={<FaWarehouse className="text-6xl text-green-500" />}
                  type={t('projects.desktop.project3.type')}
                  title={t('projects.desktop.project3.title')}
                  description={t('projects.desktop.project3.description')}
                  technologies={t('projects.desktop.project3.technologies')}
                  client={t('projects.desktop.project3.client')}
                  badge={t('projects.desktop.project3.badge')}
                  isDesktop={true}
                />
              </motion.div>

              <motion.div
                variants={{
                  visible: { opacity: 1, y: 0 },
                  hidden: { opacity: 0, y: 75 },
                }}
                initial="hidden"
                animate="visible"
                transition={{ duration: 0.75, delay: 0.8 }}
                className="w-full px-4 md:w-1/2 lg:w-1/3"
              >
                <ProjectCard
                  icon={<MdSchool className="text-6xl text-green-500" />}
                  type={t('projects.desktop.project4.type')}
                  title={t('projects.desktop.project4.title')}
                  description={t('projects.desktop.project4.description')}
                  technologies={t('projects.desktop.project4.technologies')}
                  client={t('projects.desktop.project4.client')}
                  badge={t('projects.desktop.project4.badge')}
                  isDesktop={true}
                />
              </motion.div>

              <motion.div
                variants={{
                  visible: { opacity: 1, y: 0 },
                  hidden: { opacity: 0, y: 75 },
                }}
                initial="hidden"
                animate="visible"
                transition={{ duration: 0.75, delay: 1.0 }}
                className="w-full px-4 md:w-1/2 lg:w-1/3"
              >
                <ProjectCard
                  icon={<FaChartLine className="text-6xl text-green-500" />}
                  type={t('projects.desktop.project5.type')}
                  title={t('projects.desktop.project5.title')}
                  description={t('projects.desktop.project5.description')}
                  technologies={t('projects.desktop.project5.technologies')}
                  client={t('projects.desktop.project5.client')}
                  badge={t('projects.desktop.project5.badge')}
                  isDesktop={true}
                />
              </motion.div>

              <motion.div
                variants={{
                  visible: { opacity: 1, y: 0 },
                  hidden: { opacity: 0, y: 75 },
                }}
                initial="hidden"
                animate="visible"
                transition={{ duration: 0.75, delay: 1.2 }}
                className="w-full px-4 md:w-1/2 lg:w-1/3"
              >
                <ProjectCard
                  icon={<FaUsers className="text-6xl text-green-500" />}
                  type={t('projects.desktop.project6.type')}
                  title={t('projects.desktop.project6.title')}
                  description={t('projects.desktop.project6.description')}
                  technologies={t('projects.desktop.project6.technologies')}
                  client={t('projects.desktop.project6.client')}
                  badge={t('projects.desktop.project6.badge')}
                  isDesktop={true}
                />
              </motion.div>
            </div>
          </div>

          {/* Pagination */}
          <motion.div
            variants={{
              visible: { opacity: 1, y: 0 },
              hidden: { opacity: 0, y: 75 },
            }}
            initial="hidden"
            animate="visible"
            transition={{ duration: 0.75, delay: 0.8 }}
            className="flex justify-center space-x-1 dark:text-white mt-12"
          >
            <button
              title={t('projects.pagination.previous')}
              type="button"
              className="inline-flex items-center justify-center w-8 h-8 py-0 rounded-md shadow-md dark:bg-blue-500 hover:bg-blue-600 transition-colors"
            >
              <svg
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth="2"
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="w-4"
              >
                <polyline points="15 18 9 12 15 6"></polyline>
              </svg>
            </button>
            <button
              type="button"
              title={`${t('projects.pagination.page')} 1`}
              className="inline-flex items-center justify-center w-8 h-8 text-sm font-semibold rounded shadow-md dark:bg-blue-700 dark:text-white"
            >
              1
            </button>
            <button
              type="button"
              className="inline-flex items-center justify-center w-8 h-8 text-sm rounded shadow-md dark:bg-blue-500 hover:bg-blue-600 transition-colors"
              title={`${t('projects.pagination.page')} 2`}
            >
              2
            </button>
            <button
              title={t('projects.pagination.next')}
              type="button"
              className="inline-flex items-center justify-center w-8 h-8 py-0 rounded-md shadow-md dark:bg-blue-500 hover:bg-blue-600 transition-colors"
            >
              <svg
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth="2"
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="w-4"
              >
                <polyline points="9 18 15 12 9 6"></polyline>
              </svg>
            </button>
          </motion.div>
        </div>
      </section>
      <Footer />
    </>
  );
};

export default Projects;

const ProjectCard = ({ icon, type, title, description, technologies, client, badge, isDesktop }) => {
  const { t } = useTranslation();
  return (
    <div className="mx-auto mb-10 max-w-[370px]">
      <div className="mb-6 overflow-hidden rounded-lg bg-white p-8 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2">
        <div className="flex justify-center mb-6">{icon}</div>
        <div>
          <div className="flex items-center justify-between mb-4">
            <span className={`${isDesktop ? 'bg-green-500' : 'bg-blue-500'} inline-block rounded py-1 px-4 text-center text-xs font-semibold leading-loose text-white`}>
              {badge}
            </span>
            <span className="text-xs text-gray-500 font-medium">{type}</span>
          </div>

          <h3>
            <a
              href="javascript:void(0)"
              className="text-dark hover:text-blue-500 mb-3 inline-block text-xl font-bold sm:text-2xl lg:text-xl xl:text-2xl transition-colors"
            >
              {title}
            </a>
          </h3>

          <p className="text-gray-600 text-base mb-4 leading-relaxed">{description}</p>
          <div className="border-t pt-4">
            <p className="text-sm text-gray-500 mb-2">
              <span className="font-semibold text-gray-700">{t('projects.card.clientLabel')}</span> {client}
            </p>
            <p className="text-sm text-gray-500">
              <span className="font-semibold text-gray-700">{t('projects.card.technologiesLabel')}</span> {technologies}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
