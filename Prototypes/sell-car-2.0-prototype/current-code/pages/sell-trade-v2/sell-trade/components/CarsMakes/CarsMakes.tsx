import { FC, useState, useMemo } from "react";
import { useTranslation } from "@i18n";
import ProgressiveImage from "@componentsShared/ProgressiveImage";
import useHelpers from "@hooks/useHelpers";
import useIsMobile from "@hooks/useIsMobile";
import { twMerge } from "tailwind-merge";
import { URL_SELL_TRADE_FORM_v2 } from "@/pages/sell-trade-v2/sell-trade/constants";
import {trackEvents} from "@/common/events/events";
import {getPlatformInfo} from "@/utils/GlobalJavascriptFunction";
import { useLang } from "@/common/Contexts/LanguageContext";
import brandsTreeAr from "@data/lookups/brands_tree_ar.json";
import brandsTreeEn from "@data/lookups/brands_tree_en.json";
import useCheckABFlag from "@hooks/useCheckABFlag";

export interface CarMakePayload {
  id: string;
  name_ar: string;
  name_en: string;
  logo: string;
  searchable_text: string;
}

export interface CarMakesListPayload {
  __component: "shared.placeholder";
  id: number;
  component_type: "car_makes_list";
  title: string;
  subtitle: string;
  payloads: CarMakePayload[];
}

type IProps = {
  data?: CarMakesListPayload;
  selectedMakeId?: string | null;
  onSelectMake?: (makeId: string | null) => void;
  onShowMore?: () => void;
};

const CarsMakes: FC<IProps> = ({
  data,
  selectedMakeId,
  onSelectMake,
  onShowMore,
}) => {
  const { navigateTo } = useHelpers();
  const { tShort } =useTranslation()
  const { label } = useHelpers();
  const lang = useLang();
  const isMobile = useIsMobile();
  const isABTestEnabled = useCheckABFlag("AB_SELL_MY_CAR_V3");

    const [internalSelectedMakeId, setInternalSelectedMakeId] = useState<
    string | null
  >(null);

  // Get brands data from imported JSON files
  const brandsData = useMemo(() => {
    const data = lang === "ar" ? brandsTreeAr : brandsTreeEn;
    return data.makes.map((make: any) => ({
      id: String(make.id),
      name_ar: make.name,
      name_en: make.name,
      logo: make.logo,
      searchable_text: make.searchable_text,
    }));
  }, [lang]);

  const carMakes = data?.payloads || brandsData;

  // Use external state if provided, otherwise use internal state
  const currentSelectedMakeId =
    selectedMakeId !== undefined ? selectedMakeId : internalSelectedMakeId;
  const handleSelectMake = (makeId: string | null) => {
    trackEvents("sell_car_form_landing", {
      platform: getPlatformInfo(),
      "referral_location":"logo_icon",
       version: isABTestEnabled && "3"
    });
    navigateTo(URL_SELL_TRADE_FORM_v2, { make_id : makeId });
  };

  const initialMaxItems = isMobile ? 7 : 11;
  const initialMaxMakes = initialMaxItems; // Reserve last slot for "show more"

  const displayedMakes = carMakes.slice(0, initialMaxMakes);

  if (carMakes.length === 0) return null;

  const handleShowMoreClick = () => {
    trackEvents("sell_car_form_landing", {
      platform: getPlatformInfo(),
       "referral_location":"logo_icon",
        version: isABTestEnabled && "3"


    });
    navigateTo(URL_SELL_TRADE_FORM_v2);
  };



  return (
    <div
      id="car-makes-section"
      className={
        "mb-10 md:my-10 mx-4 md:mx-auto md:w-[70%] shadow-lg md:shadow-none rounded-xl border-[1px] border-solid border-[#D6DFE9]"
      }
    >
      <h2 id="car-makes-title" className="text-primary-new text-[20px] font-bold leading-[32px] md:text-[32px] text-center pt-4 md:pt-8">
          {tShort("makes/title",{ns:"sell_trade_landing"})}
      </h2>
      <div id="car-makes-container" className="mb-8  m-auto w-[85%] md:w-[70%]">
        <p id="car-makes-subtitle" className="text-sm md:text-2xl text-center py-4">{data?.subtitle || (lang === "ar" ? "حدد نوع سيارتك" : "Select your car type")}</p>
        <div id="car-makes-grid" className="grid grid-cols-4 md:grid-cols-6 gap-3 md:gap-4 lg:gap-6 mt-4">
          {displayedMakes.map((make, index) => {
            const isSelected = currentSelectedMakeId === make.id;
            return (
              <div
                id={`car-make-item-${make.id}`}
                key={make.id}
                onClick={() => handleSelectMake(make.id)}
                className={twMerge(
                  "flex justify-center items-center flex-col cursor-pointer transition-all duration-200",
                  isSelected ? "opacity-80 scale-95" : "hover:opacity-80",
                )}
                aria-label={label(make)}
              >
                <div
                  id={`car-make-logo-container-${make.id}`}
                  className={twMerge(
                    "h-[56px] w-[56px] md:h-[90px] md:w-[90px] lg:h-[118px] lg:w-[118px]  relative flex justify-center items-center overflow-hidden transition-all duration-200 rounded-lg border-[1px] border-solid border-[#D6DFE9]",
                    isSelected
                      ? "bg-primary-new bg-opacity-10 border-2 border-primary-new"
                      : "bg-[#FFFFFF]",
                  )}
                >
                  <ProgressiveImage
                    waitUntilInteractive
                    fetchpriority="low"
                    width={90}
                    height={90}
                    src={make.logo}
                    alt={label(make)}
                    loading="lazy"
                    imageClassName={twMerge(isMobile?"w-[40px]":"w-[50%]"," object-contain")}
                  />
                </div>
                <span
                  id={`car-make-name-${make.id}`}
                  className={[
                    "h-10 md:text-xl mt-[8px] text-center text-sm font-normal leading-[16px] transition-colors duration-200",
                    isSelected
                      ? "text-primary-new font-semibold"
                      : "text-[#484848]",
                  ].join(" ")}
                >
                  {label(make)}
                </span>
              </div>
            );
          })}

          <div
            id="car-makes-show-more-button"
            onClick={handleShowMoreClick}
            className="flex justify-center items-center flex-col cursor-pointer hover:opacity-80 transition-all duration-200"
            aria-label="Show more makes"
          >
            <div id="car-makes-show-more-icon-container" className="relative grid place-items-center overflow-hidden h-[56px] w-[56px] md:h-[90px] md:w-[90px] lg:h-[118px] lg:w-[118px] rounded-lg border-[1px] border-solid border-[#D6DFE9]">
              <span id="car-makes-show-more-icon" className="text-4xl relative top-[-16%] md:top-[-8%]">....</span>
            </div>
            <span
              id="car-makes-show-more-text"
              className={
                "h-10 md:text-xl mt-[8px] text-center text-sm font-normal leading-[16px] transition-colors duration-200 text-[#484848]"
              }
            >
              {tShort("makes/more",{ns:"sell_trade_landing"})}
            </span>
          </div>
        </div>
      </div>

      <div
        id="car-makes-next-step-link"
        onClick={handleShowMoreClick}
        className={"cursor-pointer text-[16px] text-primary-new text-center my-6"}
      >
          {tShort("makes/next_step_add_car_details",{ns:"sell_trade_landing"})}
      </div>
    </div>
  );
};

export default CarsMakes;
