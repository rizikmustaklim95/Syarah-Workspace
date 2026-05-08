import {createContext, useContext, useState, useEffect, ReactNode, useCallback, useMemo} from "react";
import { searchItems } from "@/utils/searchHelpers";
import {CurrentStep, getStep, GetStepResponse, getRescheduleTimes, AvailableTime} from "@/apis/sell-my-car";
import {useSearchParams} from "react-router-dom";
import erp_workshop_locations from "@data/lookups/erp_workshop_locations.json";
import erp_cities_with_areas from "@data/lookups_language_customized/erp_cities_with_areas.json";
import {City, getAllCities} from "@/pages/price-offer/price-offer-helper";

export interface Make {
  id: number;
  logo: string;
  name: string;
  seo_url: string;
}

export interface Model {
  id: number;
  parent_data: Array<{
    parent_filter: string;
    id: string;
    name: string;
    logo?: string;
  }>;
  make_id: number;
  name: string;
  seo_name: string;
}

export interface Extension {
  id: number;
  parent_data: Array<{
    parent_filter: string;
    id: string;
    name: string;
    logo?: string;
  }>;
  model_id: number;
  make_id: number;
  name: string;
}
interface BrandsTreeData {
  makes: Make[];
  models: Model[];
  extensions: Extension[];
}

interface SellCarSelection {
  make: Make | null;
  model: Model | null;
  extension: Extension | null;
  year: number | null;
  odometerRange: OdometerRange | null;
  ownership: string | null;
  selectedCityForInspection: Partial<City> | null;
}

export interface SubmittedContactInfo {
  name: string;
  phone: string;
  cityId: string;
  cityName: string;
  sendWhatsappNotification: boolean;
}

export interface PaymentRedirectParams {
  status?: string;
  message?: string;
  moyasarId?: string;
}

export interface DraftOrderState {
  isDraft: boolean;
  requestId: string | null;
  contactInfo: SubmittedContactInfo | null;
  previousStep: string | null;
  currentStep: CurrentStep | null;
  isLoadingStepData: boolean;
  inspectionLocation: any;
  paymentRedirectParams?: PaymentRedirectParams;
}

interface SellCarDataContextType {
  state: SellCarDataState;
  actions: SellCarDataActions;
}

export interface OdometerRange {
  name: string;
  range: string;
  range_ar: string;
}
export interface WorkShopLocation {
  name: string;
  location_name: string;
  location_name_ar: string | null;
  location_description_en: string | null;
  location_description_ar: string | null;
  area_name: string | null;
  area_id: string | null;
  city_id: string | null;
}

interface SellCarDataState {
  brandsData: BrandsTreeData | null;
  isLoading: boolean;
  error: Error | null;
  selection: SellCarSelection;
  availableModels: Model[];
  availableExtensions: Extension[];
  years: number[];
  odometerRanges: OdometerRange[];
  draftOrder: DraftOrderState;
  workShopLocations: WorkShopLocation[];
  availableTimes: AvailableTime[];
  isLoadingTimes: boolean;
  haveSelection: boolean;
  isOtpVisible: boolean;
}

interface SellCarDataActions {
  selectMake: (make: Make) => void;
  selectModel: (model: Model) => void;
  selectExtension: (extension: Extension) => void;
  selectYear: (year: number) => void;
  selectOdometer: (range: OdometerRange) => void;
  selectOwnership: (ownership: string) => void;
  clearFromMake: () => void;
  clearFromModel: () => void;
  clearFromExtension: () => void;
  clearFromYear: () => void;
  clearFromOdometer: () => void;
  clearFromOwnership: () => void;
  clearForwardDataFromScreen: (screenName: string) => void;
  searchMakes: (searchTerm: string, limit?: number) => Make[];
  searchModels: (searchTerm: string, limit?: number) => Model[];
  searchExtensions: (searchTerm: string, limit?: number) => Extension[];
  searchYear: (searchTerm: string, limit?: number) => number[];
  setDraftOrder: (requestId: string, contactInfo: SubmittedContactInfo) => void;
  setContactInfo: (contactInfo: SubmittedContactInfo) => void;
  setStepNavigation: (previousStep: string | null, currentStep: CurrentStep | null) => void;
  fetchStepData: () => Promise<GetStepResponse | undefined>;
  fetchRescheduleTimes: (day: number) => Promise<AvailableTime[] | null>;
  checkCityAllowedForInspection: {customer_location: boolean; company_location: boolean;};
  setInspectionLocation: (inspectionLocation: any) => void;
  setCityForInspection: (city: Partial<City>) => void;
  setDraftOrderFullData: (data: Partial<DraftOrderState>) => void;
  setIsOtpVisible: (visible: boolean) => void;
  setPaymentRedirectParams: (params: PaymentRedirectParams) => void;
}

