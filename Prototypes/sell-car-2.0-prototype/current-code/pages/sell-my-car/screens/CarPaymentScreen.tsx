import {FC, useEffect, useMemo, useRef, useState} from "react";
import {useSellCarData} from "@/common/Contexts/SellCarDataContext";
import {useScreenNavigation} from "@/common/Contexts/ScreenNavigationContext";
import {useTranslation} from "@i18n";
import useHelpers from "@hooks/useHelpers";
import usePaymentHook from "@/pages/checkout/CheckoutV2/hooks/usePaymentHook";
import {MoyasarPaymentSession} from "@/apis/checkout/createSession";
import useIsIOS from "@hooks/useIsIOS";
import "./MoyasarSellTradeStyleOverRide.css";
import {If} from "@componentsShared/Conditional/If";
import SAR from "@componentsShared/SAR/SAR";
import {SELL_CAR_SCREENS} from "@/pages/sell-my-car/constants/screens";
import useWebview from "@hooks/useWebview";
import FLowLoadingSpinner from "@/pages/sell-my-car/components/FLowLoadingSpinner";
import {getStepValidation} from "@/apis/sell-my-car";
import useBFCacheBuster from "@hooks/useBFCacheBuster";
import useIsWebView from "@hooks/useIsWebview";

const DIV_ID = ".mysr-form";

