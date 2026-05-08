import { useScreenNavigation } from "@/common/Contexts/ScreenNavigationContext";
import {useSellCarData, Model, Make} from "@/common/Contexts/SellCarDataContext";
import { SELL_CAR_SCREENS } from "@/pages/sell-my-car/constants/screens";
import FlowOption from "@/pages/sell-my-car/components/FlowOption";
import FlowOptionBody from "@/pages/sell-my-car/components/FlowOptionBody";
import {useTranslation} from "@i18n";
import FlowStepTitle from "@/pages/sell-my-car/components/FlowStepTitle";
import FlowSearchBar from "@/pages/sell-my-car/components/FlowSearchBar";
import {useCallback, useEffect, useState} from "react";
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

const CarModelScreen = () => {
  const { actions: navActions } = useScreenNavigation();
  const { state, actions } = useSellCarData();
  const {tShort} = useTranslation();
  const [filteredModels, setFilteredModels] = useState<Model[]>(null);
  const [searchTerm, setSearchTerm] = useState(null);
  const loading = useBoolean(true);
  const lang = useLang();
  const handleModelSelect = (model: Model) => {
    actions.selectModel(model);

    // Check if the model has available extensions/trims
    const hasExtensions = state.brandsData?.extensions.some(
      (ext) => ext.model_id === model.id
    );

    // Skip extension screen if no extensions available
    if (hasExtensions) {
      navActions.navigateToScreen(SELL_CAR_SCREENS.CAR_EXTENSION);
    } else {
      // Skip to year screen
      navActions.navigateToScreen(SELL_CAR_SCREENS.CAR_YEAR);
    }
  };

  const searchModelsWrapper = useCallback((_items: Model[], searchTerm: string, limit?: number): Model[] => {
      setSearchTerm(searchTerm);
    return actions.searchModels(searchTerm, limit);
  }, [actions.searchModels]);

    const handleSearchResults = useCallback((results: Model[]) => {
        setFilteredModels(results);
        setTimeout(() => {
            loading.setFalse();
        }, 300)
    }, []);

    // Handle case when there are 8 or fewer models (no search bar rendered)
    useEffect(() => {
        if (state.availableModels && state.availableModels.length <= 8) {
            setFilteredModels(state.availableModels);
            loading.setFalse();
        }
    }, [state.availableModels]);

  if (!state.selection.make) {
    return (
      <div className="p-4">
        <p className="text-red-500">Please select a brand first</p>
      </div>
    );
  }

  if (state.availableModels.length === 0) {
    return (
      <div className="p-4">
        <p>No models available for {state.selection.make.name}</p>
      </div>
    );
  }

  return (
    <div id="sell-car-model-screen" className="flex flex-col h-full md:pb-6">
      {/* Fixed header section with title and search */}
      <FlowScreenHeaderSpacing>
          <FlowStepTitle>
              {tShort("sell_trade_v2/choose_model", {ns: "web_sell_trade"})}
          </FlowStepTitle>
          <If condition={state.availableModels?.length > 8}>
              <FlowSearchBar
                  options={state.availableModels || []}
                  searchFunction={searchModelsWrapper}
                  onSearch={handleSearchResults}
                  onSelect={handleModelSelect}
                  limit={200}
                  getItemKey={(make) => make.id}
                  placeholder={tShort("sell_trade_v2/search_brands_placeholder", {
                      ns: "web_sell_trade",
                  })}
                  showResults={false}
                  id={"model-search"}
              />
          </If>

      </FlowScreenHeaderSpacing>
        <FlowScreenBodySpacing>
            <Conditional condition={state?.isLoading || loading.value}>
                <Then>
                    <FlowOptionLoading />
                </Then>
                <Else>
                    <Conditional condition={filteredModels?.length !== 0}>
                        <Then>
                            <div id="sell-car-model-list" className="flex flex-col gap-3 md:grid md:grid-cols-6 md:gap-8"
                                dir={lang == 'ar'? 'rtl' : 'ltr'}
                            >
                                {filteredModels?.map((model) => (
                                    <FlowOption
                                        key={model.id}
                                        id={`sell-car-model-option-${model.id}`}
                                        onClick={() => handleModelSelect(model)}
                                    >
                                        <FlowOptionBody name={lang== 'ar'? model.name: model?.seo_name} imgUrl={state?.selection?.make?.logo}/>
                                    </FlowOption>
                                ))}
                            </div>
                        </Then>
                        <Else>
                            <If condition={filteredModels !== null && searchTerm !== null}>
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

export default CarModelScreen;