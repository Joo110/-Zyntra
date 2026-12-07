import { useEffect, useRef } from "react";
import { MdVerified } from "react-icons/md";
import { useAnimation, useInView, motion } from "framer-motion";
import { useTranslation } from "react-i18next";

const Review = () => {
  const { t } = useTranslation();
  const { innerWidth: Width } = window;
  const ref = useRef();
  const isInView = useInView(ref);
  const mainControlls = useAnimation();
  
  useEffect(() => {
    if (isInView) {
      mainControlls.start("visible");
    }
  }, [isInView]);

  return (
    <div className="overflow-x-hidden max-w-screen font-poppins">
      <section className="">
        {Width < 631 ? (
          <>
            <div className="container px-6 py-12 mx-auto">
              <div className="grid items-center gap-4 xl:grid-cols-5">
                <div className="max-w-2xl mx-auto rounded shadow-md bg-white p-6 my-8 space-y-4 text-center xl:col-span-2 xl:text-left">
                  <h2 className="text-4xl font-bold text-blue-500">
                    {t("review.title")}
                  </h2>
                  <p className="text-black">
                    {t("review.description")}
                  </p>
                </div>
                <div className="p-6 xl:col-span-3">
                  <div className="grid gap-4 md:grid-cols-2">
                    <div className="grid content-center gap-4">
                      <div className="p-6 rounded shadow-md bg-white">
                        <p>
                          {t("review.ecommerce_text")}
                        </p>
                        <div className="flex items-center mt-4 space-x-4">
                       
                          <div>
                            <p className="text-md font-semibold">{t("review.ecommerce_name")}</p>
                            <p className="text-sm text-gray-400">{t("review.ecommerce_role")}</p>
                          </div>
                          <div className="flex">
                            <MdVerified
                              size={Width < 631 ? 35 : 40}
                              className="text-blue-500 ml-2"
                            />
                          </div>
                        </div>
                      </div>
                      <div className="p-6 rounded shadow-md bg-white">
                        <p>
                          {t("review.pharmacy_text_mobile")}
                        </p>
                        <div className="flex items-center mt-4 space-x-4">
                       
                          <div>
                            <p className="text-md font-semibold">
                              {t("review.pharmacy_name")}
                            </p>
                            <p className="text-sm dark:text-gray-400">
                              {t("review.pharmacy_role_full")}
                            </p>
                          </div>
                          <div className="flex">
                            <MdVerified
                              size={Width < 631 ? 35 : 40}
                              className="text-blue-500 ml-2"
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="grid content-center gap-4">
                      <div className="p-6 rounded shadow-md bg-white">
                        <p>
                          {t("review.restaurant_text_mobile")}
                        </p>
                        <div className="flex items-center mt-4 space-x-4">
                     
                          <div>
                            <p className="text-md font-semibold">
                              {t("review.restaurant_name")}
                            </p>
                            <p className="text-sm dark:text-gray-400">{t("review.restaurant_role")}</p>
                          </div>
                          <div className="flex">
                            <MdVerified
                              size={Width < 631 ? 35 : 40}
                              className="text-blue-500 ml-2"
                            />
                          </div>
                        </div>
                      </div>
                      <div className="p-6 rounded shadow-md bg-white">
                        <p>
                          {t("review.tutoring_text")}
                        </p>
                        <div className="flex items-center mt-4 space-x-4">
                      
                          <div>
                            <p className="text-md font-semibold">
                              {t("review.tutoring_name")}
                            </p>
                            <p className="text-sm dark:text-gray-400">{t("review.tutoring_role_full")}</p>
                          </div>
                          <div className="flex">
                            <MdVerified
                              size={Width < 631 ? 35 : 40}
                              className="text-blue-500 ml-2"
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </>
        ) : (
          <>
            <div className="container px-6 py-12 mx-auto">
              <div className="grid items-center gap-4 xl:grid-cols-5">
                <motion.div
                  ref={ref}
                  variants={{
                    hidden: { opacity: 0 },
                    visible: { opacity: 1 },
                  }}
                  initial="hidden"
                  animate={mainControlls}
                  transition={{ duration: 0.5, delay: 0.25 }}
                  className="max-w-2xl mx-auto rounded shadow-md bg-white p-6 my-8  space-y-4 text-center xl:col-span-2 xl:text-left"
                >
                  <h2 className="text-4xl font-bold text-blue-500">
                    {t("review.title")}
                  </h2>
                  <p className="text-gray-500">
                    {t("review.description")}
                  </p>
                </motion.div>
                <div className="p-6 xl:col-span-3">
                  <div className="grid gap-4 md:grid-cols-2">

                    <div className="grid content-center gap-4">
                      <motion.div
                        ref={ref}
                        variants={{
                          hidden: { opacity: 0, x: -75, y: -45 },
                          visible: { opacity: 1, x: 0, y: 0 },
                        }}
                        initial="hidden"
                        animate={mainControlls}
                        transition={{ duration: 0.6, delay: 0.15 }}
                        className="p-6 rounded-lg shadow-lg bg-white mt-6"
                      >
                        <p>
                          {t("review.ecommerce_text")}
                        </p>
                        <div className="flex justify-between items-center mt-4 space-x-4">
                          <div className="flex">
                        
                            <div className="flex-col ml-4">
                              <p className="text-lg font-semibold block">
                                {t("review.ecommerce_name")}
                              </p>
                              <p className="text-sm text-gray-400 block">
                                {t("review.ecommerce_role")}
                              </p>
                            </div>
                          </div>

                          <div className="flex">
                            <MdVerified
                              size={Width < 631 ? 35 : 40}
                              className="text-blue-500 ml-2"
                            />
                          </div>
                        </div>
                      </motion.div>
                      <motion.div
                        ref={ref}
                        variants={{
                          hidden: { opacity: 0, x: -75, y: 45 },
                          visible: { opacity: 1, x: 0, y: 0 },
                        }}
                        initial="hidden"
                        animate={mainControlls}
                        transition={{ duration: 0.6, delay: 0.35 }}
                        className="p-6 rounded-lg shadow-lg bg-white "
                      >
                        <p>
                          {t("review.restaurant_text_desktop")}
                        </p>
                        <div className="flex items-center justify-between mt-4 space-x-4">
                          <div className="flex">
                         
                            <div className="flex-col sm:ml-2 ">
                              <p className="text-lg font-semibold block">
                                {t("review.restaurant_name")}
                              </p>
                              <p className="text-sm text-gray-400 block">
                                {t("review.restaurant_role")}
                              </p>
                            </div>
                          </div>
                          <div className="flex">
                            <MdVerified
                              size={Width < 631 ? 35 : 40}
                              className="text-blue-500 ml-2"
                            />
                          </div>
                        </div>
                      </motion.div>
                    </div>

                    <div className="grid content-center gap-4">
                      <motion.div
                        ref={ref}
                        variants={{
                          hidden: { opacity: 0, x: 75, y: -45 },
                          visible: { opacity: 1, x: 0, y: 0 },
                        }}
                        initial="hidden"
                        animate={mainControlls}
                        transition={{ duration: 0.7, delay: 0.55 }}
                        className="p-6 rounded-lg shadow-lg bg-white"
                      >
                        <p>
                          {t("review.pharmacy_text_desktop")}
                        </p>
                        <div className="flex justify-between items-center mt-2 space-x-4">
                          <div className="flex">
                      
                            <div className="flex-col ml-4">
                              <p className="text-lg font-semibold block">
                                {t("review.pharmacy_name")}
                              </p>
                              <p className="text-sm text-gray-400 block">
                                {t("review.pharmacy_role_short")}
                              </p>
                            </div>
                          </div>
                          <div className="flex">
                            <MdVerified
                              size={Width < 631 ? 35 : 40}
                              className="text-blue-500 ml-2"
                            />
                          </div>
                        </div>
                      </motion.div>
                      <motion.div
                        ref={ref}
                        variants={{
                          hidden: { opacity: 0, x: 75, y: 45 },
                          visible: { opacity: 1, x: 0, y: 0 },
                        }}
                        initial="hidden"
                        animate={mainControlls}
                        transition={{ duration: 0.8, delay: 0.75 }}
                        className="p-6 rounded-lg shadow-lg bg-white"
                      >
                        <p>
                          {t("review.tutoring_text")}
                        </p>
                        <div className="flex justify-between items-center mt-4 space-x-4">
                          <div className="flex">
                        
                            <div className="flex-col ml-4">
                              <p className="text-lg font-semibold block">
                                {t("review.tutoring_name")}
                              </p>
                              <p className="text-sm text-gray-400 block">
                                {t("review.tutoring_role_short")}
                              </p>
                            </div>
                          </div>
                          <div className="flex">
                            <MdVerified
                              size={Width < 631 ? 35 : 40}
                              className="text-blue-500 ml-2"
                            />
                          </div>
                        </div>
                      </motion.div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </>
        )}
      </section>
    </div>
  );
};

export default Review;
