import { personalInfoSchema, professionalInfoSchema, billingInfoSchema } from "../types"; 

export function useMultiStepHook() {
  const [currentStep, setCurrentStep] = useState(0);
  const [formData, setFormData] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const isFirstStep = currentStep === 0;
  const isLastStep = currentStep === steps.length - 1;

  
}