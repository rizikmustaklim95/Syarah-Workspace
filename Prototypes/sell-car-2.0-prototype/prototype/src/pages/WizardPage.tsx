import { useSearchParams } from 'react-router-dom';
import { WizardProvider, useWizard } from '../contexts/WizardContext';
import ProgressBar from '../components/shared/ProgressBar';
import CarDetailsStep from '../components/wizard/CarDetailsStep';
import CarConditionStep from '../components/wizard/CarConditionStep';
import ContactInfoStep from '../components/wizard/ContactInfoStep';
import EstimatedPriceStep from '../components/wizard/EstimatedPriceStep';
import TradeInIntentStep from '../components/wizard/TradeInIntentStep';
import InspectionLocationStep from '../components/wizard/InspectionLocationStep';
import InspectionDateTimeStep from '../components/wizard/InspectionDateTimeStep';
import SuccessStep from '../components/wizard/SuccessStep';
import './WizardPage.css';

function WizardContent() {
  const { currentStep, totalSteps, prevStep } = useWizard();

  const renderStep = () => {
    switch (currentStep) {
      case 1: return <CarDetailsStep />;
      case 2: return <CarConditionStep />;
      case 3: return <ContactInfoStep />;
      case 4: return <EstimatedPriceStep />;
      case 5: return <TradeInIntentStep />;
      case 6: return <InspectionLocationStep />;
      case 7: return <InspectionDateTimeStep />;
      case 8: return <SuccessStep />;
      default: return <CarDetailsStep />;
    }
  };

  const isSuccess = currentStep === 8;

  return (
    <div className="wizard-page">
      <div className="wizard-container">
        {!isSuccess && (
          <ProgressBar
            current={currentStep}
            total={totalSteps}
            onBack={prevStep}
            showBack={currentStep > 1}
          />
        )}
        <div className="wizard-step-content slide-enter" key={currentStep}>
          {renderStep()}
        </div>
      </div>
    </div>
  );
}

export default function WizardPage() {
  const [params] = useSearchParams();
  const intent = params.get('intent') || undefined;
  const targetCarId = params.get('target_car_id') || undefined;

  return (
    <WizardProvider initialIntent={intent} initialTargetCarId={targetCarId}>
      <WizardContent />
    </WizardProvider>
  );
}