const SellCarDataContext = createContext<SellCarDataContextType | undefined>(undefined);

export function useSellCarData() {
  const context = useContext(SellCarDataContext);
  if (!context) {
    throw new Error("useSellCarData must be used within SellCarDataProvider");
  }
  return context;
}

interface SellCarDataProviderProps {
  children: ReactNode;
}

export function SellCarDataProvider({ children }: SellCarDataProviderProps) {
  const [brandsData, setBrandsData] = useState<BrandsTreeData | null>(null);
  const [years, setYears] = useState(Array.from({ length: 20 }, (_, i) => new Date().getFullYear() - i));
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);
  const [odometerRanges, setOdometerRanges] = useState<OdometerRange[]>([]);
  const [searchParams] = useSearchParams();

  const [selection, setSelection] = useState<SellCarSelection>({
    make: null,
    model: null,
    extension: null,
    year: null,
    odometerRange: null,
    ownership: null,
    selectedCityForInspection: null
  });

  const [availableModels, setAvailableModels] = useState<Model[]>([]);
  const [availableExtensions, setAvailableExtensions] = useState<Extension[]>([]);
  const [availableTimes, setAvailableTimes] = useState<AvailableTime[]>([]);
  const [isLoadingTimes, setIsLoadingTimes] = useState(false);
  const [isOtpVisible, setIsOtpVisible] = useState(false);
  const [draftOrder, setDraftOrderState] = useState<DraftOrderState>({
    isDraft: false,
    requestId: searchParams?.get("request_id") || null,
    contactInfo: null,
    previousStep: null,
    currentStep: null,
    isLoadingStepData: false,
    inspectionLocation: null,
  });


  const workShopLocations = useMemo(() => {
    // return erp_workshop_locations.filter((location) => location.name ==  cityId);
    return erp_workshop_locations?.filter((workshop_location) => {
      return workshop_location.city_id == draftOrder?.currentStep?.data?.city_id;
    })
  }, [draftOrder?.currentStep?.data?.city_id]);

  // Load brands data - ALWAYS load Arabic file for bilingual search support
  // Arabic file contains: name (Arabic) + seo_url (English)
  // This allows searching in both languages with a single file
  useEffect(() => {
    const loadBrandsData = async () => {
      setIsLoading(true);
      setError(null);

      try {
        // Always load Arabic file because it has both:
        // - Arabic data in "name" field
        // - English data in "seo_url" field
        const data = await import(`@data/lookups/brands_tree_ar.json`);
        const odometerRanges = await import(`@data/lookups/erp_odometer_ranges.json`);

        setBrandsData(data);
        setOdometerRanges([...odometerRanges.default])
      } catch (err) {
        setError(err instanceof Error ? err : new Error("Unknown error loading brands data"));
        console.error("Error loading brands data:", err);
      } finally {
        setIsLoading(false);
      }
    };

    loadBrandsData();
  }, []); // Only load once on mount

  // Update available models when make is selected
  useEffect(() => {
    if (!brandsData || !selection.make) {
      setAvailableModels([]);
      return;
    }

    const models = brandsData.models.filter((model) => model.make_id === selection.make.id);
    setAvailableModels(models);
  }, [brandsData, selection.make]);

  // Update available extensions when model is selected
  useEffect(() => {
    if (!brandsData || !selection.model) {
      setAvailableExtensions([]);
      return;
    }
    const extensions = brandsData.extensions.filter(
      (extension) => extension.model_id === selection.model.id
    );
    setAvailableExtensions(extensions);
  }, [brandsData, selection.model]);

  const checkCityAllowedForInspection = useMemo(() => {
    const selectedCity = erp_cities_with_areas?.ar.find((city) => {
      return city?.id === draftOrder?.currentStep?.data?.city_id;
    })
    return {
      company_location: selectedCity?.allowed_inspection_location?.[0]?.company_location?.status === "True",
      customer_location: selectedCity?.allowed_inspection_location?.[0]?.customer_location?.status === "True",
    }
  }, [draftOrder?.currentStep?.data?.city_id])

  // Check if any selection has been made (excluding selectedCityForInspection)
  const haveSelection = useMemo(() => {
    return !!(
      selection.make ||
      selection.model ||
      selection.extension ||
      selection.year ||
      selection.odometerRange ||
      selection.ownership
    );
  }, [selection.make, selection.model, selection.extension, selection.year, selection.odometerRange, selection.ownership])

  const selectMake = (make: Make) => {
    setSelection({
      make,
      model: null,
      extension: null,
      year: null,
      odometerRange: null,
      ownership: null,
      selectedCityForInspection: null
    });
  };

  const selectModel = (model: Model) => {
    setSelection((prev) => ({
      ...prev,
      model,
      extension: null,
      year: null,
      odometerRange: null,
      ownership: null,
    }));
  };

  const selectExtension = (extension: Extension) => {
    setSelection((prev) => ({
      ...prev,
      extension,
      year: null,
      odometerRange: null,
      ownership: null,
    }));
  };

  const selectYear = (year: number) => {
    setSelection((prev) => ({
      ...prev,
      year,
      odometerRange: null,
      ownership: null,
    }));
  };

  const selectOdometer = (range: OdometerRange) => {
    setSelection((prev) => ({
      ...prev,
      odometerRange: range,
      ownership: null,
    }));
  };

  const selectOwnership = (ownership: string) => {
    setSelection((prev) => ({
      ...prev,
      ownership
    }));
  }

  const clearFromMake = () => {
    setSelection((prev) => ({
      ...prev,
      make: null,
      model: null,
      extension: null,
      year: null,
      odometerRange: null,
      ownership: null,
    }));
  };

  const clearFromModel = () => {
    setSelection((prev) => ({
      ...prev,
      model: null,
      extension: null,
      year: null,
      odometerRange: null,
      ownership: null,
    }));
  };

  const clearFromExtension = () => {
    setSelection((prev) => ({
      ...prev,
      extension: null,
      year: null,
      odometerRange: null,
      ownership: null,
    }));
  };

  const clearFromYear = () => {
    setSelection((prev) => ({
      ...prev,
      year: null,
      odometerRange: null,
      ownership: null,
    }));
  };

  const clearFromOdometer = () => {
    setSelection((prev) => ({
      ...prev,
      odometerRange: null,
      ownership: null,
    }));
  };

  const clearFromOwnership = () => {
    setSelection((prev) => ({
      ...prev,
      ownership: null,
    }));
  };

  const setCityForInspection = (city: Partial<City>) => {
    setSelection((prev) => ({
      ...prev,
      selectedCityForInspection: city
    }))
  }

  // Search methods - optimized with useCallback to prevent re-creation
  const searchMakes = useCallback((searchTerm: string, limit: number = 100): Make[] => {
    if (!brandsData?.makes) {
      return [];
    }

    const results = searchItems(brandsData.makes, searchTerm, limit);
    return results;
  }, [brandsData?.makes]);

  const searchModels = useCallback((searchTerm: string, limit: number = 100): Model[] => {
    if (!brandsData?.models) return [];

    // Filter by makeId if provided
    const filteredModels = selection?.make
      ? brandsData.models.filter((model) => model.make_id === selection?.make?.id)
      : brandsData.models;

    return searchItems(filteredModels, searchTerm, limit);
  }, [brandsData?.models, selection?.make?.id]);

  const searchExtensions = useCallback((searchTerm: string, limit: number = 100): Extension[] => {
    if (!brandsData?.extensions) return [];

    // Filter by modelId if provided
    const filteredExtensions = selection?.model
      ? brandsData.extensions.filter((extension) => extension.model_id === selection?.model?.id)
      : brandsData.extensions;

    // Note: Extensions don't have seo_url, only name
    // For extensions, we'll search by name only
    return filteredExtensions
      .filter((ext) => ext.name.toLowerCase().includes(searchTerm?.toLowerCase()))
      .slice(0, limit);
  }, [brandsData?.extensions, selection?.model?.id]);


  const searchYear = useCallback((searchTerm: string, limit: number) => {
    return years.filter((y: number) => {
      if (y.toString().includes(searchTerm)) {
        return y;
      }
    });
  }, []);

  // Clear forward data based on the screen we're navigating to
  // This is called when navigating back to ensure data consistency
  const clearForwardDataFromScreen = useCallback((screenName: string) => {
    // Screen flow order:
    // car-make -> car-model -> car-extension -> car-year -> car-odometer -> car-ownership -> contact-info

    switch (screenName) {
      case "car-make":
        // Clear everything after make
        clearFromMake();
        break;
      case "car-model":
        // Clear everything after model
        clearFromModel();
        break;
      case "car-extension":
        // Clear everything after extension
        clearFromExtension();
        break;
      case "car-year":
        // Clear everything after year
        clearFromYear();
        break;
      case "car-odometer":
        // Clear everything after odometer
        clearFromOdometer();
        break;
      case "car-ownership":
        // Clear everything after ownership
        clearFromOwnership();
        break;
      case "user_info":
        // Last screen, nothing to clear
        break;
      default:
        console.warn(`Unknown screen: ${screenName}`);
    }
  }, []);

  // Draft order management
  const setDraftOrder = useCallback((requestId: string, contactInfo: SubmittedContactInfo) => {
    setDraftOrderState((prev) => ({
      ...prev,
      isDraft: true,
      requestId,
      contactInfo
    }));
  }, []);

  // Save contact info without requiring a requestId (for when navigating to not-approved screen)
  const setContactInfo = useCallback((contactInfo: SubmittedContactInfo) => {
    setDraftOrderState((prev) => ({
      ...prev,
      contactInfo
    }));
  }, []);

  const setStepNavigation = useCallback((previousStep: string | null, currentStep: CurrentStep | null) => {
    setDraftOrderState((prev) => ({
      ...prev,
      previousStep,
      currentStep
    }));
  }, []);

  const setInspectionLocation = useCallback((inspectionLocation: any) => {
    setDraftOrderState((prev) =>({
      ...prev,
      inspectionLocation
    }))
  }, [])


  const fetchStepData = useCallback(async () => {
    const currentRequestId = searchParams.get("request_id");
    const landingPageParam = searchParams.get("landing_page");

    // Set loading state
    setDraftOrderState((prev) => ({
      ...prev,
      isLoadingStepData: true,
    }));

    if (!currentRequestId) {
      console.error("No request_id found in URL");
      setDraftOrderState((prev) => ({
        ...prev,
        isLoadingStepData: false,
      }));
      return;
    }

    try {
      const params: any = {
        request_id: currentRequestId
      };

      // Add landing_page parameter if it's "true" in URL
      if (landingPageParam === "true") {
        params.landing_page = true;
      }

      const res = await getStep(params);
      const data = res?.data?.data;

      if (data) {
        setDraftOrderState((prev) => ({
          ...prev,
          isDraft: true,
          requestId: currentRequestId,
          previousStep: data.previous_step || null,
          currentStep: data.current_step || null,
          isLoadingStepData: false,
        }));

        // Set initial available times
        setAvailableTimes(data.current_step?.date_and_time?.available_times || []);

        // Populate selection data from API response
        const stepData = data.current_step?.data;
        if (stepData && brandsData) {
          // Find make by ID
          const make = stepData.car_make_id
            ? brandsData.makes.find(m => m.id === stepData.car_make_id)
            : null;

          // Find model by ID
          const model = stepData.car_model_id
            ? brandsData.models.find(m => m.id === stepData.car_model_id)
            : null;

          // Find extension/trim by ID
          const extension = stepData.car_trim_id
            ? brandsData.extensions.find(e => e.id === stepData.car_trim_id)
            : null;

          // Find odometer range by ID
          const odometerRange = stepData.odometer_range_id
            ? odometerRanges.find(o => o.range === stepData.odometer_range_id)
            : null;

          // Parse year
          const year = stepData.year ? parseInt(stepData.year) : null;

          // Get ownership type
          const ownership = stepData.ownership_type || null;

          // Update selection if we have at least the make
          if (make) {
            setSelection({
              make,
              model,
              extension,
              year,
              odometerRange,
              ownership,
              selectedCityForInspection: null
            });
          }
        }

        return data;
      } else {
        console.error("No data in response:", res);
        setDraftOrderState((prev) => ({
          ...prev,
          isLoadingStepData: false,
        }));
      }
    } catch (error) {
      console.error("Error fetching step data:", error);
      setDraftOrderState((prev) => ({
        ...prev,
        isLoadingStepData: false,
      }));
    }
  }, [searchParams, brandsData, odometerRanges])

  const setDraftOrderFullData = useCallback((draftOrderData: Partial<DraftOrderState>) => {
    setDraftOrderState((prev) => ({
      ...prev,
      ...draftOrderData
    }))
  }, [])

  const setPaymentRedirectParams = useCallback((params: PaymentRedirectParams) => {
    setDraftOrderState((prev) => ({
      ...prev,
      paymentRedirectParams: params
    }))
  }, [])

  const fetchRescheduleTimes = useCallback(async (day: number): Promise<AvailableTime[] | null> => {
    const currentRequestId = searchParams.get("request_id");

    if (!currentRequestId) {
      console.error("No request_id found in URL");
      return null;
    }

    // Set loading state
    setIsLoadingTimes(true);

    try {
      const res = await getRescheduleTimes({day, request_id: currentRequestId});
      if (res?.data?.data) {
        // Update the availableTimes state
        setAvailableTimes(res.data?.data);
        setIsLoadingTimes(false);


        return res.data?.data;
      } else {
        console.warn("No available_times in response");
        setIsLoadingTimes(false);
      }

      return null;
    } catch (error) {
      console.error("Error fetching reschedule times:", error);
      setIsLoadingTimes(false);
      return null;
    }
  }, [searchParams])


  const state: SellCarDataState = {
    brandsData,
    isLoading,
    error,
    selection,
    availableModels,
    availableExtensions,
    years,
    odometerRanges,
    draftOrder,
    workShopLocations,
    availableTimes,
    isLoadingTimes,
    haveSelection,
    isOtpVisible
  };

  const actions: SellCarDataActions = {
    selectMake,
    selectModel,
    selectExtension,
    selectOdometer,
    selectYear,
    selectOwnership,
    clearFromMake,
    clearFromModel,
    clearFromExtension,
    clearFromYear,
    clearFromOdometer,
    clearFromOwnership,
    clearForwardDataFromScreen,
    searchMakes,
    searchModels,
    searchExtensions,
    searchYear,
    setDraftOrder,
    setContactInfo,
    setStepNavigation,
    fetchStepData,
    fetchRescheduleTimes,
    checkCityAllowedForInspection,
    setInspectionLocation,
    setCityForInspection,
    setDraftOrderFullData,
    setIsOtpVisible,
    setPaymentRedirectParams
  };

  return (
    <SellCarDataContext.Provider value={{ state, actions }}>
      {children}
    </SellCarDataContext.Provider>
  );
}