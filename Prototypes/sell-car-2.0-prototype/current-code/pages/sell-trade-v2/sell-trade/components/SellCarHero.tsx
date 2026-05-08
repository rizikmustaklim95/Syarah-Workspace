import React from "react";
import useHelpers from "@hooks/useHelpers";
import useIsMobile from "@hooks/useIsMobile";
import {useCMS} from "@hooks/useCMS";
import {URL_SELL_TRADE_FORM_v2} from "@/pages/sell-trade-v2/sell-trade/constants";
import {trackEvents} from "@/common/events/events";
import {getPlatformInfo} from "@/utils/GlobalJavascriptFunction";
import useCheckABFlag from "@hooks/useCheckABFlag";

interface ImageData {
  id: number;
  documentId: string;
  url: string;
  caption: string;
}

interface CTAData {
  id: number;
  url: string;
  text: string;
}

interface SellCarHeroData {
  __component: string;
  id: number;
  label1: string;
  label2: string;
  label3: string | null;
  bg_color: string | null;
  image_loading_behavior: string;
  image: ImageData;
  image_mobile?: ImageData;
  cta: CTAData;
}

interface SellCarHeroProps {
  data: SellCarHeroData;
}

const SellCarHero: React.FC<SellCarHeroProps> = ({ data }) => {
  const { navigateTo } = useHelpers();
  const isMobile = useIsMobile();
  const { imageUrl: getCMSImageUrl } = useCMS();
  const isABTestEnabled = useCheckABFlag("AB_SELL_MY_CAR_V3");

  const handleCTAClick = () => {
      trackEvents("sell_car_form_landing", {
          platform: getPlatformInfo(),
          "referral_location":"main_banner",
          version: isABTestEnabled && "3"
      });
    navigateTo(URL_SELL_TRADE_FORM_v2);
  };

  // Use mobile image if available and on mobile, otherwise use desktop image
  const imagePath =
    isMobile && data.image_mobile ? data.image_mobile : data.image;

  return (
    <div id="sell-car-hero-section" className="relative w-full p-4 md:p-4 mt-4">
      {/* Background Image */}
      <img
        id="sell-car-hero-background-image"
        src={getCMSImageUrl(imagePath)}
        alt="Hero Background"
        className="w-full max-h-[800px] object-cover rounded-xl md:rounded-3xl"
        loading={data.image_loading_behavior === "eager" ? "eager" : "lazy"}
      />

      {/* Content Overlay - Positioned absolutely on top of the image */}
      <div id="sell-car-hero-content-overlay" className="absolute inset-0 flex items-start md:items-center justify-center md:justify-start pt-[45px] md:pt-0 px-4 md:px-8 z-10">
        <div id="sell-car-hero-content-wrapper" className=" w-full mx-auto flex items-start md:items-center justify-center md:justify-start">
          {/* Content Box - Top on mobile, Right-aligned on desktop */}
          <div id="sell-car-hero-content-box" className="md:mx-32 flex flex-col items-center md:items-start text-center md:text-start">
            {/* Title */}
            <h1 id="sell-car-hero-title" className="text-primary-new text-[26px] md:text-5xl font-bold mb-4 md:mb-6 whitespace-pre-line max-w-[600px]">
              {(() => {
                const firstDotIndex = data.label1.indexOf(".");

                if (firstDotIndex === -1) {
                  return data.label1;
                }

                const firstLine = data.label1.substring(0, firstDotIndex + 1);
                const secondLine = data.label1
                  .substring(firstDotIndex + 1)
                  .trim();

                return (
                  <>
                    <span id="sell-car-hero-title-line-1" className={"block mb-4"}>{firstLine}</span>
                    <span id="sell-car-hero-title-line-2">{secondLine}</span>
                  </>
                );
              })()}
            </h1>

            {/* Subtitle */}
            {data.label2 && (
              <p id="sell-car-hero-subtitle" className="text-[16px] md:text-2xl font-semibold text-gray-700 mt-4 mb-6 md:mb-10 max-w-[500px] leading-7">
                {data.label2}
              </p>
            )}

            {/* CTA Button */}
            <button
              id="sell-car-hero-cta-button"
              onClick={handleCTAClick}
              className="cursor-pointer bg-primary-new outline-none border-none text-white font-bold text-base md:text-[18px] px-8 md:px-12 py-3 md:py-4 rounded-xl  transition-all duration-300 transform hover:scale-105"
            >
              {data.cta.text}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SellCarHero;
