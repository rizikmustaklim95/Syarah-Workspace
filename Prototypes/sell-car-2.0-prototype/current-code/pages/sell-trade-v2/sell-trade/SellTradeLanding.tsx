import { FC, useEffect, useState, useMemo } from "react";
import { useLang } from "@/common/Contexts/LanguageContext";
import { trackEvents } from "@/common/events/events";
import { getPlatformInfo } from "@/utils/GlobalJavascriptFunction";
import useHelpers from "@hooks/useHelpers";
import useBrandsData from "@hooks/useBrandsData";
import { ucWords } from "@/utils/stringHelpers";

import BenefitsComparison from "./components/BenefitsComparison";
import FAQSection from "./components/FAQSection";
import FinalCTASection from "./components/FinalCTASection";
import IndicatorsCards from "@/pages/sell-trade-v2/sell-trade/components/IndicatorsCards";
import CarsMakes from "@/pages/sell-trade-v2/sell-trade/components/CarsMakes/CarsMakes";
import SellCarSteps from "@/pages/sell-trade-v2/sell-trade/components/SellCarSteps";
import FlatBanner from "@/pages/sell-trade-v2/sell-trade/components/FlatBanner";
import CarSaleHeroSection from "@/pages/sell-trade-v2/sell-trade/components/CarSaleHeroSection";
import {useFullPageData} from "@/common/Contexts/FullPageContext";
import {URL_SELL_TRADE_FORM_v2, URL_SELL_TRADE_LANDING_v2} from "@/pages/sell-trade-v2/sell-trade/constants";
import arData from "@data/landing-pages/sell-trade-v3/ar.json";
import enData from "@data/landing-pages/sell-trade-v3/en.json";
import {useAuthActions, useSession} from "@/_MiniApps/auth/AuthContext";
import SellCarHero from "@/pages/sell-trade-v2/sell-trade/components/SellCarHero";
import useCheckABFlag from "@hooks/useCheckABFlag";

// API Response Interfaces
interface ApiComponent {
  __component: string;
  id: number;
  [key: string]: any;
}

interface SellTradeContentResponse {
  success: boolean;
  code: number;
  data: ApiComponent[];
  errors: any;
}

interface SellTradeLandingProps {
  initialData?: SellTradeContentResponse;
}


