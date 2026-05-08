import {Icon} from "@syarahtech/ui";
import {useTranslation} from "@i18n";
import FlowStepMeta from "@/pages/sell-my-car/components/FlowStepMeta";
import {useScreenNavigation} from "@/common/Contexts/ScreenNavigationContext";
import {API_STEP_TO_SCREEN, SELL_CAR_SCREENS, SellCarScreen, useScreenMetadata} from "@/pages/sell-my-car/constants/screens";
import {Conditional} from "@componentsShared/Conditional/Conditional";
import {Then} from "@componentsShared/Conditional/Then";
import {Else} from "@componentsShared/Conditional/Else";
import {twMerge} from "tailwind-merge";
import {useSellCarData} from "@/common/Contexts/SellCarDataContext";
import {useNavigate, useSearchParams} from "react-router-dom";
import {useLang} from "@/common/Contexts/LanguageContext";
import {updateToPreviousStep} from "@/apis/sell-my-car";
import {useEffect, useState} from "react";
import useBoolean from "@hooks/useBoolean";

interface FLowHeaderProps {
    onCancel?: () => void;
}

const FLowHeader = ({ onCancel }: FLowHeaderProps) => {
    const {tShort} = useTranslation();
    const { state, actions } = useScreenNavigation();
    const screenMetadata = useScreenMetadata();
    const { state: carDataState, actions: dataActions } = useSellCarData();
    const [searchParams] = useSearchParams();
    const requestId = searchParams.get('request_id');
    const [isNavigatingBack, setIsNavigatingBack] = useState(false);

    const canGoBack = actions.canGoBack();
    const currentScreen = state.currentScreen as SellCarScreen;
    const screenMeta = screenMetadata[currentScreen];
    const backVisibility = useBoolean(true);


    useEffect(() => {
        if (currentScreen === SELL_CAR_SCREENS.CAR_MAKE) {
            backVisibility.setFalse();
            return;
        }
        if (requestId) {
            if (currentScreen === SELL_CAR_SCREENS.CONTACT_INFO) {
                backVisibility.setFalse();
                return;
            }
        }
        // Hide back button when OTP screen is visible on contact info screen
        if (currentScreen === SELL_CAR_SCREENS.CONTACT_INFO && carDataState?.isOtpVisible) {
            backVisibility.setFalse();
            return;
        }
        backVisibility.setTrue();
    }, [currentScreen, canGoBack, searchParams, requestId, carDataState?.isOtpVisible]);
    const handleBackClick = async () => {
        // If we have request_id, we're after contact info submission
        // Call API to navigate to previous step
        if (requestId) {
            setIsNavigatingBack(true);
            try {
                const response = await updateToPreviousStep({ request_id: requestId });

                if (response?.data?.success) {
                    // Fetch the updated step info and update context
                    const stepData = await dataActions.fetchStepData();
                    const previousStepKey = stepData?.current_step?.step_key;

                    if (previousStepKey) {
                        // Navigate to the previous step
                        actions.navigateToScreen(previousStepKey);
                    }
                }
            } catch (error) {
                console.error("Error navigating back:", error);
            } finally {
                setIsNavigatingBack(false);
            }
        } else if (canGoBack) {
            // Before contact info - use normal client-side navigation
            // make_id removal is handled by setOnNavigateBack callback in SellMyCarRoot
            actions.goBack();
        }
    };

    const handleCancelClick = () => {
        if (onCancel) {
            onCancel();
        }
    };

    return (
        <>
            <div id="sell-car-flow-header" className="flex flex-col gap-4 md:bg-blue-alice md:min-h-[285px]">
                <div id="sell-car-flow-header-nav" className="px-4 pt-3 pb-4 flex items-center justify-between md:max-w-[2000px] md:w-[90%] md:mx-auto md:pt-6">
                    <Conditional condition={backVisibility.value}>
                        <Then>
                            <div id="sell-car-flow-back-button"
                                 onClick={handleBackClick}
                                 className={twMerge(
                                     "cursor-pointer md:px-4 md:py-2 md:bg-white md:text-gray-text md:rounded md:border md:border-solid md:border-[#D6DFE9] md:min-w-[86px] md:leading-4 md:flex md:justify-center md:gap-1",
                                     (canGoBack || requestId) ? "cursor-pointer" : "opacity-0 pointer-events-none"
                                 )}
                            >
                                <Icon icon="material-symbols--arrow-forward-ios-rounded" className="text-black-primary md:text-primary-new en:rotate-180 en:transform"
                                      width={5} height={5}/>
                                <span id="sell-car-flow-back-text" className="hidden md:inline  md:text-sm md:text-[#6C7A8D] en:capitalize">
                                    {tShort("sell_trade_v2/back", {ns: "web_sell_trade"})}
                                </span>
                            </div>
                        </Then>
                        <Else>
                            <div id="sell-car-flow-back-placeholder" className="w-6 h-6"></div>
                        </Else>
                    </Conditional>
                    <div
                        id="sell-car-flow-cancel-button"
                        role={"button"}
                        className="text-sm text-black-primary font-medium leading-6 ms-auto cursor-pointer md:px-6 md:py-2 md:bg-white md:text-gray-text md:rounded md:border md:border-solid md:border-[#D6DFE9] md:min-w-[86px] md:leading-4 md:flex md:justify-center"
                        onClick={handleCancelClick}
                    >
                        {tShort("sell_trade_v2/cancel", {ns: "web_sell_trade"})}
                    </div>
                </div>
                <FlowStepMeta
                    title={screenMeta?.title || ""}
                    icon={screenMeta?.icon || "material-symbols--directions-car-rounded"}
                    progress={(screenMeta?.step || 1) / (screenMeta?.totalSteps || 1) * 100}
                    breadcrumbs={state.navigationHistory}
                />
            </div>
        </>
    )
}
export default FLowHeader;