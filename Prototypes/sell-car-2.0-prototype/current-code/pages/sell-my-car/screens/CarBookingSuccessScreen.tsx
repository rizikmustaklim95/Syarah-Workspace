import Layout from "@/_LayoutsRelated/layout/Layout";
import {CDN_LINK} from "@globalConfig";
import {useTranslation} from "@i18n";
import {useSellCarData} from "@/common/Contexts/SellCarDataContext";
import {useEffect, useRef} from "react";
import useHelpers from "@hooks/useHelpers";
import {Conditional} from "@componentsShared/Conditional/Conditional";
import {Else} from "@componentsShared/Conditional/Else";
import {Then} from "@componentsShared/Conditional/Then";
import {Icon} from "@syarahtech/ui";
import AnyQuestion from "@/pages/faqs/FaqComponents/AnyQuestion";
import useIsMobile from "@hooks/useIsMobile";
import {If} from "@componentsShared/Conditional/If";
import useIsWebView from "@hooks/useIsWebview";
import useWebview from "@hooks/useWebview";
import {URL_SELL_TRADE_LANDING_v2} from "@/pages/sell-trade-v2/sell-trade/constants";
import FLowLoadingSpinner from "@/pages/sell-my-car/components/FLowLoadingSpinner";
import {trackEvents} from "@/common/events/events";
import {getPlatformInfo} from "@/utils/GlobalJavascriptFunction";


