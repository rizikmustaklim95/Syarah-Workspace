import SellTradeLayout from "@/pages/sell-my-car/layout/SellTradeLayout";
import FLowHeader from "@/pages/sell-my-car/components/FLowHeader";
import FlowBody from "@/pages/sell-my-car/components/FlowBody";
import {ScreenNavigationProvider, useScreenNavigation} from "@/common/Contexts/ScreenNavigationContext";
import {SellCarDataProvider, useSellCarData} from "@/common/Contexts/SellCarDataContext";
import {SELL_CAR_SCREENS} from "@/pages/sell-my-car/constants/screens";
import {Switch} from "@componentsShared/Conditional/Switch";
import {Case} from "@componentsShared/Conditional/Case";
import {Default} from "@componentsShared/Conditional/Default";
import CarBrandScreen from "@/pages/sell-my-car/screens/CarBrandScreen";
import CarModelScreen from "@/pages/sell-my-car/screens/CarModelScreen";
import CarYearScreen from "@/pages/sell-my-car/screens/CarYearScreen";
import CarTrimScreen from "@/pages/sell-my-car/screens/CarTrimScreen";
import ContactInfoScreen from "@/pages/sell-my-car/screens/ContactInfoScreen";
import CarOdometerScreen from "@/pages/sell-my-car/screens/CarOdometerScreen";
import CarOwnerShipScreen from "@/pages/sell-my-car/screens/CarOwnerShipScreen";
import EstimatedPriceScreen from "@/pages/sell-my-car/screens/EstimatedPriceScreen";
import CancelConfirmation from "@/pages/sell-my-car/components/CancelConfirmation";
import {useEffect, useState, useRef} from "react";
import {useNavigate, useSearchParams} from "react-router-dom";
import {useTranslation} from "@i18n";
import useBoolean from "@hooks/useBoolean";
import CarLocationPickedScreen from "@/pages/sell-my-car/screens/CarLocationPickedScreen";
import CarBookingDateTime from "@/pages/sell-my-car/screens/CarBookingDateTime";
import CarPaymentScreen from "@/pages/sell-my-car/screens/CarPaymentScreen";
import PaymentSuccessScreen from "@/pages/sell-my-car/screens/PaymentSuccessScreen";
import PaymentFailedScreen from "@/pages/sell-my-car/screens/PaymentFailedScreen";
import CarBookingSuccessScreen from "@/pages/sell-my-car/screens/CarBookingSuccessScreen";
import CarRejectedScreen from "@/pages/sell-my-car/screens/CarRejectedScreen";
import CarLocationNotApprovedForInspectionScreen
    from "@/pages/sell-my-car/screens/CarLocationNotApprovedForInspectionScreen";
import {cancelSellTrade} from "@/apis/sell-my-car";
import useHelpers from "@hooks/useHelpers";
import useIsMobile from "@hooks/useIsMobile";
import {useSession} from "@/_MiniApps/auth/AuthContext";
import {trackEvents} from "@/common/events/events";
import {If} from "@componentsShared/Conditional/If";
import useIsWebView from "@hooks/useIsWebview";
import {CDN_LINK} from "@globalConfig";
import CarInitialScreen from "@/pages/sell-my-car/screens/CarInitialScreen";
import {URL_SELL_TRADE_LANDING_v2} from "@/pages/sell-trade-v2/sell-trade/constants";
import {getPlatformInfo} from "@/utils/GlobalJavascriptFunction";


const nonLayoutScreens: string[] = [
    SELL_CAR_SCREENS.BOOKING_SUCCESS,
    SELL_CAR_SCREENS.PAYMENT_SUCCESS,
    SELL_CAR_SCREENS.PAYMENT_FAILED,
    SELL_CAR_SCREENS.REJECTED,
    SELL_CAR_SCREENS.NOT_APPROVED_FOR_INSPECTION
];

