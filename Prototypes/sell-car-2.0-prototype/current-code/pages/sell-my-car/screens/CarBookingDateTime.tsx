import {Calendar} from "@/components/Calendar/Calendar";
import {useEffect, useMemo, useState} from "react";
import {ar, enUS} from "react-day-picker/locale"
import {useSellCarData} from "@/common/Contexts/SellCarDataContext";
import {Matcher} from "react-day-picker";
import {useTranslation} from "@i18n";
import {format, getDate, getUnixTime} from "date-fns";
import {arSA} from "date-fns/locale/ar-SA";
import {twMerge} from "tailwind-merge";
import {Conditional} from "@componentsShared/Conditional/Conditional";
import {Then} from "@componentsShared/Conditional/Then";
import {Else} from "@componentsShared/Conditional/Else";
import FlowButton from "@/pages/sell-my-car/components/FlowButton";
import useIsMobile from "@hooks/useIsMobile";
import {AvailableTime, submitDateTime} from "@/apis/sell-my-car";
import {useNavigate, useSearchParams} from "react-router-dom";
import {useScreenNavigation} from "@/common/Contexts/ScreenNavigationContext";
import FLowLoadingSpinner from "@/pages/sell-my-car/components/FLowLoadingSpinner";
import {trackEvents} from "@/common/events/events";
import FLowFixedContainer from "@/pages/sell-my-car/components/FLowFixedContainer";
import {useLang} from "@/common/Contexts/LanguageContext";
import useHelpers from "@hooks/useHelpers";
import {getPlatformInfo} from "@/utils/GlobalJavascriptFunction";

