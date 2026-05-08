import loadable from "@loadable/component";
import Loader from "@componentsShared/Loader/Loader";

const fallback = {
  fallback: <Loader />,
};


export const MobileOffers = loadable(
  () => import("../pages/mobile-offers/MobileOffers"),
  fallback
);

export const PostViewPage = loadable(
  () => import("../pages/post/PostViewPage"),
  fallback
);

export const SimilarPosts = loadable(
  () => import("../pages/similar-posts-page/SimilarPostsPage"),
  fallback
);

export const page404 = loadable(
  () => import("../pages/page404/page404"),
  fallback
);

export const SignUp = loadable(
  () => import("../pages/auth/user/UserSignUp"),
  fallback
);

export const Affiliate = loadable(
  () => import("../pages/affiliate/Affiliate"),
  fallback
);

export const FaqPage = loadable(
  () => import("../pages/faqs/FaqPage"),
  fallback
);

export const Reviews = loadable(
  () => import("../pages/reviews/Reviews"),
  fallback
);

export const StaticPage = loadable(
  () => import("../pages/static-page/StaticPage"),
  fallback
);

export const AboutUs = loadable(
  () => import("../pages/about-us/AboutUsPage"),
  fallback
);
export const Services = loadable(
  () => import("../pages/services/Services"),
  fallback
);

export const Contact = loadable(
  () => import("../pages/contact/Contact"),
  fallback
);

export const TrackingLandingNew = loadable(
  () => import("../pages/tracking/trackingLanding/TrackingLandingNew"),
  fallback
);

export const TrackingFinanceDetails = loadable(
  () =>
    import(
      "../pages/tracking/trackingFinance/TrackingFinanceDetails/TrackingFinanceDetails"
    ),
  fallback
);

export const TrackingCheckoutDetails = loadable(
  () =>
    import(
      "../pages/tracking/trackingCheckout/TrackingCheckoutDetails/TrackingCheckoutDetails"
    ),
  fallback
);
export const TrackingCheckoutStepDetails = loadable(
  () =>
    import(
      "../pages/tracking/trackingCheckout/TrackingCheckoutStepDetails/TrackingCheckoutStepDetails"
    ),
  fallback
);
export const TrackingCheckoutViewAllOfferedDoc = loadable(
  () =>
    import(
      "../pages/tracking/trackingCheckout/TrackingCheckoutViewAllOfferedDoc/TrackingCheckoutViewAllOfferedDoc"
    ),
  fallback
);

export const Referral = loadable(
  () => import("../pages/referral/Referral"),
  fallback
);

export const ReferralList = loadable(
  () => import("../pages/referral-list/ReferralList"),
  fallback
);

export const CarInfo = loadable(
  () => import("../pages/car-info/CarInfo"),
  fallback
);

export const ShopApply = loadable(
  () => import("@/pages/checkout/shop-apply/ShopApply"),
  fallback
);

export const CheckoutSuccess = loadable(
  () => import("@/pages/checkout/pay-success/CheckoutSuccess"),
  fallback
);

export const FinanceFormPageFree = loadable(
  () => import("@/pages/checkout/finance-checkout/FreeFinanceFormPage"),
  fallback
);

export const AribFinancePage = loadable(
    () => import("@/pages/checkout/arib-finance/AribFinancePage"),
    fallback
);
export const TamaraFinancePage = loadable(
    () => import("@/pages/checkout/tamara/TamaraFinancePage"),
    fallback
);
export const TamaraFailedPage = loadable(
    () => import("@/pages/checkout/tamara/TamaraFailedPage"),
    fallback
);
export const TamaraSuccessPage = loadable(
    () => import("@/pages/checkout/tamara/TamaraSuccessPage"),
    fallback
);
export const TamaraCancelPage = loadable(
    () => import("@/pages/checkout/tamara/TamaraCancelPage"),
    fallback
);

export const FinanceRejectedPage = loadable(
  () => import("@/pages/checkout/finance-checkout/FinanceRejectedPage"),
  fallback
);

