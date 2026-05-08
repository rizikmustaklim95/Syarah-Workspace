// Source: src/pages/homePageV2/homePageComponents/components/SearchCategories/SearchCategories.tsx
// This is the homepage entry point for "Sell us your car"

import {useTranslation} from "@i18n";
import {CDN_LINK} from "@globalConfig";
import useHelpers from "@hooks/useHelpers";
import {trackEvents} from "@/common/events/events";
import {getPlatformInfo} from "@/utils/GlobalJavascriptFunction";
import {URL_SELL_TRADE_LANDING_v2} from "@/pages/sell-trade-v2/sell-trade/constants";


const SearchCategories = () => {
    const sellTradeUrl = URL_SELL_TRADE_LANDING_v2 ;
    const {t} = useTranslation();
    const { createUrl } = useHelpers();
    const data = [{
        img: CDN_LINK + "/assets/images/usedCars.svg",
        title: t("السيارات المستعملة", {ns: "web_home"}),
        description: t("مضمونة و مكفولة", {ns: "web_home"}),
        link: createUrl("/filters", {
            condition_id: "0"
        }, {
            referral_location: "home",
            browse_variant: "main_area",
            variant_value: "cta_used",
        }),
    }, {
        img: CDN_LINK + "/assets/images/newCars.svg",
        title: t("السيارات الجديدة", {ns: "web_home"}),
        description: t("ضمان الوكالة", {ns: "web_home"}),
        link: createUrl("/filters", {
            condition_id: "1"
        }, {
            referral_location: "home",
            browse_variant: "main_area",
            variant_value: "cta_new",
        }),
    }, {
        img: CDN_LINK + "/assets/images/sellTous.svg",
        title: t("بيعنا سيارتك", {ns: "web_home"}),
        description: t("نشتريها بافضل سعر", {ns: "web_home"}),
        link: createUrl(sellTradeUrl),
        event: () => trackEvents("sell_car_started", {
            referral_location: "homepage_card",
            platform: getPlatformInfo(),
            version:  "3"
        })
    }, {
        img: CDN_LINK + "/assets/images/financeCar.svg",
        title: t("تمويل السيارات", {ns: "web_home"}),
        description: t("خيارات تمويل متعددة", {ns: "web_home"}),
        link: createUrl("/financing"),
        event:()=>trackEvents("browse_cars", {
            referral_location: "home",
            browse_variant: "main_area",
            variant_value: "cta_finance",
            category_path: null
        }),
        customSize:"55px"
    }]
    return (
        <div className="flex gap-[9px] flex-wrap justify-between mt-6 md:gap-[15px]">
            {data.map((item, i) => {
                return (
                    <a
                       href={item?.link}
                       onClick={item?.event}
                       key={i+"SearchCategories"}
                       className="w-[calc(50%-5px)] md:w-[calc(100%/4-15px)] flex flex-col gap-[12px] justify-center items-center rounded-[4px] bg-white shadow-[0_0_12px_0_rgba(0,0,0,0.10)] p-3"
                       id={`search-categories_search-categories-${i}`}
                    >
                        <img src={item?.img} className={item?.customSize?"relative left-[13px] top-[7px]":undefined} width={item?.customSize??"40px"} height={item?.customSize??"40px"} alt={item?.title}/>
                        <strong className="text-[#484848] text-base font-bold leading-[24px] min-h-[24px]">{item?.title}</strong>
                        <span className="text-[#484848] text-sm font-medium leading-[24px] min-h-[24px]">{item?.description}</span>
                    </a>
                )
            })}
        </div>
    );
};

export default SearchCategories;
