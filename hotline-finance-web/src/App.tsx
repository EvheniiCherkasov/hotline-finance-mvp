import { useState } from 'react';
import LandingScreen from './screens/LandingScreen';
import LoadingScreen from './screens/LoadingScreen';
import CatalogScreen from './screens/CatalogScreen';
import CO1Screen from './screens/CO1Screen';
import CO2Screen from './screens/CO2Screen';
import CO3aScreen from './screens/CO3aScreen';
import CO3bScreen from './screens/CO3bScreen';
import CO4Screen from './screens/CO4Screen';
import CO5Screen from './screens/CO5Screen';
import CO6Screen from './screens/CO6Screen';
import CO7Screen from './screens/CO7Screen';
import SuccessScreen from './screens/SuccessScreen';
import { AnimatePresence, motion } from 'framer-motion';

const steps = [
  'landing', 
  'loading', 
  'catalog', 
  'co1', 
  'co2', 
  'co3a', 
  'co3b', 
  'co4', 
  'co5', 
  'co6', 
  'co7',
  'success'
] as const;

type Step = typeof steps[number];

function App() {
  const [currentStep, setCurrentStep] = useState<Step>('landing');
  const [plate, setPlate] = useState('');

  const nextStep = () => {
    const currentIndex = steps.indexOf(currentStep);
    if (currentIndex < steps.length - 1) {
      setCurrentStep(steps[currentIndex + 1]);
    }
  };

  const prevStep = () => {
    const currentIndex = steps.indexOf(currentStep);
    if (currentIndex > 0) {
      setCurrentStep(steps[currentIndex - 1]);
    }
  };

  const goToCatalog = (inputPlate: string) => {
    if (inputPlate === 'MANUAL') {
      setCurrentStep('co1');
      return;
    }
    setPlate(inputPlate);
    setCurrentStep('loading');
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans Antialiased selection:bg-hot-orange/20 overflow-x-hidden">
      <AnimatePresence mode="wait">
        <motion.div
          key={currentStep}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.3, ease: 'easeInOut' }}
          className="max-w-md mx-auto min-h-screen flex flex-col relative"
        >
          {currentStep === 'landing' && <LandingScreen onNext={goToCatalog} />}
          {currentStep === 'loading' && <LoadingScreen onNext={() => setCurrentStep('catalog')} />}
          {currentStep === 'catalog' && <CatalogScreen onNext={nextStep} plate={plate} />}
          {currentStep === 'co1' && <CO1Screen onNext={nextStep} onBack={prevStep} plate={plate} />}
          {currentStep === 'co2' && <CO2Screen onNext={nextStep} onBack={prevStep} />}
          {currentStep === 'co3a' && <CO3aScreen onNext={nextStep} onBack={prevStep} />}
          {currentStep === 'co3b' && <CO3bScreen onNext={nextStep} onBack={prevStep} />}
          {currentStep === 'co4' && <CO4Screen onNext={nextStep} onBack={prevStep} />}
          {currentStep === 'co5' && <CO5Screen onNext={nextStep} onBack={prevStep} />}
          {currentStep === 'co6' && <CO6Screen onNext={nextStep} onBack={prevStep} />}
          {currentStep === 'co7' && <CO7Screen onBack={prevStep} onSuccess={() => setCurrentStep('success')} />}
          {currentStep === 'success' && <SuccessScreen onHome={() => setCurrentStep('landing')} />}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

export default App;