export const TabbyFinancePage = loadable(
    () => import("@/pages/checkout/bnpl/tabby/screens/TabbyFormPage"),
    fallback
);
export const TabbyFailedPage = loadable(
    () => import("@/pages/checkout/bnpl/tabby/screens/TabbyFailedPage"),
    fallback
);
export const TabbySuccessPage = loadable(
    () => import("@/pages/checkout/bnpl/tabby/screens/TabbySuccessPage"),
    fallback
);
export const TabbyCancelPage = loadable(
    () => import("@/pages/checkout/bnpl/tabby/screens/TabbyCancelPage"),
    fallback
);

export const TabbyCancelAmountHighPage = loadable(
    () => import("@/pages/checkout/bnpl/tabby/screens/TabbyCancelAmountHighPage"),
    fallback
);
export const TabbyCancelAmountLowPage = loadable(
    () => import("@/pages/checkout/bnpl/tabby/screens/TabbyCancelAmountLowPage"),
    fallback
);

export const AmwalFinancePage = loadable(
    () => import("@/pages/checkout/bnpl/amwal/screens/AmwalFormPage"),
    fallback
);
export const AmwalPaymentStatusPage = loadable(
    () => import("@/pages/checkout/bnpl/amwal/screens/AmwalPaymentStatusPage"),
    fallback
);

// Tabby remaining payment pages
export const TabbyRemainingSuccessPage = loadable(
    () => import("@/pages/checkout/remaining-payment/tabby/TabbyRemainingSuccessPage"),
    fallback
);
export const TabbyRemainingFailedPage = loadable(
    () => import("@/pages/checkout/remaining-payment/tabby/TabbyRemainingFailedPage"),
    fallback
);
export const TabbyRemainingCancelPage = loadable(
    () => import("@/pages/checkout/remaining-payment/tabby/TabbyRemainingCancelPage"),
    fallback
);

// Amwaal remaining payment pages
export const AmwalRemainingStatusPage = loadable(
    () => import("@/pages/checkout/remaining-payment/amwal/AmwalRemainingStatusPage"),
    fallback
);

// Tamara remaining payment pages
export const TamaraRemainingSuccessPage = loadable(
    () => import("@/pages/checkout/remaining-payment/tamara/TamaraRemainingSuccessPage"),
    fallback
);
export const TamaraRemainingFailedPage = loadable(
    () => import("@/pages/checkout/remaining-payment/tamara/TamaraRemainingFailedPage"),
    fallback
);
export const TamaraRemainingCancelPage = loadable(
    () => import("@/pages/checkout/remaining-payment/tamara/TamaraRemainingCancelPage"),
    fallback
);

export const RemainingPayment = loadable(
  () => import("@/pages/checkout/RemainingPayment/RemainingPayment"),
  fallback
);

export const PayLink = loadable(
  () => import("@/pages/checkout/paylink/Paylink"),
  fallback
);


export const Survey = loadable(
  () => import("../pages/survey/Survey"),
  fallback
);
export const UserAccount = loadable(
  () => import("../pages/user/UserAccount"),
  fallback
);
export const UserFavorite = loadable(
  () => import("../pages/user/UserFavorite"),
  fallback
);

export const UserInfo = loadable(
  () => import("../pages/user/UserInfo"),
  fallback
);
export const UserEditName = loadable(
  () => import("../pages/user/UserEditName"),
  fallback
);

export const UserEditMobile = loadable(
  () => import("../pages/user/UserEditMobile"),
  fallback
);

export const PreCheckout = loadable(
  () => import("@/pages/checkout/pre-checkout/PreCheckout"),
  fallback
);

export const healthcheck = loadable(
  () => import("../pages/healthcheck/healthcheck")
);

export const ServiceCenters = loadable(
  () => import("../pages/serviceCenters/ServiceCenters"),
  fallback
);

export const ServiceCentersFilters = loadable(
  () => import("../pages/serviceCenters/ServiceCentersFilters"),
  fallback
);
export const SearchRenderer = loadable(
  () => import("../pages/search/SearchRenderer"),
  fallback
);

export const Trends = loadable(
  () => import("../pages/trends/Trends/TrendsPage"),
  fallback
);

export const SingleTrend = loadable(
  () => import("../pages/trends/SingleTrend/SingleTrendPage")
);

export const InspectionViewPage = loadable(
  () => import("../pages/InspectionViewPage/InspectionViewPage"),
  fallback
);


export const CheckoutRendererV2 = loadable(
    () => import("../pages/checkout/CheckoutV2/CheckoutRender"),
    fallback
);

