import {useState} from "react";
import {useNavigate, useSearchParams} from "react-router-dom";
import {useSellCarData} from "@/common/Contexts/SellCarDataContext";
import {useScreenNavigation} from "@/common/Contexts/ScreenNavigationContext";
import {useTranslation} from "@i18n";
import SAR from "@componentsShared/SAR/SAR";
import {Conditional} from "@componentsShared/Conditional/Conditional";
import {Then} from "@componentsShared/Conditional/Then";
import {Else} from "@componentsShared/Conditional/Else";
import FlowButton from "@/pages/sell-my-car/components/FlowButton";
import FLowFixedContainer from "@/pages/sell-my-car/components/FLowFixedContainer";
import FLowLoadingSpinner from "@/pages/sell-my-car/components/FLowLoadingSpinner";
import {getStep, submitSellTradeStep} from "@/apis/sell-my-car";
import useHelpers from "@hooks/useHelpers";
import {formatNumberWithCommas} from "@/utils/stringHelpers";
import {trackEvents} from "@/common/events/events";
import {getPlatformInfo} from "@/utils/GlobalJavascriptFunction";

const EstimatedPriceScreen = () => {
  const {state, actions: dataActions} = useSellCarData();
  const {actions} = useScreenNavigation();
  const {tShort} = useTranslation();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [submissionLoading, setSubmissionLoading] = useState(false);
  const {createUrl} = useHelpers();

  const requestId = searchParams.get("request_id") || state?.draftOrder?.requestId;

  const handleSubmit = async () => {
    if (!requestId) return;

    const stepData = state?.draftOrder?.currentStep?.data;
    trackEvents("price_approval_click", {
      request_id: requestId,
      car_year: stepData?.year || "",
      car_odometer_range: stepData?.odometer || "",
      car_city: stepData?.city_name || "",
      inspection_city: stepData?.city_name || "",
      min_proposed_price: stepData?.minimum_offer_price || "",
      max_proposed_price: stepData?.maximum_offer_price || "",
      platform: getPlatformInfo(),
      version: "3"
    });

    setSubmissionLoading(true);
    try {
      const res = await submitSellTradeStep({request_id: requestId} as any);

      if (res?.data) {
        const landingPageParam = searchParams.get("landing_page");
        const getStepParams: any = {request_id: requestId};

        if (landingPageParam === "true") {
          getStepParams.landing_page = true;
        }

        const stepResponse = await getStep(getStepParams);
        const stepData = stepResponse?.data?.data;

        if (stepData) {
          dataActions.setStepNavigation(
            stepData.previous_step || null,
            stepData.current_step || null
          );
        }

        const currentStepKey = stepData?.current_step?.step_key;

        if (currentStepKey) {
          const urlParams: any = {request_id: requestId};
          if (landingPageParam === "true") {
            urlParams.landing_page = "true";
          }
          const newURL = createUrl("/site/sell-my-car", urlParams);
          window.history.replaceState({}, "", newURL);
          actions.navigateToScreen(currentStepKey);
          navigate(newURL, {replace: true});
        }
      }
    } catch (error) {
      console.error("Submit error:", error);
    } finally {
      setSubmissionLoading(false);
    }
  };

  // Show loader while fetching step data
  if (state?.draftOrder?.isLoadingStepData) {
    return (
      <div className="p-4 flex items-center justify-center h-full">
        <div className="animate-pulse flex flex-col gap-4 w-full">
          <div className="h-14 bg-gray-300 rounded-lg w-full"></div>
          <div className="h-48 bg-gray-300 rounded-lg w-full"></div>
          <div className="h-12 bg-gray-300 rounded-lg w-full"></div>
        </div>
      </div>
    );
  }

  return (
      <div id="sell-car-estimated-price-screen" className="p-4 flex flex-col gap-4 md:p-6">
        <div className="flex flex-col gap-6 md:max-w-[666px] mx-auto w-full">
          <div id="sell-car-estimated-price-car-info" className="rounded-lg border border-solid border-gray-echo px-3 py-2.5 min-h-14">
            <div id="sell-car-estimated-price-car-name" className="font-bold text-xl text-black-primary md:font-normal md:text-center">
              {state?.draftOrder?.currentStep?.data?.car_name}
            </div>
          </div>
          <div className="flex flex-col gap-2">
            <div id="sell-car-estimated-price-box" className="flex flex-col gap-6 items-center rounded-lg border border-solid border-gray-echo p-6">
              <div id="sell-car-estimated-price-title" className="text-black-primary text-base font-bold">
                {tShort("sell_trade_v2/estimated_price_title", {ns: "web_sell_trade"})}
              </div>
              <div id="sell-car-estimated-price-range" className="flex gap-3 items-center">
                <div className="flex items-center gap-1">
                  <div id="sell-car-estimated-price-min" className="text-success font-bold text-3xl">
                    {formatNumberWithCommas(Math.round(state?.draftOrder?.currentStep?.data?.minimum_offer_price))}
                  </div>
                  <div className="text-success font-bold text-3xl">
                    -
                  </div>
                  <div id="sell-car-estimated-price-max" className="text-success font-bold text-3xl">
                    {formatNumberWithCommas(Math.round(state?.draftOrder?.currentStep?.data?.maximum_offer_price))}
                  </div>
                </div>
                <SAR className="text-success text-3xl"/>
              </div>
            </div>
            <p id="sell-car-estimated-price-note" className="flex items-center gap-1 justify-center">
            <span id="sell-car-estimated-price-note-highlight" className="text-xs font-bold text-black-primary">
              {tShort("sell_trade_v2/estimated_price_note_highlight", {ns: "web_sell_trade"})}
            </span>
              <span id="sell-car-estimated-price-note-text" className="text-xs font-regular text-black-primary">
               {tShort("sell_trade_v2/estimated_price_note_text", {ns: "web_sell_trade"})}
            </span>
            </p>
          </div>
        </div>
        <FLowFixedContainer>
          <div className="md:max-w-[360px] md:mx-auto md:mt-24">
            <FlowButton
                id="sell-car-estimated-price-submit-btn"
                type="button"
                disabled={submissionLoading || !requestId}
                onClick={handleSubmit}
                className="md:w-[360px] w-full"
            >
              <Conditional condition={submissionLoading}>
                <Then>
                  <FLowLoadingSpinner />
                </Then>
                <Else>
                  {tShort("sell_trade_v2/submit", {
                    ns: "web_sell_trade",
                  })}
                </Else>
              </Conditional>
            </FlowButton>
          </div>
        </FLowFixedContainer>
      </div>
  );
};

export default EstimatedPriceScreen;