import { useScreenNavigation } from "@/common/Contexts/ScreenNavigationContext";
import {useSellCarData, Extension, Model} from "@/common/Contexts/SellCarDataContext";
import { SELL_CAR_SCREENS } from "@/pages/sell-my-car/constants/screens";
import FlowOption from "@/pages/sell-my-car/components/FlowOption";
import FlowOptionBody from "@/pages/sell-my-car/components/FlowOptionBody";
import FlowStepTitle from "@/pages/sell-my-car/components/FlowStepTitle";
import FlowSearchBar from "@/pages/sell-my-car/components/FlowSearchBar";
import {useTranslation} from "@i18n";
import {useCallback, useState} from "react";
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

const CarTrimScreen = () => {
  const { actions: navActions } = useScreenNavigation();
  const { state, actions } = useSellCarData();
  const {tShort} = useTranslation();
  const [filteredExtensions, setFilteredExtensions] = useState<Extension[]>(null);
  const [searchTerm, setSearchTerm] = useState(null);
  const loading = useBoolean(true);
  const lang = useLang();
  const handleExtensionSelect = (extension: Extension) => {
    actions.selectExtension(extension);
    navActions.navigateToScreen(SELL_CAR_SCREENS.CAR_YEAR);
  };
  const searchExtensionsWrapper = useCallback((_items: Extension[], searchTerm: string, limit?: number): Extension[] => {
      setSearchTerm(searchTerm);
    return actions.searchExtensions(searchTerm, limit);
  }, [actions.searchModels]);

  const handleSearchResults = useCallback((results: Extension[]) => {
    setFilteredExtensions(results);
    setTimeout(() => {
        loading.setFalse();
    }, 300)
  }, []);

  if (!state.selection.model) {
    return (
      <div className="p-4">
        <p className="text-red-500">Please select a model first</p>
      </div>
    );
  }

  if (state.availableExtensions.length === 0) {
    return (
      <div className="p-4">
        <p>No trims available for {state.selection.model.name}</p>
      </div>
    );
  }

  return (
    <div id="sell-car-trim-screen" className="flex flex-col h-full md:pb-6">
      {/* Fixed header section with title and search */}
      <FlowScreenHeaderSpacing>
          <FlowStepTitle>
            {tShort("sell_trade_v2/choose_trim", {ns: "web_sell_trade"})}
          </FlowStepTitle>
              <FlowSearchBar
                  id={"trim-search"}
                  options={state.availableExtensions || []}
                  searchFunction={searchExtensionsWrapper}
                  onSearch={handleSearchResults}
                  onSelect={handleExtensionSelect}
                  limit={200}
                  getItemKey={(make) => make.id}
                  placeholder={tShort("sell_trade_v2/search_brands_placeholder", {
                      ns: "web_sell_trade",
                  })}
                  showResults={false}
                  className={(state.availableExtensions?.length > 8)? "": "hidden"}
              />
      </FlowScreenHeaderSpacing>

        <FlowScreenBodySpacing>
            <Conditional condition={state?.isLoading || loading.value}>
                <Then>
                    <FlowOptionLoading />
                </Then>
                <Else>
                    <Conditional condition={filteredExtensions?.length !== 0}>
                        <Then>
                            <div id="sell-car-trim-list" className="flex flex-col gap-3 md:grid md:grid-cols-6 md:gap-8"
                                 dir={lang == 'ar'? 'rtl' : 'ltr'}

                            >
                                {filteredExtensions?.map((ext) => (
                                    <FlowOption
                                        key={ext.id}
                                        id={`sell-car-trim-option-${ext.id}`}
                                        onClick={() => handleExtensionSelect(ext)}
                                    >
                                        <FlowOptionBody name={ext.name} imgUrl={state?.selection?.make?.logo}/>
                                    </FlowOption>
                                ))}
                            </div>
                        </Then>
                        <Else>
                            <If condition={filteredExtensions !== null && searchTerm !== null}>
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

export default CarTrimScreen;