export const MoyasarPaymentProcessing = loadable(
  () => import("@/pages/checkout/moyasar/MoyasarPaymentProcessing"),
  fallback
);
export const CitiesPage = loadable(
  () => import("../pages/Cities/Cities/CitiesPage"),
  fallback
);

export const SingleCityPage = loadable(
  () => import("../pages/Cities/SingleCity/SingleCityPage")
);

export const CheckoutFailed = loadable(
  () => import("@/pages/checkout/pay-failed/CheckoutFailed")
);

export const TrackingFinanceStepDetails = loadable(
  () =>
    import(
      "../pages/tracking/trackingFinance/TrackingFinanceStepDetails/TrackingFinanceStepDetails"
    ),
  fallback
);

export const TrackingFinanceViewAllOfferedDoc = loadable(
  () =>
    import(
      "../pages/tracking/trackingFinance/TrackingFinanceViewAllOfferedDoc/TrackingFinanceViewAllOfferedDoc"
    ),
  fallback
);
export const CarShowRooms = loadable(
  () => import("../pages/CarShowRooms/CarShowRooms"),
  fallback
);

export const Schedule = loadable(() => import("../pages/schedule/Schedule"));


export const SellTradePageV2 = loadable(
  () => import("../pages/sell-trade-v2/SellTradePage")
);

export const FinancingPageRoot = loadable(
  () => import("../pages/financing/FinancingPageRoot"),
  fallback
);

export const LandingPageRoot = loadable(
  () => import("../pages/landingPages/LandingPageRoot"),
  fallback
);

export const FinanceCalculatorWebview = loadable(
  () => import("../pages/finance-calculator/FinanceCalculatorWebview"),
  fallback
);

export const NewArrivals = loadable(
  () => import("../pages/new-arrivals/NewArrivals"),
  fallback
);

export const RecommendationList = loadable(
  () => import("../pages/recommendation-list/RecommendationList"),
  fallback
);

export const UnsubscribeInterest = loadable(
  () => import("../pages/unsubscribe/UnsubscribeInterest"),
  fallback
);


export const carsPrices = loadable(
  () => import("../pages/car-prices/CarsPricesPageRoot"),
  fallback
);

export const TrackingReturnWizard = loadable(
    () => import("@/pages/tracking/trackingReturn/TrackingReturnWizard"),
    fallback
);

export const CarComparison = loadable(
    () => import("../pages/car-comparison/CarComparison"),
    fallback
)

export const SavedSearch = loadable(
    () => import("../pages/saved-search/SavedSearch"),
    fallback
)

export const recentlyViewed = loadable(
  () => import("../pages/RecentlyViewed/RecentlyViewed"),
  fallback
)

export const FinanceEligibility = loadable(
    () => import("../pages/finance-eligibility/FinanceEligibility"),
    fallback
)

export const FinanceDisqualified = loadable(
    () => import("../pages/finance-eligibility/FinanceDisqualified"),
    fallback
)
export const AutosRenderer = loadable(
    () => import("../pages/search/AutosRenderer"),
    fallback
);

export const HomePageV2 = loadable(
    () => import("../pages/homePageV2/home"),
    fallback
)

export const ComparePage = loadable(
    () => import("../pages/compare/ComparePage"),
    fallback
)
export const PriceOfferFlowPage = loadable(
    () => import("@/pages/price-offer/PriceOfferFlowPage"),
    fallback
);
export const DhamenFlowPage = loadable(
    () => import("@/pages/checkout/dhamen/DhamenFlowPage"),
    fallback
);
export const EmbedFilters = loadable(
    () => import("../pages/embed-filters/EmbedFilters"),
    fallback
);

export const FinanceRemainingPayment = loadable(
    () => import("../pages/finance-remaining-payment/FinanceRemainingPayment"),
    fallback
);

export const SellMyCarForm = loadable(
    () => import("../pages/sell-my-car/SellMyCarRoot"),
    fallback
)
export const SellMyCarPaymentFailed = loadable(
    () => import("../pages/sell-my-car/screens/PaymentFailedScreen")
)
export const SellMyCarRejected = loadable(
    () => import("../pages/sell-my-car/screens/CarRejectedScreen")
)

export const SellTradeTermsPage = loadable(
    () => import("../pages/sell-trade-terms/SellTradeTermsPage"),
    fallback
)