const CarPaymentScreen: FC = () => {
  useBFCacheBuster();
  const divRef = useRef(null);
  const is_ios = useIsIOS();
  const { navigateTo } = useHelpers();
  const { tShort } = useTranslation();
  const { state, actions } = useSellCarData();
  const { actions: navActions } = useScreenNavigation();

  const [paymentSession, setPaymentSession] = useState<MoyasarPaymentSession | null>(null);
  const [gatewayType, setGatewayType] = useState<"moyasar" | "checkout.com">("moyasar");
  const [paymentFailed, setPaymentFailed] = useState(true);

  // Get payment redirect params from context (saved by SellMyCarRoot before clearing URL)
  const paymentRedirectParams = state?.draftOrder?.paymentRedirectParams;

  // Fallback to URL params if context is empty
  const queryParams = new URLSearchParams(location.search);
  const statusArray = queryParams.getAll("status");
  const messageArray = queryParams.getAll("message");
  const requestIdArray = queryParams.getAll("request_id");
  const status = paymentRedirectParams?.status || (statusArray.length > 0 ? statusArray[statusArray.length - 1] : undefined);
  const message = paymentRedirectParams?.message || (messageArray.length > 0 ? messageArray[messageArray.length - 1] : undefined);
  const urlRequestId = requestIdArray.length > 0 ? requestIdArray[requestIdArray.length - 1] : undefined;
  const webview = useWebview();
  const isWebView = useIsWebView();

  const height = useMemo(() => {
    if (__IS_SSR__) {
      return "fit-content";
    }
    if (isWebView) {
      return  "fit-content";
    }
    return (window?.innerHeight - 160) + "px";
  }, [isWebView, __IS_SSR__])

  // Handle payment success/failure from redirect
  useEffect(() => {
    // Use requestId from context or fallback to URL param
    const requestId = state?.draftOrder?.requestId || urlRequestId;

    if (status === "paid" && message === "APPROVED") {
      // Add delay to wait for webhook to update the backend
      const delay = setTimeout(() => {
        // Navigate to payment success screen (which will fetch next step from backend)
        webview.openScreen("payment_success", {request_id: requestId}).then();

        navActions.navigateToScreen(SELL_CAR_SCREENS.PAYMENT_SUCCESS);
      }, 2000);

      return () => clearTimeout(delay);
    } else if (status && requestId) {
      const delay = setTimeout(() => {
        // Redirect to payment failed page
        webview.openScreen("payment_failed", {request_id: requestId}).then();

        // Redirect to dedicated payment failed page
        navigateTo(`/site/sell-my-car/payment-failed/${requestId}`);
      }, 2000);
    }
  }, [status, message, navActions, webview, state?.draftOrder?.requestId, urlRequestId, navigateTo]);

  const on_initiating = async function (): Promise<boolean | {} | { description?: string; callback_url?: string }> {
    const requestId = state?.draftOrder?.requestId || urlRequestId;

    if (!requestId) {
      return false;
    }

    try {
      const response = await getStepValidation({ request_id: requestId });

      return response?.step_key === SELL_CAR_SCREENS.FEES_PAYMENT;


    } catch {
      console.log("Payment session validation failed");
      return false;
    }
  };

  const on_completed = async function (): Promise<void> {
    // Payment completion handling can be added here if needed
  };

  // Payment component that only renders when we have valid payment session
  const PaymentComponent = () => {
    if (!paymentSession) return null;

    usePaymentHook({
      divSelector: DIV_ID,
      paymentSession: paymentSession,
      events: { on_initiating, on_completed },
      template: {
        payButtonText: tShort("sell_trade_v2/complete_payment", { ns: "web_sell_trade" }),
      },
      internvalTimeoutSeconds: 5,
      gatewayType: gatewayType,
    });

    return null;
  };

  useEffect(() => {
    if (divRef.current) {
      // Setting styles with `!important`
      divRef.current.style.setProperty("max-width", "100%", "important");
    }
  }, []);

  // Fetch step data on mount only if payment info is not already loaded
  useEffect(() => {
    const fetchData = async () => {
      // Skip if payment info already exists (loaded from previous screen)
      if (state?.draftOrder?.currentStep?.data?.payment_info) {
        return;
      }
      if (actions?.fetchStepData) {
        await actions.fetchStepData();
      }
    };
    fetchData();
  }, []);

  // Extract payment info from step data
  useEffect(() => {
    const paymentInfo = state?.draftOrder?.currentStep?.data?.payment_info;

    if (paymentInfo) {
      setPaymentSession(paymentInfo.paymentSession);
      setGatewayType(paymentInfo.gateway_type || "moyasar");
    }

    // Cleanup: Reset payment session state when component unmounts
    return () => {
      setPaymentSession(null);
      setGatewayType("moyasar");
    };
  }, [state?.draftOrder?.currentStep]);


  // Show loader while fetching step data
  if (state?.draftOrder?.isLoadingStepData) {
    return (
      <div className="p-4 flex items-center justify-center h-full">
        <FLowLoadingSpinner />
      </div>
    );
  }

  // Show loader only for successful payment redirect
  if (status === "paid" && message === "APPROVED") {
    return (
      <div className="p-4 flex items-center justify-center h-full">
        <FLowLoadingSpinner />
      </div>
    );
  }

  const handleRetryPayment = () => {
    // Remove status and message params from URL to retry payment
    const url = new URL(window.location.href);
    url.searchParams.delete("status");
    url.searchParams.delete("message");
    window.location.href = url.toString();
  };

  const paymentAmount = state?.draftOrder?.currentStep?.data?.fees_amount || 0;
  const carName = state?.draftOrder?.currentStep?.data?.car_name;


  return (
    <div id="sell-car-payment-screen" className="relative p-4 md:p-6"
      style={{maxHeight: height, overflowY: "auto"}}
    >
      <style>{`
        .mysr-form div#mysr #mysr-form-submit {
          position: relative;
          
        }
        .mysr-form div#mysr #mysr-cc-name, 
        .mysr-form div#mysr #mysr-cc-number,
        .mysr-form div#mysr #mysr-cc-exp,
        .mysr-form div#mysr #mysr-cc-csc {
          font-size: 16px !important;
      
        }
        .mysr-form div#mysr #mysr-cc-name:placeholder,
          .mysr-form div#mysr #mysr-cc-number:placeholder,
          .mysr-form div#mysr #mysr-cc-exp:placeholder,
          .mysr-form div#mysr #mysr-cc-csc:placeholder {
          font-size: 16px !important;
        }
        
      `}</style>
      {/* Car Info Card */}
      <div id="sell-car-payment-car-info" className="rounded border border-solid border-gray-echo bg-white flex flex-col mb-10">
        {/* Car Name */}
        <If condition={!!carName}>
          <h4 id="sell-car-payment-car-name" className="p-4 text-black-primary text-base font-bold leading-6 text-start border-b border-solid border-gray-echo md:text-xl">
            {carName}
          </h4>
        </If>
        <If condition={!!paymentAmount}>
          <div id="sell-car-payment-fees-section" className="p-3 flex items-center justify-between border-t border-gray-echo">
            <strong id="sell-car-payment-fees-label" className="text-black-primary text-sm font-bold leading-6 md:text-xl">
              {tShort("sell_trade_v2/inspection_fees", {ns: "web_sell_trade"})}
            </strong>
            <div className="flex flex-col">
              <div className="text-primary-new text-xl font-bold flex items-center justify-between">
                <p id="sell-car-payment-fees-amount" className="text-success font-bold text-base md:text-2xl">
                  {paymentAmount}
                </p>
                <SAR className="text-success text-base md:text-2xl"/>
              </div>
              <p id="sell-car-payment-fees-note" className="text-start text-black-primary text-[10px] leading-4 md:text-sm">
                {tShort("sell_trade_v2/not_refundable", {ns: "web_sell_trade"})}
              </p>
            </div>
          </div>
        </If>
      </div>

      {/* iOS Payment Method Label */}
      {is_ios && (
          <strong id="sell-car-payment-method-label" className="block text-center text-gray-text text-sm font-bold leading-6 mb-6">
            {tShort("sell_trade_v2/choose_payment_method", {ns: "web_sell_trade" })}
        </strong>
      )}

      {/* Moyasar Payment Form Container */}
      <div id="sell-car-payment-form-container" ref={divRef} className="mysr-form w-full" style={{ maxWidth: "100%" }}></div>

      <PaymentComponent />
    </div>
  );
};

export default CarPaymentScreen;
