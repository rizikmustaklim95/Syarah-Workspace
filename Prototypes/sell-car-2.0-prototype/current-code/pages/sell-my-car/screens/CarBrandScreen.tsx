import {useScreenNavigation} from "@/common/Contexts/ScreenNavigationContext";
import {Make, useSellCarData} from "@/common/Contexts/SellCarDataContext";
import {SELL_CAR_SCREENS} from "@/pages/sell-my-car/constants/screens";
import FlowOption from "@/pages/sell-my-car/components/FlowOption";
import FlowOptionBody from "@/pages/sell-my-car/components/FlowOptionBody";
import {useCallback, useState} from "react";
import {useTranslation} from "@i18n";
import FlowStepTitle from "@/pages/sell-my-car/components/FlowStepTitle";
import FlowSearchBar from "@/pages/sell-my-car/components/FlowSearchBar";
import FlowScreenHeaderSpacing from "@/pages/sell-my-car/components/FlowScreenHeaderSpacing";
import FlowScreenBodySpacing from "@/pages/sell-my-car/components/FlowScreenBodySpacing";
import {Conditional} from "@componentsShared/Conditional/Conditional";
import {Then} from "@componentsShared/Conditional/Then";
import {Else} from "@componentsShared/Conditional/Else";
import FlowZeroResult from "@/pages/sell-my-car/components/FlowZeroResult";
import useBoolean from "@hooks/useBoolean";
import {If} from "@componentsShared/Conditional/If";
import FlowOptionLoading from "@/pages/sell-my-car/components/FlowOptionLoading";
import {useLang} from "@/common/Contexts/LanguageContext";

const CarBrandScreen = () => {
  const { actions: navActions } = useScreenNavigation();
  const { state, actions } = useSellCarData();
  const [filteredMakes, setFilteredMakes] = useState<Make[]>(null);
  const {tShort} = useTranslation();
  const [searchTerm, setSearchTerm] = useState(null);
  const loading = useBoolean(true);
  const lang = useLang();
  const handleMakeSelect = (make: Make) => {
    actions.selectMake(make);
    navActions.navigateToScreen(SELL_CAR_SCREENS.CAR_MODEL);
  };

  const handleSearchResults = useCallback((results: Make[]) => {
    setFilteredMakes(results);
    loading.setFalse();
  }, []);

  const searchMakesWrapper = useCallback((_items: Make[], searchTerm: string, limit?: number): Make[] => {
      setSearchTerm(searchTerm);
      return actions.searchMakes(searchTerm, limit);
  }, [actions]);


  if (state.error) {
    return (
      <div className="p-4">
        <p className="text-red-500">Error loading brands: {state.error.message}</p>
      </div>
    );
  }

  return (
    <div id="sell-car-brand-screen" className="flex flex-col h-full md:pb-6">
      {/* Fixed header section with title and search */}
      <FlowScreenHeaderSpacing>
          <FlowStepTitle>
            {tShort("sell_trade_v2/choose_make", {ns: "web_sell_trade"})}
          </FlowStepTitle>
          <If condition={state.brandsData?.makes?.length > 8}>
              <FlowSearchBar
                  options={state.brandsData?.makes || []}
                  searchFunction={searchMakesWrapper}
                  onSearch={handleSearchResults}
                  onSelect={handleMakeSelect}
                  limit={200}
                  getItemKey={(make) => make.id}
                  placeholder={tShort("sell_trade_v2/search_brands_placeholder", {
                      ns: "web_sell_trade",
                  })}
                  showResults={false}
                  id={"brand-search"}
              />
          </If>
      </FlowScreenHeaderSpacing>

        <FlowScreenBodySpacing>
                <Conditional condition={state?.isLoading || loading.value}>
                    <Then>
                        <FlowOptionLoading />
                    </Then>
                    <Else>
                        <Conditional condition={filteredMakes?.length !== 0}>
                            <Then>
                                <div id="sell-car-brand-list" className="flex flex-col gap-3 md:grid md:grid-cols-6 md:gap-8"
                                     dir={lang== 'ar'? "rtl": "ltr"}
                                >

                                    {filteredMakes?.map((make) => (
                                        <FlowOption
                                            key={make.id}
                                            id={`sell-car-brand-option-${make.id}`}
                                            onClick={() => handleMakeSelect(make)}
                                        >
                                            <FlowOptionBody name={lang == 'ar'? make.name : make?.seo_url} imgUrl={make?.logo}/>
                                        </FlowOption>
                                    ))}
                                </div>
                            </Then>
                            <Else>
                                <If condition={filteredMakes !== null && searchTerm !== null}>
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

export default CarBrandScreen;