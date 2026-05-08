import {useEffect, useMemo, useState} from "react";
import {useForm} from "react-hook-form";
import {zodResolver} from "@hookform/resolvers/zod";
import {z as zod, z} from "zod";
import {useScreenNavigation} from "@/common/Contexts/ScreenNavigationContext";
import {SubmittedContactInfo, useSellCarData} from "@/common/Contexts/SellCarDataContext";
import {useTranslation} from "@i18n";
import {useLang} from "@/common/Contexts/LanguageContext";
import {searchCities} from "@/pages/sell-my-car/utils/citySearchHelper";
import {Form} from "@/common/HOCs/rhf/form-provider/FormProvider";
import RHFTextField from "@/common/HOCs/rhf/text/RHFTextField";
import RHFInputPhoneNumber from "@/common/HOCs/rhf/phone-number/RHFInputPhoneNumber";
import ContactInfoLabel from "@/pages/sell-my-car/components/ContactInfoLabel";
import RHFDrawerSelect from "@/common/HOCs/rhf/drawer-select/RHFDrawerSelect";
import RHFDialogSelect from "@/common/HOCs/rhf/dialog-select/RHFDialogSelect";
import {City, getAllCities} from "@/pages/price-offer/price-offer-helper";
import RHFCheckbox from "@/common/HOCs/rhf/checkbox/RHFCheckbox";
import {CDN_LINK} from "@globalConfig";
import {DrawerPortal} from "@/components/Drawer";
import useBoolean from "@hooks/useBoolean";
import {Drawer} from "vaul";
import SellTradeTermsAr from "../../../../data/sell-trade-terms/ar.json"
import SellTradeTermsEn from "../../../../data/sell-trade-terms/en.json"
import {Icon} from "@syarahtech/ui";
import Markdown from "markdown-to-jsx";
import {Conditional} from "@componentsShared/Conditional/Conditional";
import useIsMobile from "@hooks/useIsMobile";
import {Then} from "@componentsShared/Conditional/Then";
import {Else} from "@componentsShared/Conditional/Else";
import {Dialog, DialogContent} from "@/components/Dialog";
import {useSession} from "@/_MiniApps/auth/AuthContext";
import OtpVerification from "@/_MiniApps/auth/ui/OTP/OtpVerification";
import {getStep, sendSellTrade, SubmitContactInfoData, submitSellTradeStep} from "@/apis/sell-my-car";
import {useNavigate, useSearchParams} from "react-router-dom";
import FlowButton from "@/pages/sell-my-car/components/FlowButton";
import useHelpers from "@hooks/useHelpers";
import {SELL_CAR_SCREENS} from "@/pages/sell-my-car/constants/screens";
import {toast} from "sonner";
import FLowLoadingSpinner from "@/pages/sell-my-car/components/FLowLoadingSpinner";
import FLowFixedContainer from "@/pages/sell-my-car/components/FLowFixedContainer";
import {getPlatformInfo} from "@/utils/GlobalJavascriptFunction";
import {trackEvents} from "@/common/events/events";
import {twMerge} from "tailwind-merge";

const ContactInfoSchema = z.object({
  name: z.string().min(1, "fields/required").min(3, "sell_car_v2_validation/full_name_length")
      .refine((value) => {
       const regexExp =  /^[a-zA-Zأ-ي\s]+$/;
       return regexExp.test(value)
      }, {message: "sell_car_v2_validation/special_characters"}),
  phone: z
    .string()
    .min(1, "fields/required")
    .superRefine((value, ctx) => {
      if (value.startsWith('05')) {
        if (value.length > 3 && (value.length !== 10 || !/^05\d{8}$/.test(value))) {
          ctx.addIssue({
            code: zod.ZodIssueCode.custom,
            message: "sell_car_v2_validation/phone_with_05_must_be_10",
          });
        }
      } else if (value.startsWith('5')) {
        if (value.length > 3 && (value.length !== 9 || !/^5\d{8}$/.test(value))) {
          ctx.addIssue({
            code: zod.ZodIssueCode.custom,
            message: "sell_car_v2_validation/phone_with_5_must_be_9",
          });
        }
      } else if (value.startsWith('0') && value.length < 3) {
        return;
      }
      else {
        ctx.addIssue({
          code: zod.ZodIssueCode.custom,
          message: "sell_car_v2_validation/phone_must_start_with_5",
        });
      }
    }),
  city: z.object({
    id: z.string(),
    name_en: z.string(),
    name_ar: z.string(),
  }).nullable().refine((val) => val !== null, {
    message: "fields/required",
  }),
  send_whatsapp_notification: zod.boolean().optional()
});

