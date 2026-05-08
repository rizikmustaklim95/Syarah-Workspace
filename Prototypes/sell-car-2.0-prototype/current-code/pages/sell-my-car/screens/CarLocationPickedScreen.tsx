import {ChangeEvent, useEffect, useMemo, useState} from "react";
import {useSellCarData} from "@/common/Contexts/SellCarDataContext";
import {useTranslation} from "@i18n";
import RadioCardExpandable from "@/pages/checkout/pre-checkout/RadioCard/RadioCardExpandable";
import FlowButton from "@/pages/sell-my-car/components/FlowButton";
import SAR from "@componentsShared/SAR/SAR";
import UserLocationInspection from "@/pages/sell-my-car/components/UserLocationInspection";
import {If} from "@componentsShared/Conditional/If";
import WorkshopLocations from "@/pages/sell-my-car/components/WorkshopLocations";
import {twMerge} from "tailwind-merge";
import {getAllCities} from "@/pages/price-offer/price-offer-helper";
import ChangeCityModal from "@/pages/sell-my-car/components/ChangeCityModal";
import {submitSellTradeStep} from "@/apis/sell-my-car";
import {useScreenNavigation} from "@/common/Contexts/ScreenNavigationContext";
import {useNavigate} from "react-router-dom";
import FlowOptionLoading from "@/pages/sell-my-car/components/FlowOptionLoading";
import {Conditional} from "@componentsShared/Conditional/Conditional";
import {Then} from "@componentsShared/Conditional/Then";
import {Else} from "@componentsShared/Conditional/Else";
import FLowLoadingSpinner from "@/pages/sell-my-car/components/FLowLoadingSpinner";
import StepsAndFAQModal from "@/pages/sell-trade-v2/sell-trade/components/StepsAndFAQModal";
import useBoolean from "@hooks/useBoolean";
import {Icon} from "@syarahtech/ui";
import {trackEvents} from "@/common/events/events";
import useHelpers from "@hooks/useHelpers";
import FLowFixedContainer from "@/pages/sell-my-car/components/FLowFixedContainer";
import useMediaQuery from "@hooks/useMediaQuery";
import {toast} from "sonner";
import useIsMobile from "@hooks/useIsMobile";