const SellTradeLanding: FC<SellTradeLandingProps> = ({ initialData }) => {
  const lang = useLang();
  const { navigateTo } = useHelpers();
  const fullPageData = useFullPageData();

  // Use fullPageData if available, otherwise fallback to static JSON data
  const fallbackData = useMemo(() => {
    return lang === "ar" ? arData : enData;
  }, [lang]);

  const contentData = fullPageData?.data || fallbackData?.contentSections;

  // Initialize with pre-filled data from URL params or default
  const [selectedMake, setSelectedMake] = useState(() => {
    if (typeof window !== "undefined") {
      const urlParams = new URLSearchParams(window.location.search);
      return urlParams.get("make") || "";
    }
    return "";
  });

  const [selectedModel, setSelectedModel] = useState(() => {
    if (typeof window !== "undefined") {
      const urlParams = new URLSearchParams(window.location.search);
      return urlParams.get("model") || "";
    }
    return "";
  });

  const [selectedTrim, setSelectedTrim] = useState(() => {
    if (typeof window !== "undefined") {
      const urlParams = new URLSearchParams(window.location.search);
      return urlParams.get("trim") || "";
    }
    return "";
  });

  const [selectedYear, setSelectedYear] = useState(() => {
    if (typeof window !== "undefined") {
      const urlParams = new URLSearchParams(window.location.search);
      return urlParams.get("year") || "";
    }
    return "";
  });

  const {
    makes,
    getExtensionsByModelId,
    getModelById,
  } = useBrandsData();

  // Transform data for components
  const carMakes = useMemo(
    () =>
      makes.map((make) => ({
        id: make.id,
        name: ucWords(make.name),
        logo: make.logo,
        seo_url: make.seo_url,
      })),
    [makes],
  );

  const carTrims = useMemo(() => {
    if (!selectedModel || !selectedMake) return [];
    const modelId = parseInt(selectedModel);
    const makeId = parseInt(selectedMake);
    return getExtensionsByModelId(modelId, makeId).map((trim) => ({
      id: trim.id,
      name: ucWords(trim.name),
    }));
  }, [selectedModel, selectedMake, getExtensionsByModelId]);

  // Get available years based on selected model
  const getYearsForModel = (modelId: string) => {
    if (!modelId) return [];

    const modelData = getModelById(parseInt(modelId));
    const currentYear = new Date().getFullYear();

    // For newer models (introduced after 2020), limit years from 2018
    // For older models, use full range from 2016
    const startYear = modelData && modelData.id > 1000 ? 2018 : 2016;

    return Array.from({ length: currentYear + 2 - startYear }, (v, i) =>
      (currentYear + 1 - i).toString(),
    );
  };

  const availableYears = useMemo(() => {
    return selectedModel ? getYearsForModel(selectedModel) : [];
  }, [selectedModel, getModelById]);


  useEffect(() => {
    // Track the landing page view for analytics
    trackEvents("enhanced_sell_trade_landing_view", {
      platform: getPlatformInfo(),
    });

    // Reset model and trim when make changes
    setSelectedModel("");
    setSelectedTrim("");
    setSelectedYear(""); // Also reset year when make changes
  }, [selectedMake]);

  useEffect(() => {
    // Reset year when model changes
    setSelectedYear("");
  }, [selectedModel]);
  const isABTestEnabled = useCheckABFlag("AB_SELL_MY_CAR_V3");

  const handleStartProcess = () => {
    const params: Record<string, string> = {};
    if (selectedMake) {
      params.make_id = selectedMake;
    }
    // Track the CTA click event
    trackEvents("sell_car_form_landing", {
      platform: getPlatformInfo(),
      referral_location:"bottom_cta",
        version: isABTestEnabled && "3"
    });
    // Navigate to the form page
    navigateTo(URL_SELL_TRADE_FORM_v2, params);
  };

  // Helper functions to extract components from API response
  const getComponentByType = (componentName: string, componentType?: string) => {
    if (!contentData || contentData.length === 0) return null;

    return contentData.find((comp) => {
      if (componentType) {
        return comp.__component === componentName && comp.component_type === componentType;
      }
      return comp.__component === componentName;
    });
  };

  // Extract data from API response or use fallback hardcoded data
  const sellCarHeroData = getComponentByType("sell-trade.sell-trade-hero");
  const carMakesData = getComponentByType("shared.placeholder", "car_makes_list");
  const sellCarStepsData = getComponentByType("shared.placeholder", "sell_trade_steps")
  const indicatorsData = getComponentByType("shared.placeholder", "indicators");
  const flatBannerData = getComponentByType("elements.image-responsive");
  const benefitsComparisonData = getComponentByType("shared.table-block");
  const faqData = getComponentByType("shared.faq-list");
  const finalCtaData = getComponentByType("shared.placeholder", "flow_entrypoint_cta");
    const { isLoggedIn } = useSession();
    const {isAuthInitialized} = useAuthActions();

    // Add delay to ensure auth state is fully stable before rendering
    const [isAuthReady, setIsAuthReady] = useState(false);

    useEffect(() => {
      if (isAuthInitialized()) {
        // Wait a brief moment for auth state to fully stabilize
        const timer = setTimeout(() => {
          setIsAuthReady(true);
        }, 100);
        return () => clearTimeout(timer);
      }
    }, [isAuthInitialized()]);


  return (
    <div id="sell-trade-landing-container" className="text-[#333] w-full overflow-x-hidden">
      {/* Show loading or content based on API state */}
        <>
          {sellCarHeroData && (
            !isAuthReady ? (
              // Render logged-out hero during SSR and before auth is ready,
              // ensuring H1 is present in the initial HTML response for SEO
              <SellCarHero  data={sellCarHeroData} />
            ) : isLoggedIn ? (
              <CarSaleHeroSection
                autoPlay={false}
                data={sellCarHeroData}
                autoPlayInterval={5000}
                onBookAppointment={(request_id) => navigateTo(URL_SELL_TRADE_FORM_v2, {request_id, landing_page: true})}
              />
            ) : (
              <SellCarHero id="sell-trade-landing-hero" data={sellCarHeroData} />
            )
          )}

            {/*"component_type": "car_makes_list",*/}
            <CarsMakes id="sell-trade-landing-cars-makes" />

          {/*"component_type": "sell_trade_steps",*/}
          {sellCarStepsData && <SellCarSteps id="sell-trade-landing-sell-car-steps" data={sellCarStepsData} />}

          {/*"component_type": "indicators",*/}
          {indicatorsData && <IndicatorsCards id="sell-trade-landing-indicators-cards" data={indicatorsData} />}

          {flatBannerData && (
            <div id="sell-trade-landing-flat-banner-container" className={"max-w-[1200px] mx-auto md:px-0 px-4 my-8 "}>
              <FlatBanner id="sell-trade-landing-flat-banner" data={flatBannerData} />
            </div>
          )}

          {/*"shared.table-block"*/}
          {benefitsComparisonData && <BenefitsComparison id="sell-trade-landing-benefits-comparison" data={benefitsComparisonData} />}

          {/*"__component": "shared.faq-list",*/}
          {faqData && <FAQSection id="sell-trade-landing-faq-section" data={faqData} />}

          {/*"component_type": "flow_entrypoint_cta",*/}
          <FinalCTASection
            id="sell-trade-landing-final-cta-section"
            selectedMake={selectedMake}
            selectedTrim={selectedTrim}
            selectedYear={selectedYear}
            onMakeChange={(makeId) => {
              setSelectedMake(makeId);
              setSelectedModel("");
              setSelectedTrim("");
            }}
            onTrimChange={setSelectedTrim}
            onYearChange={setSelectedYear}
            onStartProcess={handleStartProcess}
            carMakes={carMakes}
            carTrims={carTrims}
            carYears={availableYears}
            title={finalCtaData?.title ?? ""}
            subtitle={finalCtaData?.subtitle ?? ""}
            ctaLabel={finalCtaData?.payloads[0]?.cta?.[0]?.title}
          />
        </>

    </div>
  );
};

export default SellTradeLanding;