type ContactInfoFormData = z.infer<typeof ContactInfoSchema>;

const ContactInfoScreen = () => {
  const { actions } = useScreenNavigation();
  const { state: carData, actions: dataActions } = useSellCarData();
  const { setIsOtpVisible } = dataActions;
  const { tShort } = useTranslation();
  const lang  = useLang();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const termsModal = useBoolean();
  const isMobile = useIsMobile();
  const { isLoggedIn, user: userData } = useSession();
  // OTP and submission state
  const [showOtp, setShowOtp] = useState(false);
  const [submissionLoading, setSubmissionLoading] = useState(false);
  const [pendingFormData, setPendingFormData] = useState<ContactInfoFormData | null>(null);

  // Sync OTP visibility with context for FlowStepMeta to hide tags
  useEffect(() => {
    setIsOtpVisible(showOtp);
    return () => setIsOtpVisible(false);
  }, [showOtp, setIsOtpVisible]);
  const {navigateTo} = useHelpers();
  const {createUrl} = useHelpers();
  // Check if there's a request_id in URL
  const requestId = searchParams.get("request_id");

  const termsContent = useMemo(() => {
    if (lang === 'ar') {
      return {
        title: SellTradeTermsAr.title,
        description: SellTradeTermsAr.description
      }
    }
    return  {
      title: SellTradeTermsEn.title,
      description: SellTradeTermsEn.description
    }
  },[lang]);

  // Helper function to track sell_car_contact_submit event
  const trackSellCarContactSubmit = (
    formData: ContactInfoFormData,
    status: "success" | "fail",
    failReason?: "attempts_limit" | "not_eligible"
  ) => {
      const cityName = formData.city?.name_ar;

    trackEvents("sell_car_contact_submit", {
      car_make: carData.selection.make?.name || "",
      car_model: carData.selection.model?.name || "",
      car_trim: carData.selection.extension?.name || "",
      car_year: carData.selection.year?.toString() || "",
      car_odometer_range: carData.selection.odometerRange?.range_ar || "",
      ownership_type: carData.selection.ownership || "",
      car_city: cityName || "",
      inspection_city: cityName || "",
      status,
      fail_reason: failReason || "",
      platform: getPlatformInfo(),
      version: "3"
    });
  };

  // Get approved cities for inspection
  const cities = useMemo(() => getAllCities(), []);

  const defaultValues = useMemo(
    () => ({
      name: carData?.draftOrder.contactInfo?.name || carData?.draftOrder?.currentStep?.data?.seller_name || "",
      phone: userData?.phone_number || carData?.draftOrder.contactInfo?.phone || "",
      city: carData?.selection?.selectedCityForInspection || null,
      send_whatsapp_notification: true
    }),
    [userData?.phone_number, carData?.draftOrder?.contactInfo, carData?.selection?.selectedCityForInspection]
  );

  const methods = useForm<ContactInfoFormData>({
    mode: "all",
    resolver: zodResolver(ContactInfoSchema),
    defaultValues,
  });

  const {
    handleSubmit,
    formState: { isSubmitting, isValid },
    watch,
    trigger,
  } = methods;

  // Trigger validation on mount if there are pre-filled values
  useEffect(() => {
    if (defaultValues.name) {
      trigger("name");
    }
  }, []);

  // Watch the selected city
  const selectedCity = watch("city");

  useEffect(() => {
    if (selectedCity) {
      dataActions.setCityForInspection(selectedCity);
    }
  }, [selectedCity]);

  // Function to update contact info when request_id exists
  const handleUpdateContactInfo = async (formData: ContactInfoFormData) => {
    if (!requestId) return;

    setSubmissionLoading(true);
    try {
      const submitData: SubmitContactInfoData = {
        request_id: requestId,
        seller_name: formData.name,
        city_id: parseInt(formData.city?.id || "0"),
      };

      const res = await submitSellTradeStep(submitData);

      if (res?.data) {
        // Get next step and navigate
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

          window.history.replaceState({}, null, newURL);
          actions.navigateToScreen(currentStepKey);
          navigate(newURL, {replace: true});
        }

        // Track success event
        trackSellCarContactSubmit(formData, "success");
      }
    } catch (error) {
      console.error("Update contact info error:", error);
      alert("An error occurred while updating. Please try again.");
    } finally {
      setSubmissionLoading(false);
      setShowOtp(false);
      setPendingFormData(null);
    }
  };

  // Function to call SendSellTrade API
  const handleSendSellTrade = async (formData: ContactInfoFormData) => {
    // If request_id exists, use update API instead
    if (requestId) {
      return handleUpdateContactInfo(formData);
    }

    setSubmissionLoading(true);
    try {
      const res = await sendSellTrade({
        seller_name: formData.name,
        seller_mobile: formData.phone,
        car_make_id: carData.selection.make?.id || 0,
        car_model_id: carData.selection.model?.id || 0,
        car_trim_id: carData.selection.extension?.id,
        year: carData.selection.year.toString(),
        odometer_range_id: carData?.selection?.odometerRange?.name,
        city_id: parseInt(formData.city?.id || "0"),
        send_whatsApp_notification: formData.send_whatsapp_notification ? "1" : "0",
        ownership_type: carData.selection.ownership,
      });

      const { code, data: responseData } = res?.data || {};

      if (code == 200 && responseData?.request_id == null) {
        toast.error(responseData?.messageDescription, {position: "top-center"});
      }
      // Handle response
      switch (code) {
        case 240:
          trackSellCarContactSubmit(formData, "fail", "attempts_limit");
          alert(responseData?.message?.title || "Attempts limit exceeded");
          break;
        case 230:
          trackSellCarContactSubmit(formData, "fail", "not_eligible");
          navigateTo("/site/sell-my-car/rejected");
          break;
        default:
          // Save draft order
          const contactInfo: SubmittedContactInfo = {
            name: formData.name,
            phone: formData.phone,
            cityId: formData.city?.id || "",
            cityName: lang === "ar" ? (formData.city?.name_ar || "") : (formData.city?.name_en || ""),
            sendWhatsappNotification: formData.send_whatsapp_notification || false
          };

          dataActions.setDraftOrder(responseData?.request_id, contactInfo);

          // Get next step and navigate
          const landingPageParam = searchParams.get("landing_page");
          const getStepParams: any = {request_id: responseData?.request_id};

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
            const urlParams: any = {request_id: responseData?.request_id};
            if (landingPageParam === "true") {
              urlParams.landing_page = "true";
            }
            const newURL = createUrl("/site/sell-my-car", urlParams);

            window.history.replaceState({}, null, newURL)
            actions.navigateToScreen(currentStepKey);
            // Navigate to the new URL
            navigate(newURL, {replace: true});
          }

          // Track success event
          trackSellCarContactSubmit(formData, "success");
          break;
      }
    } catch (error) {
      console.error("Submission error:", error);
      alert("An error occurred. Please try again.");
    } finally {
      setSubmissionLoading(false);
      setShowOtp(false);
      setPendingFormData(null);
    }
  };

  // Function to verify OTP and submit
  const handleVerifyOtp = async () => {
    if (pendingFormData) {
      await handleSendSellTrade(pendingFormData);
    }
  };

  // Normalize phone number to always start with 0
  const normalizePhone = (phone: string) => {
    return phone.startsWith('0') ? phone : `0${phone}`;
  };

  // Main submit handler
  const onSubmit = handleSubmit(async (data: ContactInfoFormData) => {
    // Normalize phone number to always start with 0
    const normalizedData = {
      ...data,
      phone: normalizePhone(data.phone)
    };

    // Check if selected city is approved for inspection
    if (normalizedData.city) {
      const cityData = cities.find(c => c.id === normalizedData.city?.id);
      if (cityData && !cityData.approved_for_inspection) {
        // Save form data before navigating away so it persists when coming back
        const contactInfo: SubmittedContactInfo = {
          name: normalizedData.name,
          phone: normalizedData.phone,
          cityId: normalizedData.city?.id || "",
          cityName: lang === "ar" ? (normalizedData.city?.name_ar || "") : (normalizedData.city?.name_en || ""),
          sendWhatsappNotification: normalizedData.send_whatsapp_notification || false
        };
        dataActions.setContactInfo(contactInfo);

        // Track fail event - city not approved for inspection

        // Navigate to location not approved screen and stop submission
        actions.navigateToScreen(SELL_CAR_SCREENS.NOT_APPROVED_FOR_INSPECTION);
        return;
      }
    }

    // Check if user is logged in
    if (isLoggedIn) {
      // User is logged in - directly submit
      await handleSendSellTrade(normalizedData);
    } else {
      // User not logged in - show OTP screen
      setPendingFormData(normalizedData);
      setShowOtp(true);
    }
  });

  // If showing OTP, render standalone OTP screen
  if (showOtp && pendingFormData) {
    return (
      <div id="sell-car-contact-otp-screen" className="p-4 h-full relative">
        <OtpVerification
          source={"sell_trade"}
          after_verify_callback={handleVerifyOtp}
          phone_number={pendingFormData.phone}
          scenario={"signup"}
          onEditNumber={() => {
            setShowOtp(false);
            setPendingFormData(null);
          }}
          design={{
            className: "",
            btnText: tShort("phone_number_verification", { ns: "otp_screen" }),
            label: tShort("enter_code_sent_to", { ns: "otp_screen" }),
          }}
          LoaderComponent={
            <>
              <FLowLoadingSpinner />
            </>
          }

        />
      </div>
    );
  }

  return (
    <div id="sell-car-contact-screen" className="p-4 h-full relative">
      <Form methods={methods} onSubmit={onSubmit}>
        <div id="sell-car-contact-form" className="space-y-4">
          <div id="sell-car-contact-name-field" className="flex flex-col gap-2">
            <ContactInfoLabel>
              {tShort("sell_trade_v2/full_name", {ns: "web_sell_trade"})}
            </ContactInfoLabel>
            <div>
              <RHFTextField
                  name="name"
                  placeholder={tShort("sell_trade_v2/full_name_placeholder", {ns: "web_sell_trade"})}
                  className="w-full border border-solid border-gray-echo placeholder:text-sm placeholder:text-[#A3AFC0] text-base text-gray-text p-3 rounded-lg"
              />
            </div>
          </div>

          <div id="sell-car-contact-phone-field" className="flex flex-col gap-2">
            <ContactInfoLabel>
              {tShort("sell_trade_v2/phone_label", {ns: "web_sell_trade"})}
            </ContactInfoLabel>
            <RHFInputPhoneNumber
                name="phone"
                lang={lang=='ar'? "ar": "en"}
                placeholder={tShort("sell_trade_v2/phone_placeholder", {ns: "web_sell_trade"})}
                haveLabel={false}
                autoComplete={"off"}
                disabled={isLoggedIn}
                maxLength={10}
                className="placeholder:!text-[#A3AFC0] placeholder:!text-base !text-base !text-gray-text disabled:bg-gray-100 disabled:cursor-not-allowed"
            />
          </div>
          <div id="sell-car-contact-city-field" className="flex flex-col gap-2">
            <ContactInfoLabel>
              {tShort("sell_trade_v2/city_label", {ns: "web_sell_trade"})}
            </ContactInfoLabel>
            <Conditional condition={isMobile}>
              <Then>
                <RHFDrawerSelect<City>
                    name="city"
                    id="sell-car-contact-city-select"
                    options={cities}
                    searchFunction={searchCities}
                    getDisplayName={(city: City) => lang === "ar" ? city.name_ar : city.name_en}
                    placeholder={tShort("sell_trade_v2/city_placeholder", {
                      ns: "web_sell_trade",
                    })}
                    searchPlaceholder={tShort("sell_trade_v2/search_cities", {
                      ns: "web_sell_trade",
                    })}
                    drawerTitle={tShort("sell_trade_v2/select_city_title", {
                      ns: "web_sell_trade",
                    })}
                />
              </Then>
              <Else>
                <RHFDialogSelect<City>
                    name="city"
                    id="sell-car-contact-city-select"
                    options={cities}
                    searchFunction={searchCities}
                    getDisplayName={(city: City) => lang === "ar" ? city.name_ar : city.name_en}
                    placeholder={tShort("sell_trade_v2/city_placeholder", {
                      ns: "web_sell_trade",
                    })}
                    searchPlaceholder={tShort("sell_trade_v2/search_cities", {
                      ns: "web_sell_trade",
                    })}
                    dialogTitle={tShort("sell_trade_v2/select_city_title", {
                      ns: "web_sell_trade",
                    })}
                />
              </Else>
            </Conditional>
          </div>
          <label id="sell-car-contact-whatsapp-field" className="flex items-center gap-3 cursor-pointer group">
            <div
                className="relative inline-flex items-center [&_input[type=checkbox]]:!block [&_input[type=checkbox]]:!opacity-0 [&_input[type=checkbox]]:!absolute [&_input[type=checkbox]]:!w-11 [&_input[type=checkbox]]:!h-6 [&_input[type=checkbox]]:!cursor-pointer [&_input[type=checkbox]]:!z-10 [&_.boxDummy]:hidden [&_input[type=checkbox]:checked~div]:bg-primary [&_input[type=checkbox]:checked~div>div]:translate-x-5 [&_input[type=checkbox]:checked~div>div]:rtl:-translate-x-5 [&_input[type=checkbox]:checked~.checkbox-box]:!bg-primary">
              <RHFCheckbox name="send_whatsapp_notification"
                           boxDummyClassName="!bg-check-icon bg-no-repeat bg-position-center bg-contain checkbox-box"/>
            </div>
            <div className="flex items-center gap-3">
              <img
                  id="sell-car-contact-whatsapp-icon"
                  src={CDN_LINK + "/assets/images/wpImg.svg"}
                  alt="whatsapp"
                  width={24}
                  height={24}
                  className="flex-shrink-0"
              />
              <span id="sell-car-contact-whatsapp-text" className="text-sm text-gray-text">
                {tShort("sell_trade_v2/receive_whats_notification", {
                  ns: "web_sell_trade",
                })}
              </span>
            </div>
          </label>
          <FLowFixedContainer>
            <div className="md:relative md:max-w-[340px] md:mx-auto md:gap-5 md:!mt-[90px]">
              <FlowButton
                  type={"button"}
                  disabled={isSubmitting || !isValid || submissionLoading}
                  onClick={onSubmit}
                  className="w-full md:min-w-[360px]"
              >
                <Conditional condition={isSubmitting || submissionLoading}>
                  <Then>
                    <FLowLoadingSpinner/>
                  </Then>
                  <Else>
                    {tShort("sell_trade_v2/submit", {
                      ns: "web_sell_trade",
                    })}
                  </Else>
                </Conditional>
              </FlowButton>
            </div>

            <div id="sell-car-contact-terms" className="w-full flex items-center justify-center gap-0.5">
              <span
                  id="sell-car-contact-terms-text"
                  className="text-xs md:text-sm font-semibold text-gray-causeway leading-6">{tShort("sell_trade_v2/terms_initial")}</span>
              <span
                  id="sell-car-contact-terms-link"
                  className="text-xs font-semibold md:text-sm text-primary-new leading-6 cursor-pointer"
                  onClick={termsModal.setTrue}
              >
                {tShort("sell_trade_v2/terms_click")}
              </span>
            </div>
          </FLowFixedContainer>
        </div>
      </Form>
      <Conditional condition={isMobile}>
        <Then>
          <Drawer.Root
              open={termsModal.value}
              onOpenChange={termsModal.setTrue}
              onClose={termsModal.setFalse}
              snapPoints={[1]}
              modal={false}
              dismissible={false}
          >
            <DrawerPortal>
              <Drawer.Overlay className="fixed inset-0 bg-black/40 z-[9998]"/>
              <Drawer.Content
                  className="bg-white flex flex-col rounded-t-[10px] h-full after:!h-fit mt-24 fixed bottom-0 left-0 right-0 z-[9999] overflow-y-auto">
                <TermsContent
                    title={termsContent.title}
                    description={termsContent.description}
                    onDismiss={termsModal.setFalse}
                />
              </Drawer.Content>
            </DrawerPortal>
          </Drawer.Root>
        </Then>
        <Else>
          <Dialog open={termsModal.value} onOpenChange={termsModal.toggle}>
            <DialogContent className="max-w-md max-h-[80vh] flex flex-col p-0 gap-0" haveClose={false}>
              <TermsContent
                  title={termsContent.title}
                  description={termsContent.description}
                  onDismiss={termsModal.setFalse}
              />
            </DialogContent>
          </Dialog>
        </Else>
      </Conditional>
    </div>
  );
};

