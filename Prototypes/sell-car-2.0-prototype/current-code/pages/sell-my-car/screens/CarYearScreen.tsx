import {useScreenNavigation} from "@/common/Contexts/ScreenNavigationContext";
import {useSellCarData} from "@/common/Contexts/SellCarDataContext";
import {SELL_CAR_SCREENS} from "@/pages/sell-my-car/constants/screens";
import FlowOption from "@/pages/sell-my-car/components/FlowOption";
import FlowOptionBody from "@/pages/sell-my-car/components/FlowOptionBody";
import FlowStepTitle from "@/pages/sell-my-car/components/FlowStepTitle";
import FlowSearchBar from "@/pages/sell-my-car/components/FlowSearchBar";
import {useTranslation} from "@i18n";
import {useCallback, useEffect, useState} from "react";
import FlowScreenHeaderSpacing from "@/pages/sell-my-car/components/FlowScreenHeaderSpacing";
import FlowScreenBodySpacing from "@/pages/sell-my-car/components/FlowScreenBodySpacing";
import {useLang} from "@/common/Contexts/LanguageContext";
import {Conditional} from "@componentsShared/Conditional/Conditional";
import {Then} from "@componentsShared/Conditional/Then";
import {Else} from "@componentsShared/Conditional/Else";
import FlowZeroResult from "@/pages/sell-my-car/components/FlowZeroResult";
import {If} from "@componentsShared/Conditional/If";
import useBoolean from "@hooks/useBoolean";
import FlowOptionLoading from "@/pages/sell-my-car/components/FlowOptionLoading";

const CarYearScreen = () => {
  const { actions: navActions } = useScreenNavigation();
  const { actions, state } = useSellCarData();
  const {tShort} = useTranslation();
  const [filteredYears, setFilteredYears] = useState<number[]>([]);
    const [searchTerm, setSearchTerm] = useState(null);
    const lang = useLang();
    const loading = useBoolean(true);

  const handleYearSelect = (year: number) => {
    actions.selectYear(year);
    navActions.navigateToScreen(SELL_CAR_SCREENS.CAR_ODOMETER);
  };

    const searchYearsWrapper = useCallback((_items: number[], searchTerm: string, limit?: number): number[] => {
        setSearchTerm(searchTerm);
        return actions.searchYear(searchTerm, limit);
    }, [actions.searchYear]);
    const handleSearchResults = useCallback((results: number[]) => {
        setFilteredYears(results);
        setTimeout(() => {
            loading.setFalse()
        }, 300)
    }, []);
  return (
      <div id="sell-car-year-screen" className="flex flex-col h-full md:pb-6">
          {/* Fixed header section with title and search */}
          <FlowScreenHeaderSpacing>
              <FlowStepTitle>
                  {tShort("sell_trade_v2/choose_year", {ns: "web_sell_trade"})}
              </FlowStepTitle>
              <If condition={state.years?.length > 8}>
                  <FlowSearchBar
                      options={state.years}
                      searchFunction={searchYearsWrapper}
                      onSearch={handleSearchResults}
                      onSelect={handleYearSelect}
                      limit={100}
                      getItemKey={(year) => year}
                      placeholder={tShort("sell_trade_v2/search_brands_placeholder", {
                          ns: "web_sell_trade",
                      })}
                      showResults={false}
                      id={"year-search"}
                      type={"tel"}
                      inputMode="numeric"
                      pattern={"[0-9]*"}
                      dir={lang == 'ar'? 'rtl': "ltr" }
                  />
              </If>
          </FlowScreenHeaderSpacing>
          <FlowScreenBodySpacing>
              <Conditional condition={state?.isLoading || loading.value}>
                  <Then>
                      <FlowOptionLoading className={"md:h-[58px]"} />
                  </Then>
                  <Else>
                      <Conditional condition={filteredYears?.length !== 0}>
                          <Then>
                              <div id="sell-car-year-list" className="flex flex-col gap-3 md:grid md:grid-cols-5 md:gap-8"
                                dir={lang== 'ar'? "rtl": "ltr"}
                              >
                                  {filteredYears?.map((year) => (
                                      <FlowOption
                                          key={year}
                                          id={`sell-car-year-option-${year}`}
                                          onClick={() => handleYearSelect(year)}
                                      >
                                          <FlowOptionBody name={year.toString()} haveBackground={false}/>
                                      </FlowOption>
                                  ))}
                              </div>
                          </Then>
                          <Else>
                              <If condition={filteredYears !== null && searchTerm !== null}>
                                  <FlowZeroResult searchTerm={searchTerm}/>
                              </If>
                          </Else>
                      </Conditional>
                  </Else>
              </Conditional>

          </FlowScreenBodySpacing>
      </div>
  );
};

export default CarYearScreen;