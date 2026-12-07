import { useEffect, useRef } from "react";
import { FcGenealogy } from "react-icons/fc";
import { FcMindMap } from "react-icons/fc";
import { FcPositiveDynamic } from "react-icons/fc";
import { FcComboChart } from "react-icons/fc";
import { FcLineChart } from "react-icons/fc";
import { FcRadarPlot } from "react-icons/fc";
import image1 from "./images/Features/fb11.jpg";
import image2 from "./images/Features/fb22.jpg";
import { useAnimation, useInView, motion } from "framer-motion";
import { useTranslation } from "react-i18next";
/* eslint-disable no-unused-vars */
/* eslint-disable react/no-unknown-property */
/* eslint-disable */

const Features = () => {
  const { t, i18n } = useTranslation();

  const { innerWidth: width, innerHeight: height } = window;

  // container ref — لاحظ التغيير هنا
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { once: true, amount: 0.2 });

  const mainControlls = useAnimation();

  useEffect(() => {
    if (isInView) {
      mainControlls.start("visible");
    }
  }, [isInView, mainControlls]);

  useEffect(() => {
    // optional: keep html dir/lang consistent (لازم موجود في صفحات أخرى لو بتستخدمه)
    // document.documentElement.dir = i18n.language === 'ar' ? 'rtl' : 'ltr';
    // document.documentElement.lang = i18n.language;
  }, [i18n.language]);

  return (
    <>
      <div className="w-[70%] h-[2px] bg-gradient-to-r from-blue-500 to-blue-200"></div>
      <div className="max-w-screen overflow-x-hidden font-poppins ">
        {/* features section */}
        {width < 631 ? (
          <>
            <section className=" text-gray-700">
              {/* bind the ref to the container so we observe when this block enters viewport */}
              <div
                ref={containerRef}
                className="container max-w-xl p-6 py-12 mx-auto space-y-24 lg:px-8 lg:max-w-7xl"
              >
                <div className="mx-auto mb-12 text-center">
                  <h2 className="mb-4 text-3xl font-bold text-blue-500 sm:text-4xl md:text-[40px]">
                    {t("features.hero.title")}
                  </h2>
                  <p className="text-lg text-gray-500">
                    {t("features.hero.description")}
                  </p>
                </div>

                <div className="grid lg:gap-8 lg:grid-cols-2 lg:items-center">
                  <div>
                    <h3 className="text-2xl font-bold tracking-tight sm:text-3xl text-blue-500">
                      {t("features.section1.title")}
                    </h3>
                    <p className="mt-3 text-lg ">
                      {t("features.section1.description")}
                    </p>
                    <div className="mt-12 space-y-12">
                      <div className="flex">
                        <div className="flex-shrink-0">
                          <div className="flex items-center justify-center w-12 h-12 rounded-md dark:text-gray-900">
                            <FcGenealogy size={"4rem"} />
                          </div>
                        </div>
                        <div className="ml-4">
                          <h4 className="text-lg font-medium leading-6 text-blue-700">
                            {t("features.section1.item1.title")}
                          </h4>
                          <p className="mt-2 ">
                            {t("features.section1.item1.description")}
                          </p>
                        </div>
                      </div>
                      <div className="flex">
                        <div className="flex-shrink-0">
                          <div className="flex items-center justify-center w-12 h-12 rounded-md  dark:text-gray-900">
                            <FcMindMap size={"4rem"} />
                          </div>
                        </div>
                        <div className="ml-4">
                          <h4 className="text-lg font-medium leading-6 text-blue-700">
                            {t("features.section1.item2.title")}
                          </h4>
                          <p className="mt-2 ">
                            {t("features.section1.item2.description")}
                          </p>
                        </div>
                      </div>
                      <div className="flex">
                        <div className="flex-shrink-0">
                          <div className="flex items-center justify-center w-12 h-12 rounded-md  dark:text-gray-900">
                            <FcComboChart size={"4rem"} />
                          </div>
                        </div>
                        <div className="ml-4">
                          <h4 className="text-lg font-medium leading-6 text-blue-700">
                            {t("features.section1.item3.title")}
                          </h4>
                          <p className="mt-2 ">
                            {t("features.section1.item3.description")}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div>
                    <div aria-hidden="true" className="mt-10 lg:mt-0">
                      <img
                        src={image1}
                        alt={t("features.image1Alt")}
                        className="taos:translate-x-[200px] taos:opacity-0 hover:-translate-y-2 transition ease-in-out duration-300 hover:drop-shadow-xl mx-auto rounded-lg shadow-lg dark:bg-gray-500"
                      />
                    </div>
                  </div>
                </div>
                <div>
                  <div className="grid lg:gap-8 lg:grid-cols-2 lg:items-center">
                    <div className="lg:col-start-2">
                      <h3 className="text-2xl font-bold tracking-tight sm:text-3xl text-blue-500">
                        {t("features.section2.title")}
                      </h3>
                      <p className="mt-3 text-lg ">
                        {t("features.section2.description")}
                      </p>
                      <div className="mt-12 space-y-12">
                        <div className="flex">
                          <div className="flex-shrink-0">
                            <div className="flex items-center justify-center w-12 h-12 rounded-md  dark:text-gray-900">
                              <FcPositiveDynamic size={"4rem"} />
                            </div>
                          </div>
                          <div className="ml-4">
                            <h4 className="text-lg font-medium leading-6 text-blue-700">
                              {t("features.section2.item1.title")}
                            </h4>
                            <p className="mt-2 ">
                              {t("features.section2.item1.description")}
                            </p>
                          </div>
                        </div>
                        <div className="flex">
                          <div className="flex-shrink-0">
                            <div className="flex items-center justify-center w-12 h-12 rounded-md  dark:text-gray-900">
                              <FcLineChart size={"4rem"} />
                            </div>
                          </div>
                          <div className="ml-4">
                            <h4 className="text-lg font-medium leading-6  text-blue-700">
                              {t("features.section2.item2.title")}
                            </h4>
                            <p className="mt-2 ">
                              {t("features.section2.item2.description")}
                            </p>
                          </div>
                        </div>
                        <div className="flex">
                          <div className="flex-shrink-0">
                            <div className="flex items-center justify-center w-12 h-12 rounded-md  dark:text-gray-900">
                              <FcRadarPlot size={"4rem"} />
                            </div>
                          </div>
                          <div className="ml-4">
                            <h4 className="text-lg font-medium leading-6 text-blue-700">
                              {t("features.section2.item3.title")}
                            </h4>
                            <p className="mt-2 ">
                              {t("features.section2.item3.description")}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="mt-10 lg:mt-0 lg:col-start-1 lg:row-start-1">
                      <img
                        src={image2}
                        alt={t("features.image2Alt")}
                        className="taos:translate-x-[200px] taos:opacity-0 hover:-translate-y-2 transition ease-in-out duration-300 hover:drop-shadow-xl mx-auto rounded-lg shadow-lg dark:bg-gray-500"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </section>
          </>
        ) : (
          <>
            <section className=" text-gray-700 gap-8">
              {/* bind the ref here as well for desktop block */}
              <div
                ref={containerRef}
                className="container max-w-xl p-6 py-12 mx-auto space-y-24 lg:px-8 lg:max-w-7xl"
              >
                <div className="mx-auto mb-12 text-center lg:mb-20">
                  <h2 className="mb-4 text-3xl font-bold text-blue-500 sm:text-4xl md:text-[40px]">
                    {t("features.desktop.hero.title")}
                  </h2>
                  <p className="text-lg text-gray-500">
                    {t("features.desktop.hero.description")}
                  </p>
                </div>

                <div className="grid lg:gap-8 lg:grid-cols-2 lg:items-center">
                  <div>
                    <h3 className="text-2xl font-bold tracking-tight sm:text-3xl text-blue-500">
                      {t("features.desktop.section1.title")}
                    </h3>
                    <p className="mt-3 text-lg ">
                      {t("features.desktop.section1.description")}
                    </p>
                    <div className="mt-12 space-y-12 ">
                      <motion.div
                        variants={{
                          hidden: { opacity: 0, y: 75 },
                          visible: { opacity: 1, y: 0 },
                        }}
                        initial="hidden"
                        animate={mainControlls}
                        transition={{ duration: 0.5, delay: 0.15 }}
                        className="flex"
                      >
                        <div className="flex-shrink-0">
                          <div className="flex items-center justify-center w-16 h-12 rounded-md  dark:text-gray-900">
                            <FcGenealogy size={"4rem"} />
                          </div>
                        </div>
                        <div className="ml-4">
                          <h4 className="text-lg font-medium leading-6 text-blue-700">
                            {t("features.desktop.section1.item1.title")}
                          </h4>
                          <p className="mt-2 ">
                            {t("features.desktop.section1.item1.description")}
                          </p>
                        </div>
                      </motion.div>
                      <motion.div
                        variants={{
                          hidden: { opacity: 0, y: 75 },
                          visible: { opacity: 1, y: 0 },
                        }}
                        initial="hidden"
                        animate={mainControlls}
                        transition={{ duration: 0.5, delay: 0.35 }}
                        className="flex"
                      >
                        <div className="flex-shrink-0">
                          <div className="flex items-center justify-center w-16 h-12 rounded-md  dark:text-gray-900">
                            <FcMindMap size={"4rem"} />
                          </div>
                        </div>
                        <div className="ml-4">
                          <h4 className="text-lg font-medium leading-6 text-blue-700">
                            {t("features.desktop.section1.item2.title")}
                          </h4>
                          <p className="mt-2 ">
                            {t("features.desktop.section1.item2.description")}
                          </p>
                        </div>
                      </motion.div>
                      <motion.div
                        variants={{
                          hidden: { opacity: 0, y: 75 },
                          visible: { opacity: 1, y: 0 },
                        }}
                        initial="hidden"
                        animate={mainControlls}
                        transition={{ duration: 0.5, delay: 0.55 }}
                        className="flex"
                      >
                        <div className="flex-shrink-0">
                          <div className="flex items-center justify-center w-16 h-12 rounded-md  dark:text-gray-900">
                            <FcComboChart size={"4rem"} />
                          </div>
                        </div>
                        <div className="ml-4">
                          <h4 className="text-lg font-medium leading-6 text-blue-700">
                            {t("features.desktop.section1.item3.title")}
                          </h4>
                          <p className="mt-2 ">
                            {t("features.desktop.section1.item3.description")}
                          </p>
                        </div>
                      </motion.div>
                    </div>
                  </div>
                  <div>
                    <motion.div
                      variants={{
                        hidden: { opacity: 0, x: 75 },
                        visible: { opacity: 1, x: 0 },
                      }}
                      initial="hidden"
                      animate={mainControlls}
                      transition={{ duration: 0.5, delay: 0.25 }}
                      aria-hidden="true"
                      className="mt-10 lg:mt-0"
                    >
                      <img
                        src={image1}
                        alt={t("features.image1Alt")}
                        className="taos:translate-x-[200px] taos:opacity-0 hover:-translate-y-2 transition ease-in-out duration-300 hover:drop-shadow-xl mx-auto rounded-lg shadow-lg dark:bg-gray-500"
                      />
                    </motion.div>
                  </div>
                </div>
                <div>
                  <div className="grid lg:gap-8 lg:grid-cols-2 lg:items-center">
                    <div className="lg:col-start-2">
                      <h3 className="text-2xl font-bold tracking-tight sm:text-3xl text-blue-500">
                        {t("features.desktop.section2.title")}
                      </h3>
                      <p className="mt-3 text-lg ">
                        {t("features.desktop.section2.description")}
                      </p>
                      <div className="mt-12 space-y-12">
                        <motion.div
                          variants={{
                            hidden: { opacity: 0, y: -75 },
                            visible: { opacity: 1, y: 0 },
                          }}
                          initial="hidden"
                          animate={mainControlls}
                          transition={{ duration: 0.5, delay: 0.15 }}
                          className="flex"
                        >
                          <div className="flex-shrink-0">
                            <div className="flex items-center justify-center w-16 h-12 rounded-md  dark:text-gray-900">
                              <FcPositiveDynamic size={"4rem"} />
                            </div>
                          </div>
                          <div className="ml-4">
                            <h4 className="text-lg font-medium leading-6 text-blue-700">
                              {t("features.desktop.section2.item1.title")}
                            </h4>
                            <p className="mt-2 ">
                              {t("features.desktop.section2.item1.description")}
                            </p>
                          </div>
                        </motion.div>
                        <motion.div
                          variants={{
                            hidden: { opacity: 0, y: -75 },
                            visible: { opacity: 1, y: 0 },
                          }}
                          initial="hidden"
                          animate={mainControlls}
                          transition={{ duration: 0.5, delay: 0.35 }}
                          className="flex"
                        >
                          <div className="flex-shrink-0">
                            <div className="flex items-center justify-center w-16 h-12 rounded-md  dark:text-gray-900">
                              <FcLineChart size={"4rem"} />
                            </div>
                          </div>
                          <div className="ml-4">
                            <h4 className="text-lg font-medium leading-6 text-blue-700">
                              {t("features.desktop.section2.item2.title")}
                            </h4>
                            <p className="mt-2 ">
                              {t("features.desktop.section2.item2.description")}
                            </p>
                          </div>
                        </motion.div>
                        <motion.div
                          variants={{
                            hidden: { opacity: 0, y: -75 },
                            visible: { opacity: 1, y: 0 },
                          }}
                          initial="hidden"
                          animate={mainControlls}
                          transition={{ duration: 0.5, delay: 0.55 }}
                          className="flex"
                        >
                          <div className="flex-shrink-0">
                            <div className="flex items-center justify-center w-16 h-12 rounded-md  dark:text-gray-900">
                              <FcRadarPlot size={"4rem"} />
                            </div>
                          </div>
                          <div className="ml-4">
                            <h4 className="text-lg font-medium leading-6 text-blue-700">
                              {t("features.desktop.section2.item3.title")}
                            </h4>
                            <p className="mt-2 ">
                              {t("features.desktop.section2.item3.description")}
                            </p>
                          </div>
                        </motion.div>
                      </div>
                    </div>
                    <motion.div
                      variants={{
                        hidden: { opacity: 0, x: -75 },
                        visible: { opacity: 1, x: 0 },
                      }}
                      initial="hidden"
                      animate={mainControlls}
                      transition={{ duration: 0.5, delay: 0.15 }}
                      className="mt-10 lg:mt-0 lg:col-start-1 lg:row-start-1"
                    >
                      <img
                        src={image2}
                        alt={t("features.image2Alt")}
                        className="taos:translate-x-[200px] taos:opacity-0 hover:-translate-y-2 transition ease-in-out duration-300 hover:drop-shadow-xl mx-auto rounded-lg shadow-lg dark:bg-gray-500"
                      />
                    </motion.div>
                  </div>
                </div>
              </div>
            </section>
          </>
        )}

        {/* end */}
      </div>
      <div className="flex justify-end ml-[30%] w-[70%] h-[2px] bg-gradient-to-r from-blue-200 to-blue-500"></div>
    </>
  );
};

export default Features;