const SellMyCarRoot = () => {
    const navigate = useNavigate();
    const [searchParams] = useSearchParams();
    const { isLoggedIn } = useSession();
    const {createUrl} = useHelpers();
    const isMobile = useIsMobile();

    // Prevent iOS overscroll/bounce that causes content to go beneath status bar (mobile only)
    useEffect(() => {
        if (!isMobile) return;

        const originalOverflow = document.body.style.overflow;
        const originalOverscroll = document.body.style.overscrollBehavior;
        const originalPosition = document.body.style.position;

        document.body.style.overflow = 'hidden';
        document.body.style.overscrollBehavior = 'none';
        document.body.style.position = 'fixed';
        document.body.style.width = '100%';

        return () => {
            document.body.style.overflow = originalOverflow;
            document.body.style.overscrollBehavior = originalOverscroll;
            document.body.style.position = originalPosition;
            document.body.style.width = '';
        };
    }, [isMobile]);

    // Redirect to login if user is not logged in and there's a request_id
    useEffect(() => {
        const requestId = searchParams.get('request_id');
        const status = searchParams.get('status');

        // If there's a request_id and user is not logged in, redirect to login
        // Don't redirect if payment has failed (we're redirecting to failed page anyway)
        if (requestId && !isLoggedIn && status !== 'failed') {
            // Preserve the current URL to return after login
            const returnUrl = encodeURIComponent(window.location.pathname + window.location.search);
            navigate(createUrl(`/user/signup`, {returnTo: returnUrl}), { replace: true });
        }
    }, [searchParams, isLoggedIn, navigate, createUrl]);

    return (
        <SellCarDataProvider>
            <ScreenNavigationProvider
                initialScreen={SELL_CAR_SCREENS.CAR_MAKE}
                baseKey="sell-car-flow"
                syncWithURL={true}
                urlParamName="step"
            >
                <SellCarLayoutWrapper />
            </ScreenNavigationProvider>
        </SellCarDataProvider>
    )
}

const SellCarLayoutWrapper = () => {
    const cancelModal = useBoolean();
    const {tShort} = useTranslation();
    const { state, actions: navActions } = useScreenNavigation();
    const [searchParams] = useSearchParams();
    const {state: carData, actions: dataActions} = useSellCarData();
    const requestId = searchParams.get('request_id');
    const [isCancelling, setIsCancelling] = useState(false);
    const {navigateToHard, createUrl} = useHelpers();
    const isWebView = useIsWebView();
    const { isLoggedIn } = useSession();
    const [hasFetchedStepData, setHasFetchedStepData] = useState(false);

    // Fetch step data at wrapper level to avoid circular dependency
    useEffect(() => {
        const status = searchParams.get('status');

        // Skip fetch if step data was already set (e.g., after submit in ContactInfoScreen)
        const hasExistingStepData = !!carData?.draftOrder?.currentStep;

        if (requestId && status !== 'failed' && isLoggedIn && !hasFetchedStepData && !hasExistingStepData) {
            setHasFetchedStepData(true);

            // Capture payment redirect params before clearing URL
            const paymentStatus = searchParams.get('status');
            const paymentMessage = searchParams.get('message');
            const moyasarId = searchParams.get('id');

            if (paymentStatus || paymentMessage || moyasarId) {
                dataActions.setPaymentRedirectParams({
                    status: paymentStatus || undefined,
                    message: paymentMessage || undefined,
                    moyasarId: moyasarId || undefined
                });
            }

            dataActions.fetchStepData().then((res) => {
                const currentStepKey = res?.current_step?.step_key;
                if (currentStepKey) {
                    const newURL = createUrl(`/site/sell-my-car`, {request_id: requestId});
                    window.history.replaceState({}, null, newURL);
                    navActions.navigateToScreen(currentStepKey);
                }
            });
        }
    }, [requestId, isLoggedIn, hasFetchedStepData, searchParams, dataActions, navActions, createUrl, carData?.draftOrder?.currentStep]);

    const handleCancelClick = () => {
        if (requestId) {
            const url = createUrl(URL_SELL_TRADE_LANDING_v2);
            navigateToHard(url);
            return;
        }
        cancelModal.setTrue();
    };

    const handleCancelConfirm = async () => {
        // If we have request_id, we're after contact info submission
        // Call cancel API
        if (requestId) {
            setIsCancelling(true);
            cancelModal.setFalse();
            // Navigate to landing page
            navigateToHard(URL_SELL_TRADE_LANDING_v2);
        } else {
            setIsCancelling(false);
            cancelModal.setFalse();
            trackEvents("sell_car_request_cancel", {
                platform: getPlatformInfo(),
                request_id: "null",
                cancel_stage: "pre_lead",
                cancellation_reason: "null"
            })
            navigateToHard(URL_SELL_TRADE_LANDING_v2);
        }
    };

    const handleCancelDismiss = () => {
        cancelModal.setFalse();
    };

    // Show loading screen while:
    // 1. carData is not loaded yet
    // 2. carData is loading
    // 3. SSR
    // 4. We have a request_id but haven't loaded step data yet (draftOrder.currentStep is null)
    //    Exception: Don't wait for step data if payment has failed (let redirect logic handle it)
    const paymentStatus = searchParams.get('status');
    const isPaymentFailed = paymentStatus === 'failed';
    const isWaitingForStepData = requestId && !carData?.draftOrder?.currentStep && !isPaymentFailed;

    if (!carData || carData?.isLoading || __IS_SSR__ || isWaitingForStepData) {
        return (
            <>
                <CarInitialScreen />
            </>
        )
    }

    // Check if current screen should be rendered without layout
    const isNonLayoutScreen = nonLayoutScreens.includes(state.currentScreen as string);
    // Render without layout for specific screens
    if (isNonLayoutScreen) {
        return (
            <>
                <Switch value={state.currentScreen}>
                    <Case value={SELL_CAR_SCREENS.BOOKING_SUCCESS}>
                        <CarBookingSuccessScreen/>
                    </Case>
                    <Case value={SELL_CAR_SCREENS.PAYMENT_SUCCESS}>
                        <PaymentSuccessScreen/>
                    </Case>
                    <Case value={SELL_CAR_SCREENS.REJECTED}>
                        <CarRejectedScreen/>
                    </Case>
                    <Case value={SELL_CAR_SCREENS.NOT_APPROVED_FOR_INSPECTION}>
                        <CarLocationNotApprovedForInspectionScreen/>
                    </Case>
                    <Default>
                        <CarInitialScreen/>
                    </Default>
                </Switch>
            </>
        );
    }

    // Render with layout for all other screens
    return (
        <>
            <SellTradeLayout>
                <If condition={!isWebView}>
                    <FLowHeader onCancel={handleCancelClick} />
                </If>
                <SellCarFlowContent />
                <CancelConfirmation
                    isOpen={cancelModal.value}
                    onClose={handleCancelDismiss}
                    haveClose={true}
                    title={tShort("sell_trade_v2/order_confirm_title", {ns: "web_sell_trade"})}
                    icon={CDN_LINK + "/assets/images/exclamation-mark.svg"}
                    description={tShort("sell_trade_v2/order_confirm_description", {ns: "web_sell_trade"})}
                    confirmButton={{
                        text: tShort("sell_trade_v2/confirm_order_button_text", {ns: "web_sell_trade"}),
                        variant: "primary",
                        action: handleCancelDismiss,
                    }}
                    cancelButton={{
                        text: tShort("sell_trade_v2/cancel_order_button_text", {ns: "web_sell_trade"}),
                        variant: "outline",
                        action: handleCancelConfirm,
                    }}
                />
            </SellTradeLayout>
        </>
    );
}