const CarBookingSuccessScreen = () => {
    const {tShort} = useTranslation();
    const {state, actions} = useSellCarData();
    const {navigateTo, navigateToHard} = useHelpers();
    const isMobile = useIsMobile();
    const isWebView = useIsWebView();
    const webview = useWebview();
    const hasTrackedEvent = useRef(false);

    useEffect(() => {
        actions.fetchStepData();
    }, []);

    useEffect(() => {
        const stepData = state?.draftOrder?.currentStep?.data;

        if (stepData && state?.draftOrder?.requestId && !hasTrackedEvent.current) {
            hasTrackedEvent.current = true;
            trackEvents("sell_car_appointment_book", {
                request_id: state?.draftOrder?.requestId,
                car_city: stepData?.city_name || "",
                inspection_city: stepData?.city_name || "",
                inspection_location: stepData?.location || "",
                payment_status: stepData?.inspection_location_type_id == 'company_location'? "null": "success",
                platform: getPlatformInfo(),
            });
        }
    }, [state?.draftOrder?.currentStep?.data, state?.draftOrder?.requestId]);

    const handleGoHome = () => {
        navigateTo("/")
    }
    const handleCloseCLick = () => {
        navigateToHard(URL_SELL_TRADE_LANDING_v2)
    }

    useEffect(() => {
        if (isWebView) {
            webview.openScreen("payment_success", {request_id: state?.draftOrder?.requestId}).then();
        }
    }, [isWebView]);

    if (!state?.draftOrder?.requestId) {
        navigateTo("/?ref=request_id_not_found");
    }

    return (
        <>
            <Conditional condition={isWebView}>
                <Then>
                    <FLowLoadingSpinner />
                </Then>
                <Else>
                    <Conditional condition={state?.isLoading}>
                        <Then>
                            <FLowLoadingSpinner />
                        </Then>
                        <Else>
                            <Layout hasMobFooter={false} hideDownloadBanner={true}>
                                <div id="sell-car-booking-success-close-btn" className="fixed top-[20px] left-[20px] md:hidden z-[10000] en:left-[unset] en:right-[20px]" onClick={handleCloseCLick}>
                                    <Icon icon="material-symbols--close-small-outline-rounded" width={6} height={6} className="text-primary-new"/>
                                </div>
                                <div id="sell-car-booking-success-screen" className="px-3 py-4 md:max-w-[560px] md:mx-auto md:p-6 md:border-2 md:border-solid md:border-gray-echo md:rounded-lg md:mt-10">
                                    <div className="flex flex-col gap-4 items-center">
                                        <div className="flex flex-col gap-4 items-center max-w-[326px] mx-auto">
                                            <div className="flex flex-col gap-4 items-center">
                                                <img
                                                    id="sell-car-booking-success-icon"
                                                    src={CDN_LINK + "/assets/images/success-check.svg"}
                                                    alt="success-check"
                                                    className="w-20 h-20"
                                                />
                                                <h3 id="sell-car-booking-success-title" className="text-primary-new font-bold text-2xl leading-8 text-center">
                                                    {tShort("sell_trade_v2/success_title", {ns: "web_sell_trade"})}
                                                </h3>
                                            </div>
                                            <p id="sell-car-booking-success-description" className="text-black-primary text-base leading-7 text-center">
                                                {tShort("sell_trade_v2/success_description", {ns: "web_sell_trade"})}
                                            </p>
                                        </div>
                                        <div id="sell-car-booking-success-details" className="border border-solid border-gray-echo w-full rounded">
                                            <div className="border-b border-solid border-gray-echo w-full">
                                                <div className="w-full p-4">
                                                    <p id="sell-car-booking-success-car-title" className="text-sm text-black-primary font-bold">
                                                        {state?.draftOrder?.currentStep?.data?.title}
                                                    </p>
                                                </div>
                                            </div>
                                            <div className="ps-4 w-full">
                                                {/** appointment_date **/}
                                                <div id="sell-car-booking-success-date-row" className="w-full p-4 border-b border-solid border-gray-echo">
                                                    <div
                                                        className="flex items-center justify-between ">
                                                        <div className="flex items-center gap-1">
                                                            <Icon icon="material-symbols--today-outline-rounded" width={6}
                                                                  height={6}/>
                                                            <p className="text-xs font-bold text-black-primary leading-6">
                                                                {tShort("sell_trade_v2/success_inspection_date", {ns: "web_sell_trade"})}
                                                            </p>
                                                        </div>
                                                        <p id="sell-car-booking-success-date-value" className="text-sm font-semibold text-black-primary">
                                                            {state?.draftOrder?.currentStep?.data?.appointment_date}
                                                        </p>
                                                    </div>
                                                </div>

                                                {/** appointment_time**/}

                                                <div id="sell-car-booking-success-time-row" className="w-full p-4 border-b border-solid border-gray-echo">
                                                    <div
                                                        className="flex items-center justify-between ">
                                                        <div className="flex items-center gap-1">
                                                            <Icon icon="material-symbols--schedule-outline-rounded"
                                                                  width={6}
                                                                  height={6}
                                                            />
                                                            <p className="text-xs font-bold text-black-primary leading-6">
                                                                {tShort("sell_trade_v2/success_inspection_time", {ns: "web_sell_trade"})}
                                                            </p>
                                                        </div>
                                                        <p id="sell-car-booking-success-time-value" className="text-sm font-semibold text-black-primary">
                                                            {state?.draftOrder?.currentStep?.data?.appointment_time}
                                                        </p>
                                                    </div>
                                                </div>

                                                {/** appointment_location **/}
                                                <div id="sell-car-booking-success-location-row" className="w-full p-4">
                                                    <div
                                                        className="flex items-center justify-between ">
                                                        <div className="flex items-center gap-1">
                                                            <Icon icon="material-symbols--distance-outline-rounded"
                                                                  width={6}
                                                                  height={6}
                                                            />
                                                            <p className="text-xs font-bold text-black-primary leading-6">
                                                                {tShort("sell_trade_v2/success_inspection_location", {ns: "web_sell_trade"})}
                                                            </p>
                                                        </div>
                                                        <p id="sell-car-booking-success-location-value" className="text-sm font-semibold text-black-primary">
                                                            {state?.draftOrder?.currentStep?.data?.location}
                                                        </p>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                        <div id="sell-car-booking-success-caution" className="p-3 border border-sold border-gray-echo rounded bg-[#FEFAEA] w-full">
                                            <div className="">
                                        <span>
                                            <img id="sell-car-booking-success-caution-icon" src={CDN_LINK + "/assets/images/watrning-exc.svg"} alt="" width={16} height={12}/>
                                        </span>
                                                <span id="sell-car-booking-success-caution-label" className="ps-0.5 font-bold text-xs text-black-primary">
                                            {tShort("sell_trade_v2/caution", {ns: "web_sell_trade"})}
                                        </span>
                                                <span id="sell-car-booking-success-caution-text" className="ps-0.5 font-normal text-xs text-black-primary">
                                            {tShort("sell_trade_v2/caution_text", {ns: "web_sell_trade"})}
                                        </span>
                                            </div>
                                        </div>
                                        <div id="sell-car-booking-success-home-btn" className="w-full border border-solid border-primary-new rounded text-center text-primary-new text-base px-4 py-3 font-semibold cursor-pointer md:max-w-[330px] md:mx-auto"
                                             role="button"
                                             onClick={handleGoHome}
                                        >
                                            {tShort("sell_trade_v2/go_home", {ns: "web_sell_trade"})}
                                        </div>
                                        <If condition={isMobile}>
                                            <AnyQuestion containerClassName="!w-full" />
                                        </If>
                                    </div>
                                </div>
                            </Layout>
                        </Else>
                    </Conditional>

                </Else>
            </Conditional>
        </>
    )
}

export default CarBookingSuccessScreen;