const CarBookingDateTime = () => {
    const {state, actions} = useSellCarData();
    const [date, setDate] = useState<Date | undefined>(undefined);
    const [isLoading, setIsLoading] = useState(true);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const {tShort} = useTranslation();
    const [selectedTime, setSelectedTime] = useState<AvailableTime | null>(null);
    const isMobile = useIsMobile();
    const [searchParams] = useSearchParams();
    const {actions: screenActions} = useScreenNavigation();
    const navigate = useNavigate();
    const lang = useLang();
    const {createUrl} = useHelpers();
    const maxHeight = useMemo(() => {
       if (__IS_SSR__ || !isMobile) {
           return "fit-content";
       }
       return  (window?.innerHeight - 160 - 88) + "px";
    }, [])

    // Only fetch step data on mount if date_and_time data is not already loaded
    useEffect(() => {
        const fetchData = async () => {
            // Skip if date_and_time data already exists (needed for this screen)
            if (state.draftOrder.currentStep?.date_and_time?.available_days) {
                setIsLoading(false);
                return;
            }
            setIsLoading(true);
            await actions.fetchStepData();
            setIsLoading(false);
        };
        fetchData();
    }, []);

    // Get available days from context
    const dateAndTimeData = state.draftOrder.currentStep?.date_and_time;


    // Convert available_days to Date objects for easier comparison
    const availableDates = useMemo(() => {
        if (!dateAndTimeData?.available_days) return [];

        return dateAndTimeData.available_days.map(day => {
            // Parse date_value (format: "2025-12-30")
            const [year, month, dayNum] = day.date_value.split('-').map(Number);
            return new Date(year, month - 1, dayNum);
        });
    }, [dateAndTimeData?.available_days]);

    // Set initial selected date and time from API
    useEffect(() => {
        if (dateAndTimeData?.selected_day && !date) {
            const [year, month, dayNum] = dateAndTimeData.selected_day.date_value.split('-').map(Number);
            const selectedDate = new Date(year, month - 1, dayNum);
            setDate(selectedDate);

            // Fetch times for the selected day
            const dayTimestamp = getUnixTime(selectedDate);
            actions.fetchRescheduleTimes(dayTimestamp);
        }
    }, [dateAndTimeData?.selected_day]);

    // Set initial selected time from API when available times are loaded
    useEffect(() => {
        if (state.availableTimes?.length > 0 && !selectedTime && state.draftOrder.currentStep?.data?.appointment_datetime) {
            // Parse the appointment_datetime to find matching time slot
            const appointmentDatetime = state.draftOrder.currentStep.data.appointment_datetime;

            // appointment_datetime is typically an ISO string or timestamp
            // Try to match it with one of the available times
            const appointmentTimestamp = new Date(appointmentDatetime).getTime() / 1000;

            const matchingTime = state.availableTimes.find(time => {
                // Check if the appointment time falls within this time slot
                return appointmentTimestamp >= time.from_timestamp &&
                       appointmentTimestamp <= time.to_timestamp;
            });

            if (matchingTime) {
                setSelectedTime(matchingTime);
            }
        }
    }, [state.availableTimes, selectedTime, state.draftOrder.currentStep?.data?.appointment_datetime]);

    // Create disabled matcher - disable past dates and unavailable dates
    const disabledMatcher: Matcher[] = useMemo(() => {
        const today = new Date();
        today.setHours(0, 0, 0, 0);

        return [
            // Disable dates before today
            { before: today },
            // Disable dates not in available_days
            (day: Date) => {
                const isAvailable = availableDates.some(availableDate =>
                    availableDate.getFullYear() === day.getFullYear() &&
                    availableDate.getMonth() === day.getMonth() &&
                    availableDate.getDate() === day.getDate()
                );
                return !isAvailable;
            }
        ];
    }, [availableDates]);



    // Get the start month (current month)
    const startMonth = useMemo(() => {
        const today = new Date();
        return new Date(today.getFullYear(), today.getMonth(), 1);
    }, []);

    // Get the end month (2 months from the last available date)
    const endMonth = useMemo(() => {
        if (availableDates.length === 0) {
            // Default to 3 months from now if no available dates
            const future = new Date();
            future.setMonth(future.getMonth() + 2);
            return future;
        }

        // Find the maximum date from available dates
        const maxDate = availableDates.reduce((max, current) => {
            return current > max ? current : max;
        }, availableDates[0]);

        // Add 2 months buffer
        const futureDate = new Date(maxDate);
        futureDate.setMonth(futureDate.getMonth() + 2);
        return futureDate;
    }, [availableDates]);

    const formatArabicTime = (timestamp: number) => {
        // Convert Unix timestamp (seconds) to milliseconds and create Date object
        const date = new Date(timestamp * 1000);

        // Format using date-fns with Arabic locale
        const time = format(date, "hh:mm a", {locale: arSA});

        if (lang == 'ar') {
            return time
                .replace("ص", "صباحًا")
                .replace("م", "مساءً");
        }
        return time
            .replace("ص", "AM")
            .replace("م", "PM");
    }

    const handleSubmit = async () => {
        if (!date || !selectedTime) {
            console.error("Date or time not selected");
            return;
        }

        const requestId = searchParams.get("request_id");
        if (!requestId) {
            console.error("No request_id found");
            return;
        }

        // Get datestamp (date at midnight)
        const dateAtMidnight = new Date(date);
        dateAtMidnight.setHours(0, 0, 0, 0);
        const datestamp = getUnixTime(dateAtMidnight);

        const payload = {
            request_id: requestId,
            rescheduled_datestamp: datestamp,
            rescheduled_from_timestamp: selectedTime.from_timestamp,
            rescheduled_to_timestamp: selectedTime.to_timestamp,
            rescheduling_reason_id: 0,
            is_reschedule: 0,
        };


        setIsSubmitting(true);
        try {
            const response = await submitDateTime(payload);
            // TODO: Handle success - navigate to next step or show success message
            if (response) {
                // Navigate to next step or show success
                // Get next step and navigate (uses fetchStepData to also update context)
                const stepData = await actions.fetchStepData();
                const currentStepKey = stepData?.current_step?.step_key;
                trackEvents("sell_car_appointment_select", {
                    request_id: requestId,
                    booking_date: getDate(datestamp),
                    booking_time: getUnixTime(datestamp),
                    platform: getPlatformInfo(),
                    version: "3"
                })
                if (currentStepKey) {
                    // TODO: Implement history management here
                    const newURL = createUrl(`/site/sell-my-car`, {request_id: state?.draftOrder?.requestId});

                    window.history.replaceState({}, null, newURL)
                    screenActions.navigateToScreen(currentStepKey);
                    // Navigate to the new URL
                    navigate(newURL, {replace: true});
                }
            }
        } catch (error) {
            console.error("Error submitting date time:", error);
            // TODO: Show error message to user
        } finally {
            setIsSubmitting(false);
        }
    };

    if (isLoading || state.draftOrder.isLoadingStepData) {
        return (
            <div className="py-6 px-4">
                <div className="py-2 px-4 border border-solid border-gray-echo rounded-lg">
                    <div className="flex items-center justify-center h-64">
                        <FLowLoadingSpinner/>
                    </div>
                </div>
            </div>

        );
    }

    return (
        <>
            <div id="sell-car-booking-screen" className="h-full relative"
                style={{maxHeight: maxHeight, overflowY: "auto"}}
            >
                <form id="sell-car-booking-form" onSubmit={handleSubmit} className="min-h-[calc(100%-72px)]">
                    <div className="py-6 px-4">
                        <div className="flex flex-col gap-4">
                            <div id="sell-car-booking-calendar-container" className="py-2 px-4 border border-solid border-gray-echo rounded-lg">
                                <Calendar
                                    mode="single"
                                    locale={lang == 'ar'? ar: enUS}
                                    dir={lang == 'ar' ? 'rtl' : 'ltr'}
                                    weekStartsOn={0}
                                    className="w-full p-0"
                                    selected={date}
                                    onSelect={async (selected) => {
                                        if (selected) {
                                            setDate(selected);
                                            const dayTimestamp = getUnixTime(selected);
                                            await actions.fetchRescheduleTimes(dayTimestamp);
                                            setSelectedTime(null)
                                        }
                                    }}
                                    buttonVariant={"ghost"}
                                    disabled={disabledMatcher}
                                    today={new Date()}
                                    startMonth={startMonth}
                                    endMonth={endMonth}
                                />
                                <div
                                    id="sell-car-booking-calendar-legend"
                                    className="flex items-center justify-between py-2 px-3 md:py-4 md:justify-start md:gap-6">
                                    <div id="sell-car-booking-legend-today" className="flex items-center gap-2 md:min-w-[250px]">
                                        <p className="w-3 h-3 rounded-full bg-[#12B0FF]"></p>
                                        <p className="text-[#00143C] font-medium text-xs">
                                            {tShort("sell_trade_v2/color_today", {ns: "web_sell_trade"})}
                                        </p>
                                    </div>
                                    <div id="sell-car-booking-legend-available" className="flex items-center gap-2 md:min-w-[250px]">
                                        <p className="w-3 h-3 rounded-full bg-primary-new"></p>
                                        <p className="text-[#00143C] font-medium text-xs">
                                            {tShort("sell_trade_v2/color_available", {ns: "web_sell_trade"})}
                                        </p>
                                    </div>
                                    <div id="sell-car-booking-legend-unavailable" className="flex items-center gap-2 md:min-w-[250px]">
                                        <p className="w-3 h-3 rounded-full bg-[#B0B0B0]"></p>
                                        <p className="text-[#00143C] font-medium text-xs">
                                            {tShort("sell_trade_v2/color_not_available", {ns: "web_sell_trade"})}
                                        </p>
                                    </div>
                                </div>
                            </div>
                            <div id="sell-car-booking-times-section" className="flex flex-col gap-4">
                                <h4 id="sell-car-booking-times-title" className="text-black-primary font-bold">
                                    {tShort("sell_trade_v2/available_times", {ns: "web_sell_trade"})}
                                </h4>
                                    <Conditional condition={state?.isLoadingTimes}>
                                        <Then>
                                            <div id="sell-car-booking-times-loading" className="grid grid-cols-3 gap-3 md:grid-cols-4">

                                                {Array.from({length: (isMobile ? 6 : 8)}).map((_, i) => (
                                                    <div
                                                        key={"placeholder" + i}
                                                        className="rounded-lg p-2 border border-solid border-gray-echo text-center font-semibold text-base leading-6 bg-white animate-pulse cursor-default">
                                                        <div className="h-4 w-full bg-gray-echo rounded"></div>
                                                    </div>
                                                ))}
                                            </div>
                                        </Then>
                                        <Else>
                                        <Conditional condition={state.availableTimes?.length > 0}>
                                            <Then>
                                                <div id="sell-car-booking-times-list" className="grid grid-cols-3 gap-3 md:grid-cols-4">

                                                    {
                                                        state.availableTimes.map((time, index) => (
                                                            <div
                                                                key={time.from_timestamp}
                                                                id={`sell-car-booking-time-option-${index}`}
                                                                className={twMerge(
                                                                    "rounded-lg p-2 border border-solid border-gray-echo text-center font-semibold text-base leading-6 text-black-primary cursor-pointer transition-colors",
                                                                    selectedTime?.from_timestamp === time.from_timestamp && "text-primary-new border-primary-new bg-[#E7E7F8]",
                                                                    !time.is_active && "opacity-50 cursor-not-allowed"
                                                                )}
                                                                onClick={() => {
                                                                    if (time.is_active) {
                                                                        setSelectedTime(time);
                                                                    }
                                                                }}
                                                            >
                                                                {formatArabicTime(time.from_timestamp)}
                                                            </div>
                                                        ))
                                                    }
                                                </div>
                                                <div
                                                    id="sell-car-booking-waiting-note"
                                                    className="p-2.5 rounded-[5px] outline outline-1 outline-offset-[-1px] bg-[#F2F2F2] inline-flex flex-col justify-center items-center gap-2.5">
                                                    <div
                                                        className="w-full h-full text-start text-black-primary text-xs font-bold font-['Cairo'] leading-6 md:text-center">
                                                        {tShort("sell_trade_v2/waiting_time_note", {ns: "web_sell_trade"})}
                                                    </div>
                                                </div>
                                            </Then>
                                            <Else>
                                                <div
                                                    id="sell-car-booking-no-times"
                                                    className="py-3 w-full flex items-center justify-center rounded bg-[#FDEFEB]">
                                                    <p className="max-w-[265px] text-center font-medium text-base text-[#EC6234]">
                                                        {tShort("sell_trade_v2/no_available_time_slots")}
                                                    </p>
                                                </div>

                                            </Else>
                                            </Conditional>
                                        </Else>
                                    </Conditional>

                            </div>

                            <FLowFixedContainer>
                                <div className="md:relative md:max-w-[340px] md:mx-auto md:gap-5 md:!mt-[90px]">
                                    <FlowButton
                                        id="sell-car-booking-submit-btn"
                                        type={"button"}
                                        disabled={isSubmitting || !date || !selectedTime || state?.isLoadingTimes}
                                        className="w-full md:min-w-[360px]"
                                        onClick={handleSubmit}
                                    >
                                        <Conditional condition={isSubmitting || state?.isLoadingTimes}>
                                            <Then>
                                                <FLowLoadingSpinner/>
                                            </Then>
                                            <Else>
                                                {tShort("sell_trade_v2/submit", {ns: "web_sell_trade"})}
                                            </Else>
                                        </Conditional>
                                    </FlowButton>
                                </div>

                            </FLowFixedContainer>

                        </div>
                    </div>
                </form>
            </div>
        </>
    )
}
export default CarBookingDateTime;