type TermsContentProps = {
  title: string;
  description: string;
  onDismiss: () => void;
}

const TermsContent = ({
  title,
  description,
  onDismiss
}:TermsContentProps) => {
  return (
      <>
        <div className="flex flex-col gap-6 overflow-x-scroll">
          <div className="flex items-center justify-between p-4 sticky top-0 bg-white md:rounded-lg">
            <h3 className="font-bold text-xl leading-8 text-primary-new">
              {title}
            </h3>
            <div
                onClick={onDismiss}
            >
              <Icon
                  icon="material-symbols--close-small-outline-rounded"
                  width={6}
                  height={6}
                  className="text-black-primary cursor-pointer"
              />
            </div>
          </div>
          <div
              className={twMerge(
                  "p-4 pt-0 text-[#00143C] leading-6 [&>strong]:text-sm [&>strong]:leading-[25px] [&>strong]:text-primary-new [&>strong]:block [&>strong]:mb-2.5 [&_ol+strong]:mt-10 [&>p]:text-sm [&>p]:text-primary-new [&_p>strong]:text-primary-new [&_p>strong]:text-sm [&_ol]:list-decimal [&_ol]:p-0 [&_ol]:ps-4 [&_ol>li]:text-sm [&_ol>li]:mb-2.5 [&_ol>li]:leading-[22px]",
                  "max-h-[calc(100%-64px)] overflow-y-auto"
              )}>
            <Markdown>
              {description}
            </Markdown>
          </div>
        </div>
      </>
  )
}

export default ContactInfoScreen;
