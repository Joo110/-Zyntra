import { useEffect, useRef } from "react";
import { BsFillCheckCircleFill } from "react-icons/bs";
import { FcBarChart, FcMindMap, FcFlowChart, FcLinux } from "react-icons/fc";
import { MdComputer, MdDesktopWindows } from "react-icons/md";
import { useAnimation, useInView, motion } from "framer-motion";
import { useTranslation } from "react-i18next";

const Prices = () => {
  const { t } = useTranslation();
  const ref = useRef();
  const ref2 = useRef();
  const isInView = useInView(ref);
  const isInView2 = useInView(ref2);
  const mainControlls = useAnimation();
  const mainControlls2 = useAnimation();

  useEffect(() => {
    if (isInView) {
      mainControlls.start("visible");
    }
  }, [isInView]);

  useEffect(() => {
    if (isInView2) {
      mainControlls2.start("visible");
    }
  }, [isInView2]);

  const handleWhatsAppContact = () => {
    const phoneNumber = "201096472454";
    const message = encodeURIComponent(t("prices.whatsapp_inquiry_message"));
    window.open(`https://wa.me/${phoneNumber}?text=${message}`, "_blank");
  };

  /* eslint-disable no-unused-vars */
  /* eslint-disable react/no-unknown-property */
  /* eslint-disable */

  return (
    <div className="max-w-screen overflow-x-hidden font-poppins">
      {/* Web Development Packages Section */}
      <div className="w-full py-[10rem] px-4 -mt-28">
        <div className="mx-auto mb-12 text-center lg:mb-20">
          <h2 className="mb-4 text-3xl font-bold text-blue-500 sm:text-4xl md:text-[40px]">
            {t("prices.our_web_development_packages")}
          </h2>
          <p className="text-lg text-gray-500">{t("prices.discover_the_package_text")}</p>
        </div>

        <div className="max-w-[1240px] mx-auto grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <motion.div
            ref={ref}
            variants={{
              hidden: { opacity: 0, y: 75 },
              visible: { opacity: 1, y: 0 },
            }}
            initial="hidden"
            animate={mainControlls}
            transition={{ duration: 0.5, delay: 0.25 }}
          >
            <Card
              image={<FcBarChart style={{ fontSize: "5rem" }} />}
              Package={t("prices.basic_package")}
              Price={t("prices.price_basic")}
              Feature1={t("prices.modern_website_design")}
              Feature2={t("prices.mobile_responsiveness")}
              Feature3={t("prices.basic_seo_optimization")}
              Feature4={t("prices.contact_form_integration")}
              Feature5={t("prices.technical_support")}
              Feature6={t("prices.regular_updates")}
              iconColor1={"text-blue-500"}
              iconColor2={"text-blue-500"}
              iconColor3={"text-blue-500"}
              iconColor4={"text-blue-500"}
              iconColor5={"text-blue-500"}
              iconColor6={"text-blue-300"}
              buttonBg={"bg-gray-300"}
              hoverBgButton={"hover:bg-gray-400"}
              buttonText={t("prices.contact_support")}
              onContactClick={handleWhatsAppContact}
            />
          </motion.div>

          <motion.div
            ref={ref}
            variants={{
              hidden: { opacity: 0, y: 75 },
              visible: { opacity: 1, y: 0 },
            }}
            initial="hidden"
            animate={mainControlls}
            transition={{ duration: 0.5, delay: 0.45 }}
          >
            <Card
              image={<FcMindMap style={{ fontSize: "5rem" }} />}
              Package={t("prices.standard_package")}
              Price={t("prices.price_standard")}
              Feature1={t("prices.custom_web_development")}
              Feature2={t("prices.advanced_seo_optimization")}
              Feature3={t("prices.ecommerce_integration")}
              Feature4={t("prices.content_management_system")}
              Feature5={t("prices.analytics_setup")}
              Feature6={t("prices.regular_updates")}
              iconColor1={"text-blue-500"}
              iconColor2={"text-blue-500"}
              iconColor3={"text-blue-500"}
              iconColor4={"text-blue-500"}
              iconColor5={"text-blue-500"}
              iconColor6={"text-blue-500"}
              buttonBg={"bg-blue-500"}
              hoverBgButton={"hover:bg-blue-600"}
              buttonTextColor={"text-white"}
              standOutBg={"border-2 border-blue-500 shadow-2xl"}
              marginMiddle={"md:scale-105"}
              buttonText={t("prices.contact_support")}
              onContactClick={handleWhatsAppContact}
            />
          </motion.div>

          <motion.div
            ref={ref}
            variants={{
              hidden: { opacity: 0, y: 75 },
              visible: { opacity: 1, y: 0 },
            }}
            initial="hidden"
            animate={mainControlls}
            transition={{ duration: 0.5, delay: 0.65 }}
          >
            <Card
              image={<FcFlowChart style={{ fontSize: "5rem" }} />}
              Package={t("prices.enterprise_package")}
              Price={t("prices.price_enterprise")}
              Feature1={t("prices.bespoke_web_solutions")}
              Feature2={t("prices.seo_content_strategy")}
              Feature3={t("prices.ecommerce_development")}
              Feature4={t("prices.crm_integration")}
              Feature5={t("prices.performance_monitoring")}
              Feature6={t("prices.ongoing_innovation")}
              iconColor1={"text-blue-500"}
              iconColor2={"text-blue-500"}
              iconColor3={"text-blue-500"}
              iconColor4={"text-blue-500"}
              iconColor5={"text-blue-500"}
              iconColor6={"text-blue-500"}
              buttonBg={"bg-gray-300"}
              hoverBgButton={"hover:bg-gray-400"}
              buttonText={t("prices.contact_support")}
              onContactClick={handleWhatsAppContact}
            />
          </motion.div>
        </div>
      </div>

      {/* Desktop Applications Section */}
      <div className="w-full py-[8rem] px-4 bg-gradient-to-b from-gray-50 to-white">
        <div className="mx-auto mb-12 text-center lg:mb-20">
          <h2 className="mb-4 text-3xl font-bold text-blue-500 sm:text-4xl md:text-[40px]">
            {t("prices.our_desktop_application_packages")}
          </h2>
          <p className="text-lg text-gray-500">{t("prices.desktop_desc")}</p>
        </div>

        <div className="max-w-[1240px] mx-auto grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <motion.div
            ref={ref2}
            variants={{
              hidden: { opacity: 0, y: 75 },
              visible: { opacity: 1, y: 0 },
            }}
            initial="hidden"
            animate={mainControlls2}
            transition={{ duration: 0.5, delay: 0.25 }}
          >
            <Card
              image={<MdComputer style={{ fontSize: "5rem", color: "#3b82f6" }} />}
              Package={t("prices.starter_desktop")}
              Price={t("prices.price_starter_desktop")}
              Feature1={t("prices.windows_application")}
              Feature2={t("prices.user_friendly_interface")}
              Feature3={t("prices.local_database")}
              Feature4={t("prices.basic_reporting")}
              Feature5={t("prices.installation_support")}
              Feature6={t("prices.three_months_support")}
              iconColor1={"text-blue-500"}
              iconColor2={"text-blue-500"}
              iconColor3={"text-blue-500"}
              iconColor4={"text-blue-500"}
              iconColor5={"text-blue-500"}
              iconColor6={"text-blue-300"}
              buttonBg={"bg-gray-300"}
              hoverBgButton={"hover:bg-gray-400"}
              buttonText={t("prices.contact_support")}
              onContactClick={handleWhatsAppContact}
            />
          </motion.div>

          <motion.div
            ref={ref2}
            variants={{
              hidden: { opacity: 0, y: 75 },
              visible: { opacity: 1, y: 0 },
            }}
            initial="hidden"
            animate={mainControlls2}
            transition={{ duration: 0.5, delay: 0.45 }}
          >
            <Card
              image={<MdDesktopWindows style={{ fontSize: "5rem", color: "#3b82f6" }} />}
              Package={t("prices.professional_desktop")}
              Price={t("prices.price_professional_desktop")}
              Feature1={t("prices.cross_platform_support")}
              Feature2={t("prices.advanced_features")}
              Feature3={t("prices.network_capabilities")}
              Feature4={t("prices.custom_reports")}
              Feature5={t("prices.data_security")}
              Feature6={t("prices.six_months_support")}
              iconColor1={"text-blue-500"}
              iconColor2={"text-blue-500"}
              iconColor3={"text-blue-500"}
              iconColor4={"text-blue-500"}
              iconColor5={"text-blue-500"}
              iconColor6={"text-blue-500"}
              buttonBg={"bg-blue-500"}
              hoverBgButton={"hover:bg-blue-600"}
              buttonTextColor={"text-white"}
              standOutBg={"border-2 border-blue-500 shadow-2xl"}
              marginMiddle={"md:scale-105"}
              buttonText={t("prices.contact_support")}
              onContactClick={handleWhatsAppContact}
            />
          </motion.div>

          <motion.div
            ref={ref2}
            variants={{
              hidden: { opacity: 0, y: 75 },
              visible: { opacity: 1, y: 0 },
            }}
            initial="hidden"
            animate={mainControlls2}
            transition={{ duration: 0.5, delay: 0.65 }}
          >
            <Card
              image={<FcLinux style={{ fontSize: "5rem" }} />}
              Package={t("prices.enterprise_desktop")}
              Price={t("prices.price_enterprise_desktop")}
              Feature1={t("prices.multi_platform_solution")}
              Feature2={t("prices.advanced_integration")}
              Feature3={t("prices.cloud_sync")}
              Feature4={t("prices.role_based_access")}
              Feature5={t("prices.real_time_analytics")}
              Feature6={t("prices.twelve_months_support")}
              iconColor1={"text-blue-500"}
              iconColor2={"text-blue-500"}
              iconColor3={"text-blue-500"}
              iconColor4={"text-blue-500"}
              iconColor5={"text-blue-500"}
              iconColor6={"text-blue-500"}
              buttonBg={"bg-gray-300"}
              hoverBgButton={"hover:bg-gray-400"}
              buttonText={t("prices.contact_support")}
              onContactClick={handleWhatsAppContact}
            />
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Prices;

/* Card Component */
const Card = ({
  standOutBg,
  marginMiddle,
  Package,
  Price,
  image,
  Feature1,
  Feature2,
  Feature3,
  Feature4,
  Feature5,
  Feature6,
  iconColor1,
  iconColor2,
  iconColor3,
  iconColor4,
  iconColor5,
  iconColor6,
  buttonBg,
  buttonText,
  buttonTextColor,
  hoverBgButton,
  onContactClick,
}) => {
  return (
    <div
      className={`w-full shadow-xl flex flex-col p-4 my-4 bg-white ${standOutBg} ${marginMiddle} rounded-lg hover:scale-105 duration-300`}
    >
      <div className="w-20 mx-auto mt-0">{image}</div>
      <h2 className="text-2xl font-bold text-center">{Package}</h2>
      <p className="py-2 mx-8 mb-6 -mt-2 flex justify-center text-3xl font-bold">{Price}</p>
      <div className="text-center font-medium">
        <p className="py-2 border-b mx-8 flex justify-between">
          {Feature1}
          <BsFillCheckCircleFill className={`ml-2 my-auto ${iconColor1}`} />
        </p>
        <p className="py-2 border-b mx-8 flex justify-between">
          {Feature2}
          <BsFillCheckCircleFill className={`ml-2 my-auto ${iconColor2}`} />
        </p>
        <p className="py-2 border-b mx-8 flex justify-between">
          {Feature3}
          <BsFillCheckCircleFill className={`ml-2 my-auto ${iconColor3}`} />
        </p>
        <p className="py-2 border-b mx-8 flex justify-between">
          {Feature4}
          <BsFillCheckCircleFill className={`ml-2 my-auto ${iconColor4}`} />
        </p>
        <p className="py-2 border-b mx-8 flex justify-between">
          {Feature5}
          <BsFillCheckCircleFill className={`ml-2 my-auto ${iconColor5}`} />
        </p>
        <p className="py-2 mx-8 flex justify-between">
          {Feature6}
          <BsFillCheckCircleFill className={`ml-2 my-auto ${iconColor6}`} />
        </p>
      </div>
      <button
        onClick={onContactClick}
        className={`justify-center flex mx-auto w-[200px] ${buttonBg} ${hoverBgButton} ${buttonTextColor} rounded-md font-medium my-6 py-3 transition-all duration-300`}
      >
        {buttonText}
      </button>
    </div>
  );
};