const SellCarFlowContent = () => {
    const { state, actions: navActions } = useScreenNavigation();
    const { state: sellCarState, actions: dataActions } = useSellCarData();
    const [searchParams] = useSearchParams();
    const navigate = useNavigate();
    const {createUrl} = useHelpers();
    const makeIdProcessedRef = useRef(false);

    // Handle payment failure redirect
    useEffect(() => {
        const status = searchParams.get('status');
        const message = searchParams.get('message');
        const requestId = searchParams.get('request_id');

        // If payment failed, redirect to payment failed page
        if (status === 'failed' && message && requestId) {
            navigate(createUrl(`/site/sell-my-car/payment-failed/${requestId}`), { replace: true });
        }
    }, [searchParams, navigate, createUrl]);

    // Check if all selection data is null and redirect to car make screen
    useEffect(() => {
        const requestId = searchParams.get('request_id');
        const makeId = searchParams.get('make_id');
        const { selection } = sellCarState;

        // Don't redirect if user has a request_id (post-contact-info flow)
        // Don't redirect if already on car make screen
        // Don't redirect if make_id exists in URL (make will be populated once brandsData loads)
        if (!requestId && !makeId && state.currentScreen !== SELL_CAR_SCREENS.CAR_MAKE) {
            // Check if all selection data (except selectedCityForInspection) is null
            const isSelectionEmpty =
                selection.make === null &&
                selection.model === null &&
                selection.extension === null &&
                selection.year === null &&
                selection.odometerRange === null &&
                selection.ownership === null;

            if (isSelectionEmpty) {
                navActions.navigateToScreen(SELL_CAR_SCREENS.CAR_MAKE);
            }
        }
    }, [sellCarState.selection, state.currentScreen, searchParams, navActions]);

    // Populate make from URL parameter if provided
    useEffect(() => {
        const makeId = searchParams.get('make_id');
        const requestId = searchParams.get('request_id');

        // Skip if already processed to prevent re-triggering on back navigation
        if (makeIdProcessedRef.current) {
            return;
        }

        // Only populate if make_id exists, brandsData is loaded, make is not already selected, and no request_id
        if (makeId && sellCarState.brandsData && !sellCarState.selection.make && !requestId) {
            const make = sellCarState.brandsData.makes.find(m => m.id === parseInt(makeId));

            if (make) {
                dataActions.selectMake(make);
                makeIdProcessedRef.current = true;

                // Automatically navigate to the next screen (car model) if we're on car make screen
                if (state.currentScreen === SELL_CAR_SCREENS.CAR_MAKE) {
                    navActions.navigateToScreen(SELL_CAR_SCREENS.CAR_MODEL);
                }
            }
        }
    }, [searchParams, sellCarState.brandsData, sellCarState.selection.make, dataActions, state.currentScreen, navActions]);

    // Prevent browser back button when request_id exists
    useEffect(() => {
        const requestId = searchParams.get('request_id');

        if (requestId) {
            const handlePopState = () => {
                // Push the current state back to prevent navigation
                window.history.pushState(null, '', window.location.href);
            };

            // Push initial state
            window.history.pushState(null, '', window.location.href);
            window.addEventListener('popstate', handlePopState);

            return () => {
                window.removeEventListener('popstate', handlePopState);
            };
        }
    }, [searchParams]);

    // Set up callback to clear forward data when navigating back
    useEffect(() => {
        navActions.setOnNavigateBack((targetScreen: string) => {
            dataActions.clearForwardDataFromScreen(targetScreen);

            // When navigating back to CAR_MAKE, remove make_id from URL
            // Note: We intentionally do NOT reset makeIdProcessedRef here to prevent
            // a race condition where stale searchParams could trigger re-navigation to car-model
            if (targetScreen === SELL_CAR_SCREENS.CAR_MAKE) {
                const url = new URL(window.location.href);
                if (url.searchParams.has('make_id')) {
                    url.searchParams.delete('make_id');
                    window.history.replaceState(window.history.state, '', url.toString());
                }
            }
        });

        // Cleanup on unmount
        return () => {
            navActions.setOnNavigateBack(null);
        };
    }, [navActions, dataActions]);

    return (
        <FlowBody expandable={false} isExpanded={false}>
            <Switch value={state.currentScreen}>
                <Case value={SELL_CAR_SCREENS.CAR_INITIAL}>
                    <CarInitialScreen />
                </Case>
                <Case value={SELL_CAR_SCREENS.CAR_MAKE}>
                    <CarBrandScreen />
                </Case>
                <Case value={SELL_CAR_SCREENS.CAR_MODEL}>
                    <CarModelScreen />
                </Case>
                <Case value={SELL_CAR_SCREENS.CAR_EXTENSION}>
                    <CarTrimScreen />
                </Case>
                <Case value={SELL_CAR_SCREENS.CAR_YEAR}>
                    <CarYearScreen />
                </Case>
                <Case value={SELL_CAR_SCREENS.CONTACT_INFO}>
                    <ContactInfoScreen />
                </Case>
                <Case value={SELL_CAR_SCREENS.CAR_ODOMETER}>
                    <CarOdometerScreen />
                </Case>
                <Case value={SELL_CAR_SCREENS.CAR_OWNERSHIP}>
                    <CarOwnerShipScreen />
                </Case>
                <Case value={SELL_CAR_SCREENS.ESTIMATED_PRICE}>
                    <EstimatedPriceScreen />
                </Case>
                <Case value={SELL_CAR_SCREENS.CAR_LOCATION_PICKED}>
                    <CarLocationPickedScreen />
                </Case>
                <Case value={SELL_CAR_SCREENS.CAR_BOOKING_DATE_TIME}>
                    <CarBookingDateTime />
                </Case>
                <Case value={SELL_CAR_SCREENS.FEES_PAYMENT}>
                    <CarPaymentScreen />
                </Case>
                <Case value={SELL_CAR_SCREENS.PAYMENT_SUCCESS}>
                    <PaymentSuccessScreen />
                </Case>
                <Case value={SELL_CAR_SCREENS.PAYMENT_FAILED}>
                    <PaymentFailedScreen />
                </Case>
                <Default>
                    <CarInitialScreen />
                </Default>
            </Switch>
        </FlowBody>
    )
}

export default SellMyCarRoot;