const CarLocationPickedScreen = () => {
  const { state } = useSellCarData();
  const { tShort } = useTranslation();
  const { actions: screenActions, state: screenState } = useScreenNavigation();
  const [selectedLocation, setSelectedLocation] = useState<string>(null);
  const {actions: dataActions} = useSellCarData();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const navigate = useNavigate();
  const faqModal = useBoolean();
  const {createUrl} = useHelpers();
  const smallDevice = useMediaQuery("(max-height: 725px)");

  const isMobile = useIsMobile();

  const fees = useMemo(() => {
    const city = getAllCities()?.find((city) => {
      return city.id == state?.draftOrder?.currentStep?.data?.city_id;
    })
    return city?.fees_amount?.[0]?.["Customer Location"] || null;
  }, [state?.draftOrder]);

  const minHeight = useMemo(() => {
    if (__IS_SSR__) {
      return "fit-content";
    }
    return (window.innerHeight - 160 - 72) + "px";
  }, []);

  const maxHeight = useMemo(() => {
    if (__IS_SSR__ || !isMobile) {
      return "fit-content";
    }
    return  (window?.innerHeight - 160 - 88) + "px";
  }, [])

  useEffect(() => {
    const inspection_type = state?.draftOrder?.currentStep?.data?.inspection_location_type_id;
    if (inspection_type) {
      if (inspection_type == 'customer_location') {
        setSelectedLocation("branch");
        const latitude = state?.draftOrder?.currentStep?.data?.latitude;
        const longitude = state?.draftOrder?.currentStep?.data?.longitude;
        dataActions.setInspectionLocation({
          type: "customer_location",
          latitude: latitude,
          longitude: longitude,
          mapLink: `https://www.google.com/maps?q=${latitude},${longitude}&z=15`,
          areaId: state?.draftOrder?.currentStep?.data?.area_id,
          locationDetails: {
            formatted_address: state?.draftOrder?.currentStep?.data?.location
          }
        });
      } else if (inspection_type == 'company_location') {
        setSelectedLocation("home");
        dataActions.setInspectionLocation({
          type: "company_location",
          inspection_location_name: state?.draftOrder?.currentStep?.data?.inspection_location_name,
          workshopName: state?.draftOrder?.currentStep?.data?.company_location_name_en
        });
      }
    }
  }, [state?.draftOrder?.currentStep?.data]);
  const handleLocationChange = (e: ChangeEvent<HTMLInputElement>) => {
    setSelectedLocation(e.target.value);
  };

  const handleSubmit = async () => {
    if (!selectedLocation || !state?.draftOrder?.requestId) {
      return;
    }

    setIsSubmitting(true);

    try {
      const inspectionData = state?.draftOrder?.inspectionLocation || {};
      const currentCityId =  state?.draftOrder?.currentStep?.data.city_id;

      // Build API payload based on selected location type
      let payload;

      if (selectedLocation === "branch") {
        // Customer Location (user's location)
        const latitude = inspectionData?.latitude || "";
        const longitude = inspectionData?.longitude || "";
        const formattedAddress = inspectionData?.locationDetails?.formatted_address;
        const geoAddress = formattedAddress || `${latitude},${longitude}`;

        payload = {
          request_id: state.draftOrder.requestId,
          inspection_location_type: "customer_location" as const,
          inspection_location_name: inspectionData?.workshopName || "Workshop",
          city_id: currentCityId || "",
          area_id: inspectionData?.areaId || "",
          latitude: latitude,
          longitude: longitude,
          map_link: inspectionData?.mapLink || "",
          geo_address: geoAddress,
        };
        trackEvents("sell_car_location_pick", {
          request_id: state?.draftOrder?.requestId,
          inspection_location: "customer_location",
          specific_location: inspectionData?.locationDetails?.formatted_address || "",
          version: "3"
        })
      } else {
        // Company Location (workshop location)
        trackEvents("sell_car_location_pick", {
          request_id: state?.draftOrder?.requestId,
          inspection_location: "syarah_location",
          specific_location: state?.draftOrder?.inspectionLocation?.workshopName,
          version: "3"
        })
        payload = {
          request_id: state.draftOrder.requestId,
          inspection_location_type: "company_location" as const,
          inspection_location_name: inspectionData?.workshopName || "Headquarter",
          city_id: currentCityId || "",
        };
      }

      // Submit to API
      const response = await submitSellTradeStep(payload);

      if (response?.data) {

        // Get next step and navigate (uses fetchStepData to also update context properly)
        const stepData = await dataActions.fetchStepData();

        const currentStepKey = stepData?.current_step?.step_key;

        if (currentStepKey) {
          // TODO: Implement history management here
          const newURL = createUrl("/site/sell-my-car", {request_id: state?.draftOrder?.requestId})

          window.history.replaceState({}, null, newURL)
          screenActions.navigateToScreen(currentStepKey);
          // Navigate to the new URL
          navigate(newURL, {replace: true});
        }
      }
    } catch (error) {
      console.error("Error submitting inspection location:", error);
      alert("An error occurred while submitting. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const buttonDisabled = useMemo(() => {
    if (selectedLocation === 'branch') {
      if (!state?.draftOrder?.inspectionLocation?.type ||
          !state?.draftOrder?.inspectionLocation?.areaId ||
          !state?.draftOrder?.inspectionLocation?.latitude ||
          !state?.draftOrder?.inspectionLocation?.longitude
      ) {
        return true;
      }
    } else if (selectedLocation === 'home') {
      if (!selectedLocation || !state?.draftOrder?.inspectionLocation?.workshopName) {
        return true;
      }
    }
    return false;
  }, [selectedLocation, state?.draftOrder?.inspectionLocation])

  // Show loading state while data is being fetched
  if (state.draftOrder.isLoadingStepData) {
    return (
        <div className="p-4 flex flex-col gap-4 md:p-6">
          <FlowOptionLoading length={2} gridClassName={"md:flex md:flex-col"} className="md:h-[78px]" />
        </div>
    );
  }


  return (
    <div id="sell-car-location-screen" className="p-4  flex flex-col gap-4 md:p-6  relative h-full md:min-h-[700px]"
      style={{minHeight: minHeight, maxHeight: maxHeight, overflowY: "auto"}}
    >
      <div className="flex flex-col justify-between pb-0 md:min-h-[calc(100%-72px)] flex-1 gap-4"
        style={{
          paddingBottom: (smallDevice && selectedLocation)? "80px" : ""
        }}
      >
        <div id="sell-car-location-options" className="flex flex-col gap-4 max-w-[666px] mx-auto w-full md:max-w-full">
          <div id="sell-car-location-option-customer" className="flex flex-col">
            <RadioCardExpandable
                name="inspection_location"
                value="branch"
                checked={selectedLocation === "branch"}
                onChange={handleLocationChange}
                title={tShort("sell_trade_v2/user_location_inspection_title", {ns: "web_sell_trade"})}
                className={twMerge("!border-gray-echo", !dataActions?.checkCityAllowedForInspection?.customer_location && "opacity-50")}
                radioCircleClassName="bg-primary"
                radioMarkClassName="border-black-primary"
                disabled={!dataActions?.checkCityAllowedForInspection?.customer_location}
                sideNote={
                  <>
                    <div className="flex flex-col gap-1">
                      <Conditional condition={!!fees}>
                        <Then>
                          <div className="flex gap-2 items-center">
                            <p className="font-bold text-base text-success">{fees}</p>
                            <SAR className="text-base text-success"/>
                          </div>
                          <p className="text-[10px] text-black-primary leading-[14px] font-normal">
                            {tShort("sell_trade_v2/inspection_fees", {ns: "web_sell_trade"})}
                          </p>
                        </Then>
                        <Else>
                          <div className="flex flex-col gap-1">
                            <div className="flex gap-2 items-center">
                            <p className="font-bold text-base text-success">
                                {tShort("sell_trade_v2/inspection_free")}
                              </p>
                            </div>
                          </div>
                        </Else>
                      </Conditional>

                    </div>
                  </>
                }
            >
              <If condition={selectedLocation === "branch"}>
                <UserLocationInspection/>
              </If>
            </RadioCardExpandable>
            <If condition={!dataActions?.checkCityAllowedForInspection?.customer_location}>
              <ChangeCityModal/>
            </If>
          </div>

          {/* Home Inspection Option */}
          <div id="sell-car-location-option-company" className="flex flex-col">
            <RadioCardExpandable
                name="inspection_location"
                value="home"
                checked={selectedLocation === "home"}
                onChange={handleLocationChange}
                title={tShort("sell_trade_v2/home_inspection_title", {ns: "web_sell_trade"})}
                className={twMerge("!border-gray-echo", !dataActions?.checkCityAllowedForInspection?.company_location && "!opacity-50")}
                radioCircleClassName="bg-primary"
                radioMarkClassName={twMerge("border-black-primary")}
                disabled={!dataActions?.checkCityAllowedForInspection?.company_location}
                sideNote={
                  <>
                    <div className="flex flex-col gap-1">
                      <div className="flex gap-2 items-center">
                        <p className="font-bold text-base text-success">
                          {tShort("sell_trade_v2/inspection_free")}
                        </p>
                      </div>
                    </div>
                  </>
                }
            >
              <If condition={selectedLocation === "home"}>
                <WorkshopLocations/>
              </If>
            </RadioCardExpandable>
            <If condition={!dataActions?.checkCityAllowedForInspection?.company_location}>
              <ChangeCityModal/>
            </If>
          </div>


        </div>
        <div id="sell-car-location-banner" className="flex">
          <div className="pe-3 py-1.5 w-full rounded-lg bg-[#F0F4F8] shadow-[0_0_1.2px_0_rgba(0,0,0,0.25)] flex items-center">
            <div className="flex flex-col gap-2 py-2 ps-3 w-1/2 md:py-4 ">
              <h4 id="sell-car-location-banner-title" className="max-w-[180px] md:text-base md:max-w-full">
                <span className="text-primary-new md:text-2xl  text-xs font-bold">
                  {tShort("sell_trade_v2/banner_title1", {ns: "web_checkout_finance"})}
                </span>
                <span className="text-orange-500  md:text-2xl text-xs font-bold px-0.5">
                  {tShort("sell_trade_v2/banner_title_number", {ns: "web_checkout_finance"})}
                </span>
                <span className="text-primary-new md:text-2xl  text-xs font-bold">
                  {tShort("sell_trade_v2/banner_title2", {ns: "web_checkout_finance"})}
                </span>
              </h4>
              <button
                  id="sell-car-location-banner-cta"
                  className="border-none outline-none bg-white rounded-full w-fit py-1 px-2 text-primary-new font-semibold text-xss cursor-pointer flex items-center gap-2 md:text-xs md:p-2 md:w-44 md:justify-center"
                  onClick={() => {
                      faqModal.setTrue();
                      trackEvents("how_to_sell_click", {
                        referral_location: "inspection_location",
                        version: "3"
                      })
                  }}
              >
                        <span>
                            {tShort("sell_car_v2/banner_cta", {ns: "web_checkout_finance"})}
                        </span>
                <Icon icon="material-symbols--arrow-left-alt-rounded en:rotate-180" className="text-primary-new"
                      width={3} height={3}/>
              </button>
            </div>
            <div className="w-1/2 flex justify-end">
              <img id="sell-car-location-banner-image" src="/assets/images/used-car.svg" alt="" className="w-32 h-24 lg:w-[200px] lg:h-[67px]"/>
            </div>
          </div>
        </div>
      </div>
      <FLowFixedContainer>
        <div
            className="md:relative md:max-w-[340px] md:mx-auto md:gap-5 md:!mt-[90px]">
          <FlowButton id="sell-car-location-submit-btn" onClick={handleSubmit}
              disabled={!selectedLocation || isSubmitting || buttonDisabled}
              className="w-full md:min-w-[360px]"
          >
            <Conditional condition={isSubmitting}>
              <Then>
                <FLowLoadingSpinner/>
              </Then>
              <Else>
                {tShort("sell_trade_v2/continue", {ns: "web_sell_trade"})}
              </Else>
            </Conditional>
          </FlowButton>
        </div>
      </FLowFixedContainer>


      <StepsAndFAQModal
          isOpen={faqModal.value}
          onClose={faqModal.setFalse}
      />

    </div>
  );
};

export default CarLocationPickedScreen;