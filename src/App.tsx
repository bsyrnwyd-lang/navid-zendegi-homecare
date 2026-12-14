import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { lazy, Suspense, memo } from "react";
import ScrollToTop from "./components/ScrollToTop";

// Eager-load homepage to ensure instant boot reliability
import Index from "./pages/Index";
const NotFound = lazy(() => import("./pages/NotFound"));

// Lazy load other pages for better performance
const CardiologyServices = lazy(() => import("./pages/CardiologyServices"));
const GeneralDoctorPage = lazy(() => import("./pages/GeneralDoctorPage"));
const AboutUsPage = lazy(() => import("./pages/AboutUsPage"));
const PricingPage = lazy(() => import("./pages/PricingPage"));
const ContactPage = lazy(() => import("./pages/ContactPage"));
const CollaborationPage = lazy(() => import("./pages/CollaborationPage"));
const DoctorsPage = lazy(() => import("./pages/DoctorsPage"));
const ArticlesPage = lazy(() => import("./pages/ArticlesPage"));

// Service pages
const SpecialistDoctorPage = lazy(() => import("./pages/services/SpecialistDoctorPage"));
const InternalMedicinePage = lazy(() => import("./pages/services/InternalMedicinePage"));
const NursingPage = lazy(() => import("./pages/services/NursingPage"));
const NeurologyPage = lazy(() => import("./pages/services/NeurologyPage"));
const UrologyPage = lazy(() => import("./pages/services/UrologyPage"));
const InfectiousDiseasePage = lazy(() => import("./pages/services/InfectiousDiseasePage"));
const PhysiotherapyPage = lazy(() => import("./pages/services/PhysiotherapyPage"));
const RadiologyPage = lazy(() => import("./pages/services/RadiologyPage"));
const ENTPage = lazy(() => import("./pages/services/ENTPage"));
const EchoECGPage = lazy(() => import("./pages/services/EchoECGPage"));
const HolterPage = lazy(() => import("./pages/services/HolterPage"));
const LaboratoryPage = lazy(() => import("./pages/services/LaboratoryPage"));
const GynecologyPage = lazy(() => import("./pages/services/GynecologyPage"));
const PsychiatryPage = lazy(() => import("./pages/services/PsychiatryPage"));
const OnlineDoctorPage = lazy(() => import("./pages/services/OnlineDoctorPage"));
const MedicalEquipmentRentalPage = lazy(() => import("./pages/services/MedicalEquipmentRentalPage"));

// Article pages - lazy loaded
const InfluenzaTreatmentPage = lazy(() => import("./pages/articles/InfluenzaTreatmentPage"));
const StrokeSymptomsPage = lazy(() => import("./pages/articles/StrokeSymptomsPage"));
const HeartAttackSymptomsPage = lazy(() => import("./pages/articles/HeartAttackSymptomsPage"));
const SmokingHeartEffectsPage = lazy(() => import("./pages/articles/SmokingHeartEffectsPage"));
const OpiumHeartEffectsPage = lazy(() => import("./pages/articles/OpiumHeartEffectsPage"));
const CholesterolTestPage = lazy(() => import("./pages/articles/CholesterolTestPage"));
const BreathingTreatmentPage = lazy(() => import("./pages/articles/BreathingTreatmentPage"));
const NeurobionAmpoule = lazy(() => import("./pages/articles/NeurobionAmpoule"));
const HeatExhaustionPage = lazy(() => import("./pages/articles/HeatExhaustionPage"));
const GardasilVaccinePage = lazy(() => import("./pages/articles/GardasilVaccinePage"));
const GenitalWartsPage = lazy(() => import("./pages/articles/GenitalWartsPage"));
const HPVPoolPage = lazy(() => import("./pages/articles/HPVPoolPage"));
const NailSpotsPage = lazy(() => import("./pages/articles/NailSpotsPage"));
const AICardiologyPage = lazy(() => import("./pages/articles/AICardiologyPage"));
const ChildrenFeverPage = lazy(() => import("./pages/articles/ChildrenFeverPage"));
const MigrainePage = lazy(() => import("./pages/articles/MigrainePage"));
const MeningitisPage = lazy(() => import("./pages/articles/MeningitisPage"));
const AirPollutionPage = lazy(() => import("./pages/articles/AirPollutionPage"));
const ChildrenAirPollutionPage = lazy(() => import("./pages/articles/ChildrenAirPollutionPage"));
const MouthUlcerPage = lazy(() => import("./pages/articles/MouthUlcerPage"));
const PressureInjuryPage = lazy(() => import("./pages/articles/PressureInjuryPage"));
const CoffeeHeartPage = lazy(() => import("./pages/articles/CoffeeHeartPage"));
const ColdTreatmentPage = lazy(() => import("./pages/articles/ColdTreatmentPage"));
const DepressionHeartDiseasePage = lazy(() => import("./pages/articles/DepressionHeartDiseasePage"));
const MedicalConsultationPage = lazy(() => import("./pages/articles/MedicalConsultationPage"));
const ChildGrowthMonitoringPage = lazy(() => import("./pages/articles/ChildGrowthMonitoringPage"));
const VitaminsHealthPage = lazy(() => import("./pages/articles/VitaminsHealthPage"));
const VaccinationPage = lazy(() => import("./pages/articles/VaccinationPage"));
const HIVAidsPage = lazy(() => import("./pages/articles/HIVAidsPage"));
const DiabetesPage = lazy(() => import("./pages/articles/DiabetesPage"));
const HyperhidrosisPage = lazy(() => import("./pages/articles/HyperhidrosisPage"));
const HeadachePage = lazy(() => import("./pages/articles/HeadachePage"));
const DizzinessPage = lazy(() => import("./pages/articles/DizzinessPage"));
const DepressionPage = lazy(() => import("./pages/articles/DepressionPage"));
const IVTherapyHomePage = lazy(() => import("./pages/articles/IVTherapyHomePage"));
const PatientDemandsPage = lazy(() => import("./pages/articles/PatientDemandsPage"));
const FeverTrackingPage = lazy(() => import("./pages/articles/FeverTrackingPage"));
const GreenTeaWeightLossPage = lazy(() => import("./pages/articles/GreenTeaWeightLossPage"));
const BreastMassPage = lazy(() => import("./pages/articles/BreastMassPage"));
const SkinItchingPage = lazy(() => import("./pages/articles/SkinItchingPage"));
const BloodPressurePage = lazy(() => import("./pages/articles/BloodPressurePage"));
const HairLossPage = lazy(() => import("./pages/articles/HairLossPage"));
const SkinMolesPage = lazy(() => import("./pages/articles/SkinMolesPage"));
const RubellaPregnancyPage = lazy(() => import("./pages/articles/RubellaPregnancyPage"));
const AngiographyFearPage = lazy(() => import("./pages/articles/AngiographyFearPage"));
const PostAngiographyMedicationsPage = lazy(() => import("./pages/articles/PostAngiographyMedicationsPage"));
const AngiographyRecoveryTimePage = lazy(() => import("./pages/articles/AngiographyRecoveryTimePage"));
const PostAngiographyLiftingPage = lazy(() => import("./pages/articles/PostAngiographyLiftingPage"));
const HeartFailureHomeCarePage = lazy(() => import("./pages/articles/HeartFailureHomeCarePage"));
const OrthostaticHypotensionPage = lazy(() => import("./pages/articles/OrthostaticHypotensionPage"));
const InfantRefluxPage = lazy(() => import("./pages/articles/InfantRefluxPage"));
const LegSwellingHeartPage = lazy(() => import("./pages/articles/LegSwellingHeartPage"));
const HeartPalpitationsPage = lazy(() => import("./pages/articles/HeartPalpitationsPage"));
const WarfarinPage = lazy(() => import("./pages/articles/WarfarinPage"));
const DiabetesPregnancyPage = lazy(() => import("./pages/articles/DiabetesPregnancyPage"));
const HighBloodPressurePage = lazy(() => import("./pages/articles/HighBloodPressurePage"));
const AtorvastatinPage = lazy(() => import("./pages/articles/AtorvastatinPage"));
const MediterraneanDietPage = lazy(() => import("./pages/articles/MediterraneanDietPage"));
const CocaineDangersPage = lazy(() => import("./pages/articles/CocaineDangersPage"));
const MarijuanaEffectsPage = lazy(() => import("./pages/articles/MarijuanaEffectsPage"));
const MethamphetamineEffectsPage = lazy(() => import("./pages/articles/MethamphetamineEffectsPage"));
const PantoprazolePage = lazy(() => import("./pages/articles/PantoprazolePage"));
const ADHDPage = lazy(() => import("./pages/articles/ADHDPage"));
const SleepTechniquesPage = lazy(() => import("./pages/articles/SleepTechniquesPage"));
const SacubitrilValsartanPage = lazy(() => import("./pages/articles/SacubitrilValsartanPage"));
const ValsartanPage = lazy(() => import("./pages/articles/ValsartanPage"));
const SertralinePage = lazy(() => import("./pages/articles/SertralinePage"));
const BotulismPage = lazy(() => import("./pages/articles/BotulismPage"));
const HPVTreatmentGuidePage = lazy(() => import("./pages/articles/HPVTreatmentGuidePage"));
const ElderlyCareGuidePage = lazy(() => import("./pages/articles/ElderlyCareGuidePage"));
const InfluenzaVaccinePage = lazy(() => import("./pages/articles/InfluenzaVaccinePage"));
const CuppingTherapyPage = lazy(() => import("./pages/articles/CuppingTherapyPage"));
const EchoHomePage = lazy(() => import("./pages/articles/EchoHomePage"));
const AdultFeverPage = lazy(() => import("./pages/articles/AdultFeverPage"));
const EchoIndicationsPage = lazy(() => import("./pages/articles/EchoIndicationsPage"));
const AFStrokeRiskPage = lazy(() => import("./pages/articles/AFStrokeRiskPage"));
const DexamethasonePage = lazy(() => import("./pages/articles/DexamethasonePage"));
const ECGHomePage = lazy(() => import("./pages/articles/ECGHomePage"));
const AsthmaPage = lazy(() => import("./pages/articles/AsthmaPage"));
const AspirinPage = lazy(() => import("./pages/articles/AspirinPage"));
const RosuvastatinPage = lazy(() => import("./pages/articles/RosuvastatinPage"));
const BisopropolPage = lazy(() => import("./pages/articles/BisopropolPage"));
const OsteoarthritisPage = lazy(() => import("./pages/articles/OsteoarthritisPage"));
const VaricoseVeinsPage = lazy(() => import("./pages/articles/VaricoseVeinsPage"));
const InfluenzaPreventionPage = lazy(() => import("./pages/articles/InfluenzaPreventionPage"));
const ClopidogrelPage = lazy(() => import("./pages/articles/ClopidogrelPage"));
const YogaHeartHealthPage = lazy(() => import("./pages/articles/YogaHeartHealthPage"));
const DASHDietPage = lazy(() => import("./pages/articles/DASHDietPage"));
const NormalBloodPressurePage = lazy(() => import("./pages/articles/NormalBloodPressurePage"));
const VitaminEPage = lazy(() => import("./pages/articles/VitaminEPage"));
const VitaminsColdPage = lazy(() => import("./pages/articles/VitaminsColdPage"));
const LegSwellingPage = lazy(() => import("./pages/articles/LegSwellingPage"));
const AbdominalPainPage = lazy(() => import("./pages/articles/AbdominalPainPage"));
const ConstipationPage = lazy(() => import("./pages/articles/ConstipationPage"));
const PregnancyNutritionPage = lazy(() => import("./pages/articles/PregnancyNutritionPage"));
const AspirationPneumoniaPage = lazy(() => import("./pages/articles/AspirationPneumoniaPage"));
const CitalopramPage = lazy(() => import("./pages/articles/CitalopramPage"));
const TelmisartanPage = lazy(() => import("./pages/articles/TelmisartanPage"));
const MaleUTIPage = lazy(() => import("./pages/articles/MaleUTIPage"));
const AngiographyPage = lazy(() => import("./pages/articles/AngiographyPage"));
const AngiographySedationPage = lazy(() => import("./pages/articles/AngiographySedationPage"));
const LowBackPainPage = lazy(() => import("./pages/articles/LowBackPainPage"));
const AppendicitisPage = lazy(() => import("./pages/articles/AppendicitisPage"));
const GinsengPage = lazy(() => import("./pages/articles/GinsengPage"));
const HerniaPainPage = lazy(() => import("./pages/articles/HerniaPainPage"));
const MedicalAnxietyPage = lazy(() => import("./pages/articles/MedicalAnxietyPage"));
const EveningPrimroseOilPage = lazy(() => import("./pages/articles/EveningPrimroseOilPage"));
const DrugCardiovascularEffectsPage = lazy(() => import("./pages/articles/DrugCardiovascularEffectsPage"));
const PregnancySupplementsPage = lazy(() => import("./pages/articles/PregnancySupplementsPage"));
const AirPollutionEffectsPage = lazy(() => import("./pages/articles/AirPollutionEffectsPage"));
const BloodPressureMeasurementPage = lazy(() => import("./pages/articles/BloodPressureMeasurementPage"));
const CardiacRehabPage = lazy(() => import("./pages/articles/CardiacRehabPage"));
const TroponinPage = lazy(() => import("./pages/articles/TroponinPage"));
const AnnualScreeningTestsPage = lazy(() => import("./pages/articles/AnnualScreeningTestsPage"));
const HPVVaccinePage = lazy(() => import("./pages/articles/HPVVaccinePage"));
const TrifluoperazinePage = lazy(() => import("./pages/articles/TrifluoperazinePage"));
const CervicalDiscPage = lazy(() => import("./pages/articles/CervicalDiscPage"));
const PregnancySleepPage = lazy(() => import("./pages/articles/PregnancySleepPage"));
const HuntingtonDiseasePage = lazy(() => import("./pages/articles/HuntingtonDiseasePage"));
const SMAPage = lazy(() => import("./pages/articles/SMAPage"));
const ThrombolyticAgentsPage = lazy(() => import("./pages/articles/ThrombolyticAgentsPage"));
const DVTAnticoagulantsPage = lazy(() => import("./pages/articles/DVTAnticoagulantsPage"));
const AIEthicsMedicalPage = lazy(() => import("./pages/articles/AIEthicsMedicalPage"));
const InfluenzaMortalityPage = lazy(() => import("./pages/articles/InfluenzaMortalityPage"));
const InfluenzaMedicationsPage = lazy(() => import("./pages/articles/InfluenzaMedicationsPage"));
const InfluenzaTransmissionPage = lazy(() => import("./pages/articles/InfluenzaTransmissionPage"));
const BotoxPage = lazy(() => import("./pages/articles/BotoxPage"));
const ColdVsFluPage = lazy(() => import("./pages/articles/ColdVsFluPage"));
const GreenTeaHealthPage = lazy(() => import("./pages/articles/GreenTeaHealthPage"));
const StrepThroatPage = lazy(() => import("./pages/articles/StrepThroatPage"));
const ZincSupplementPage = lazy(() => import("./pages/articles/ZincSupplementPage"));
const EarInfectionPage = lazy(() => import("./pages/articles/EarInfectionPage"));
const IronSupplementPage = lazy(() => import("./pages/articles/IronSupplementPage"));
const MagnesiumSupplementPage = lazy(() => import("./pages/articles/MagnesiumSupplementPage"));
const PhosphorusSupplementPage = lazy(() => import("./pages/articles/PhosphorusSupplementPage"));
const CalciumSupplementPage = lazy(() => import("./pages/articles/CalciumSupplementPage"));
const WeightLossInjectionsPage = lazy(() => import("./pages/articles/WeightLossInjectionsPage"));
const HemoglobinPage = lazy(() => import("./pages/articles/HemoglobinPage"));
const WhiteBloodCellsPage = lazy(() => import("./pages/articles/WhiteBloodCellsPage"));
const MetforminPage = lazy(() => import("./pages/articles/MetforminPage"));
const TiltTableTestPage = lazy(() => import("./pages/articles/TiltTableTestPage"));
const GoogleAdsLandingPage = lazy(() => import("./pages/GoogleAdsLandingPage"));
const HBIGInjectionPage = lazy(() => import("./pages/articles/HBIGInjectionPage"));
const HepatitisPage = lazy(() => import("./pages/articles/HepatitisPage"));
const TuberculosisPage = lazy(() => import("./pages/articles/TuberculosisPage"));
const TetanusPage = lazy(() => import("./pages/articles/TetanusPage"));
const PneumoniaPage = lazy(() => import("./pages/articles/PneumoniaPage"));
const CardiologyHomeServicesPage = lazy(() => import("./pages/articles/CardiologyHomeServicesPage"));
const SpecialistHomeVisitPage = lazy(() => import("./pages/articles/SpecialistHomeVisitPage"));
const IVSerumHomeSafetyPage = lazy(() => import("./pages/articles/IVSerumHomeSafetyPage"));
const NewbornJaundiceTestPage = lazy(() => import("./pages/articles/NewbornJaundiceTestPage"));
const SeborrheicDermatitisPage = lazy(() => import("./pages/articles/SeborrheicDermatitisPage"));
const LichenPlanusPage = lazy(() => import("./pages/articles/LichenPlanusPage"));
const FoodPoisoningPage = lazy(() => import("./pages/articles/FoodPoisoningPage"));
const EchoSafetyHomePage = lazy(() => import("./pages/articles/EchoSafetyHomePage"));
const ECGGuidePage = lazy(() => import("./pages/articles/ECGGuidePage"));
const HolterGuidePage = lazy(() => import("./pages/articles/HolterGuidePage"));
const DandruffPage = lazy(() => import("./pages/articles/DandruffPage"));
const ChestPainDiagnosisPage = lazy(() => import("./pages/articles/ChestPainDiagnosisPage"));
const ItraconazolePage = lazy(() => import("./pages/articles/ItraconazolePage"));
const CaptoprilPage = lazy(() => import("./pages/articles/CaptoprilPage"));
const SystolicDiastolicPage = lazy(() => import("./pages/articles/SystolicDiastolicPage"));
const SodiumPotassiumPage = lazy(() => import("./pages/articles/SodiumPotassiumPage"));
const LiverEnzymesPage = lazy(() => import("./pages/articles/LiverEnzymesPage"));
const PacemakerICDPage = lazy(() => import("./pages/articles/PacemakerICDPage"));
const MuscleBridgePage = lazy(() => import("./pages/articles/MuscleBridgePage"));
const MitralClipPage = lazy(() => import("./pages/articles/MitralClipPage"));
const MitralValveReplacementPage = lazy(() => import("./pages/articles/MitralValveReplacementPage"));
const TricuspidValveReplacementPage = lazy(() => import("./pages/articles/TricuspidValveReplacementPage"));
const TAVIProcedurePage = lazy(() => import("./pages/articles/TAVIProcedurePage"));
const CABGSurgeryPage = lazy(() => import("./pages/articles/CABGSurgeryPage"));
const AlopeciaAreataPage = lazy(() => import("./pages/articles/AlopeciaAreataPage"));
const HeartMedicationsWarningPage = lazy(() => import("./pages/articles/HeartMedicationsWarningPage"));
const LegEdemaPage = lazy(() => import("./pages/articles/LegEdemaPage"));
const INRMonitoringPage = lazy(() => import("./pages/articles/INRMonitoringPage"));
const HeparinEnoxaparinPage = lazy(() => import("./pages/articles/HeparinEnoxaparinPage"));
const SilentHeartAttackPage = lazy(() => import("./pages/articles/SilentHeartAttackPage"));
const PostCCUCarePage = lazy(() => import("./pages/articles/PostCCUCarePage"));
const ResistantHypertensionPage = lazy(() => import("./pages/articles/ResistantHypertensionPage"));
const PreoperativeCardiacEvaluationPage = lazy(() => import("./pages/articles/PreoperativeCardiacEvaluationPage"));
const PulmonaryEdemaPage = lazy(() => import("./pages/articles/PulmonaryEdemaPage"));
const PostprandialHypotensionPage = lazy(() => import("./pages/articles/PostprandialHypotensionPage"));
const PortableDeviceAccuracyPage = lazy(() => import("./pages/articles/PortableDeviceAccuracyPage"));
const HeartValveDiseasePage = lazy(() => import("./pages/articles/HeartValveDiseasePage"));
const DiabetesHeartPage = lazy(() => import("./pages/articles/DiabetesHeartPage"));
const BloodPressureReadingsPage = lazy(() => import("./pages/articles/BloodPressureReadingsPage"));
const CardiacRehabHomePage = lazy(() => import("./pages/articles/CardiacRehabHomePage"));
const WomenHeartDiseasePage = lazy(() => import("./pages/articles/WomenHeartDiseasePage"));
const SleepApneaHeartPage = lazy(() => import("./pages/articles/SleepApneaHeartPage"));
const SupplementsHeartAthletesPage = lazy(() => import("./pages/articles/SupplementsHeartAthletesPage"));
const DopplerDVTPage = lazy(() => import("./pages/articles/DopplerDVTPage"));
const AbdominalUltrasoundHomePage = lazy(() => import("./pages/articles/AbdominalUltrasoundHomePage"));
const UrologyUltrasoundHomePage = lazy(() => import("./pages/articles/UrologyUltrasoundHomePage"));
const GuillainBarrePage = lazy(() => import("./pages/articles/GuillainBarrePage"));
const BellsPalsyPage = lazy(() => import("./pages/articles/BellsPalsyPage"));
const OsteosarcomaPage = lazy(() => import("./pages/articles/OsteosarcomaPage"));
const ProstateVolumePage = lazy(() => import("./pages/articles/ProstateVolumePage"));
const DrugInteractionsHeartProstatePage = lazy(() => import("./pages/articles/DrugInteractionsHeartProstatePage"));
const EjectionFractionPage = lazy(() => import("./pages/articles/EjectionFractionPage"));
const SildenafilTadalafilPage = lazy(() => import("./pages/articles/SildenafilTadalafilPage"));
const AngiographyHistoryPage = lazy(() => import("./pages/articles/AngiographyHistoryPage"));
const AngiographyVsAngioplastyPage = lazy(() => import("./pages/articles/AngiographyVsAngioplastyPage"));
const MethocarbamolPage = lazy(() => import("./pages/articles/MethocarbamolPage"));
const LevothyroxinePage = lazy(() => import("./pages/articles/LevothyroxinePage"));
const ChromiumSupplementPage = lazy(() => import("./pages/articles/ChromiumSupplementPage"));
const RanolazinePage = lazy(() => import("./pages/articles/RanolazinePage"));
const IvabradinePage = lazy(() => import("./pages/articles/IvabradinePage"));
const IvabradineVsBetablockerPage = lazy(() => import("./pages/articles/IvabradineVsBetablockerPage"));
const HeartFailureDrugInteractionsPage = lazy(() => import("./pages/articles/HeartFailureDrugInteractionsPage"));
const HiddenStrokeHeartAttackPage = lazy(() => import("./pages/articles/HiddenStrokeHeartAttackPage"));
const HeartStrokeRiskQuizPage = lazy(() => import("./pages/articles/HeartStrokeRiskQuizPage"));
const RepathaEvolocumabPage = lazy(() => import("./pages/articles/RepathaEvolocumabPage"));
const FamotidinePage = lazy(() => import("./pages/articles/FamotidinePage"));
const DownSyndromeHomeVisitPage = lazy(() => import("./pages/articles/DownSyndromeHomeVisitPage"));
const CaffeineHeartEffectsPage = lazy(() => import("./pages/articles/CaffeineHeartEffectsPage"));
const TurnerSyndromePage = lazy(() => import("./pages/articles/TurnerSyndromePage"));
const HIVArticlePage = lazy(() => import("./pages/articles/HIVArticlePage"));
const HPVExerciseStressPage = lazy(() => import("./pages/articles/HPVExerciseStressPage"));
const PSVTArticlePage = lazy(() => import("./pages/articles/PSVTArticlePage"));
const StentSmokingArticlePage = lazy(() => import("./pages/articles/StentSmokingArticlePage"));
const AcidRainSkinPage = lazy(() => import("./pages/articles/AcidRainSkinPage"));
const FruitsHeartHealthPage = lazy(() => import("./pages/articles/FruitsHeartHealthPage"));
const LeechTherapyHeartPage = lazy(() => import("./pages/articles/LeechTherapyHeartPage"));
const TraditionalMedicineDangersPage = lazy(() => import("./pages/articles/TraditionalMedicineDangersPage"));
const UltrasoundPregnancySafetyPage = lazy(() => import("./pages/articles/UltrasoundPregnancySafetyPage"));
const MRIImagingArticlePage = lazy(() => import("./pages/articles/MRIImagingArticlePage"));
const ColdTreatmentHomePage = lazy(() => import("./pages/articles/ColdTreatmentHomePage"));
const AnomalyScanPregnancyPage = lazy(() => import("./pages/articles/AnomalyScanPregnancyPage"));
const CelluliteTreatmentPage = lazy(() => import("./pages/articles/CelluliteTreatmentPage"));
const AnemiaHeartPage = lazy(() => import("./pages/articles/AnemiaHeartPage"));
const HypothyroidismHeartPage = lazy(() => import("./pages/articles/HypothyroidismHeartPage"));
const StressHeartPage = lazy(() => import("./pages/articles/StressHeartPage"));
const VitaminDDeficiencyPage = lazy(() => import("./pages/articles/VitaminDDeficiencyPage"));
const WomenUrinaryInfectionPage = lazy(() => import("./pages/articles/WomenUrinaryInfectionPage"));


const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5, // 5 minutes
      gcTime: 1000 * 60 * 30, // 30 minutes (formerly cacheTime)
      refetchOnWindowFocus: false,
      retry: 1,
    },
  },
});

const LoadingFallback = memo(() => (
  <div className="min-h-screen flex items-center justify-center bg-background">
    <div className="flex flex-col items-center gap-4">
      <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
      <p className="text-muted-foreground text-lg">در حال بارگذاری...</p>
    </div>
  </div>
));

LoadingFallback.displayName = 'LoadingFallback';

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <ScrollToTop />
        <Suspense fallback={<LoadingFallback />}>
          <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/general-doctor" element={<GeneralDoctorPage />} />
          <Route path="/cardiology" element={<CardiologyServices />} />
          <Route path="/about" element={<AboutUsPage />} />
          <Route path="/pricing" element={<PricingPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/collaboration" element={<CollaborationPage />} />
          <Route path="/doctors" element={<DoctorsPage />} />
          <Route path="/articles" element={<ArticlesPage />} />
          
          {/* Service Pages */}
          <Route path="/services/specialist" element={<SpecialistDoctorPage />} />
          <Route path="/services/internal" element={<InternalMedicinePage />} />
          <Route path="/services/nursing" element={<NursingPage />} />
          <Route path="/services/neurology" element={<NeurologyPage />} />
          <Route path="/services/urology" element={<UrologyPage />} />
          <Route path="/services/infectious" element={<InfectiousDiseasePage />} />
          <Route path="/services/physiotherapy" element={<PhysiotherapyPage />} />
          <Route path="/services/radiology" element={<RadiologyPage />} />
          <Route path="/services/ent" element={<ENTPage />} />
          <Route path="/services/echo-ecg" element={<EchoECGPage />} />
          <Route path="/services/holter" element={<HolterPage />} />
          <Route path="/services/laboratory" element={<LaboratoryPage />} />
          <Route path="/services/gynecology" element={<GynecologyPage />} />
          <Route path="/services/psychiatry" element={<PsychiatryPage />} />
          <Route path="/services/online-doctor" element={<OnlineDoctorPage />} />
          <Route path="/services/medical-equipment-rental" element={<MedicalEquipmentRentalPage />} />
          
          {/* Article Pages */}
          <Route path="/articles/influenza-treatment" element={<InfluenzaTreatmentPage />} />
          <Route path="/articles/stroke-symptoms" element={<StrokeSymptomsPage />} />
          <Route path="/articles/heart-attack-symptoms" element={<HeartAttackSymptomsPage />} />
          <Route path="/articles/smoking-heart-effects" element={<SmokingHeartEffectsPage />} />
          <Route path="/articles/opium-heart-effects" element={<OpiumHeartEffectsPage />} />
          <Route path="/articles/cholesterol-test" element={<CholesterolTestPage />} />
          <Route path="/articles/breathing-treatment" element={<BreathingTreatmentPage />} />
          <Route path="/articles/neurobion-ampoule" element={<NeurobionAmpoule />} />
          <Route path="/articles/heat-exhaustion" element={<HeatExhaustionPage />} />
          <Route path="/articles/gardasil-vaccine" element={<GardasilVaccinePage />} />
          <Route path="/articles/genital-warts" element={<GenitalWartsPage />} />
          <Route path="/articles/hpv-pool" element={<HPVPoolPage />} />
          <Route path="/articles/nail-spots" element={<NailSpotsPage />} />
          <Route path="/articles/ai-cardiology" element={<AICardiologyPage />} />
          <Route path="/articles/children-fever" element={<ChildrenFeverPage />} />
          <Route path="/articles/migraine" element={<MigrainePage />} />
          <Route path="/articles/meningitis" element={<MeningitisPage />} />
           <Route path="/articles/air-pollution" element={<AirPollutionPage />} />
           <Route path="/articles/children-air-pollution" element={<ChildrenAirPollutionPage />} />
           <Route path="/articles/mouth-ulcer" element={<MouthUlcerPage />} />
           <Route path="/articles/pressure-injury" element={<PressureInjuryPage />} />
          <Route path="/articles/coffee-heart" element={<CoffeeHeartPage />} />
          <Route path="/articles/cold-treatment" element={<ColdTreatmentPage />} />
          <Route path="/articles/depression-heart-disease" element={<DepressionHeartDiseasePage />} />
           <Route path="/articles/medical-consultation" element={<MedicalConsultationPage />} />
           <Route path="/articles/child-growth-monitoring" element={<ChildGrowthMonitoringPage />} />
           <Route path="/articles/vitamins-health" element={<VitaminsHealthPage />} />
           <Route path="/articles/vaccination" element={<VaccinationPage />} />
           <Route path="/articles/hiv-aids" element={<HIVAidsPage />} />
           <Route path="/articles/diabetes" element={<DiabetesPage />} />
           <Route path="/articles/hyperhidrosis" element={<HyperhidrosisPage />} />
           <Route path="/articles/echo-home" element={<EchoHomePage />} />
           <Route path="/articles/headache" element={<HeadachePage />} />
           <Route path="/articles/dizziness" element={<DizzinessPage />} />
          <Route path="/articles/depression" element={<DepressionPage />} />
          <Route path="/articles/iv-therapy-home" element={<IVTherapyHomePage />} />
          <Route path="/articles/patient-demands" element={<PatientDemandsPage />} />
          <Route path="/articles/fever-tracking" element={<FeverTrackingPage />} />
          <Route path="/articles/green-tea-weight-loss" element={<GreenTeaWeightLossPage />} />
           <Route path="/articles/breast-mass" element={<BreastMassPage />} />
           <Route path="/articles/skin-itching" element={<SkinItchingPage />} />
           <Route path="/articles/blood-pressure" element={<BloodPressurePage />} />
           <Route path="/articles/hair-loss" element={<HairLossPage />} />
           <Route path="/articles/skin-moles" element={<SkinMolesPage />} />
           <Route path="/articles/rubella-pregnancy" element={<RubellaPregnancyPage />} />
           <Route path="/articles/angiography" element={<AngiographyPage />} />
            <Route path="/articles/angiography-sedation" element={<AngiographySedationPage />} />
            <Route path="/articles/low-back-pain" element={<LowBackPainPage />} />
            <Route path="/articles/appendicitis" element={<AppendicitisPage />} />
           <Route path="/articles/angiography-fear" element={<AngiographyFearPage />} />
           <Route path="/articles/post-angiography-medications" element={<PostAngiographyMedicationsPage />} />
           <Route path="/articles/angiography-recovery-time" element={<AngiographyRecoveryTimePage />} />
           <Route path="/articles/post-angiography-lifting" element={<PostAngiographyLiftingPage />} />
           <Route path="/articles/heart-palpitations" element={<HeartPalpitationsPage />} />
           <Route path="/articles/heart-failure-home-care" element={<HeartFailureHomeCarePage />} />
           <Route path="/articles/orthostatic-hypotension" element={<OrthostaticHypotensionPage />} />
           <Route path="/articles/infant-reflux" element={<InfantRefluxPage />} />
           <Route path="/articles/leg-swelling-heart" element={<LegSwellingHeartPage />} />
            <Route path="/articles/warfarin" element={<WarfarinPage />} />
            <Route path="/articles/diabetes-pregnancy" element={<DiabetesPregnancyPage />} />
            <Route path="/articles/high-blood-pressure-control" element={<HighBloodPressurePage />} />
           <Route path="/articles/atorvastatin" element={<AtorvastatinPage />} />
           <Route path="/articles/mediterranean-diet" element={<MediterraneanDietPage />} />
           <Route path="/articles/cocaine-dangers" element={<CocaineDangersPage />} />
           <Route path="/articles/marijuana-effects" element={<MarijuanaEffectsPage />} />
           <Route path="/articles/methamphetamine-effects" element={<MethamphetamineEffectsPage />} />
           <Route path="/articles/pantoprazole" element={<PantoprazolePage />} />
            <Route path="/articles/adhd" element={<ADHDPage />} />
            <Route path="/articles/sleep-techniques" element={<SleepTechniquesPage />} />
             <Route path="/articles/sacubitril-valsartan" element={<SacubitrilValsartanPage />} />
             <Route path="/articles/valsartan" element={<ValsartanPage />} />
             <Route path="/articles/sertraline" element={<SertralinePage />} />
            <Route path="/articles/botulism" element={<BotulismPage />} />
           <Route path="/articles/hpv-treatment-guide" element={<HPVTreatmentGuidePage />} />
           <Route path="/articles/elderly-care-guide" element={<ElderlyCareGuidePage />} />
           <Route path="/articles/influenza-vaccine" element={<InfluenzaVaccinePage />} />
           <Route path="/articles/cupping-therapy" element={<CuppingTherapyPage />} />
           <Route path="/articles/adult-fever" element={<AdultFeverPage />} />
           <Route path="/articles/echo-indications" element={<EchoIndicationsPage />} />
           <Route path="/articles/af-stroke-risk" element={<AFStrokeRiskPage />} />
           <Route path="/articles/dexamethasone" element={<DexamethasonePage />} />
           <Route path="/articles/ecg-home" element={<ECGHomePage />} />
           <Route path="/articles/asthma" element={<AsthmaPage />} />
           <Route path="/articles/aspirin" element={<AspirinPage />} />
           <Route path="/articles/rosuvastatin" element={<RosuvastatinPage />} />
           <Route path="/articles/bisoprolol" element={<BisopropolPage />} />
           <Route path="/articles/osteoarthritis" element={<OsteoarthritisPage />} />
           <Route path="/articles/varicose-veins" element={<VaricoseVeinsPage />} />
           <Route path="/articles/influenza-prevention" element={<InfluenzaPreventionPage />} />
           <Route path="/articles/clopidogrel" element={<ClopidogrelPage />} />
           <Route path="/articles/yoga-heart-health" element={<YogaHeartHealthPage />} />
           <Route path="/articles/dash-diet" element={<DASHDietPage />} />
               <Route path="/articles/normal-blood-pressure" element={<NormalBloodPressurePage />} />
                <Route path="/articles/vitamin-e" element={<VitaminEPage />} />
                <Route path="/articles/vitamins-cold" element={<VitaminsColdPage />} />
                <Route path="/articles/leg-swelling" element={<LegSwellingPage />} />
                <Route path="/articles/abdominal-pain" element={<AbdominalPainPage />} />
                 <Route path="/articles/constipation" element={<ConstipationPage />} />
                 <Route path="/articles/pregnancy-nutrition" element={<PregnancyNutritionPage />} />
                 <Route path="/articles/aspiration-pneumonia" element={<AspirationPneumoniaPage />} />
                 <Route path="/articles/citalopram" element={<CitalopramPage />} />
                 <Route path="/articles/telmisartan" element={<TelmisartanPage />} />
                 <Route path="/articles/male-uti" element={<MaleUTIPage />} />
                 <Route path="/articles/low-back-pain" element={<LowBackPainPage />} />
                 <Route path="/articles/appendicitis" element={<AppendicitisPage />} />
                 <Route path="/articles/ginseng" element={<GinsengPage />} />
                 <Route path="/articles/hernia-pain" element={<HerniaPainPage />} />
                 <Route path="/articles/medical-anxiety" element={<MedicalAnxietyPage />} />
                 <Route path="/articles/evening-primrose-oil" element={<EveningPrimroseOilPage />} />
                 <Route path="/articles/drug-cardiovascular-effects" element={<DrugCardiovascularEffectsPage />} />
                 <Route path="/articles/vitamins-health" element={<VitaminsHealthPage />} />
                 <Route path="/articles/pregnancy-supplements" element={<PregnancySupplementsPage />} />
                 <Route path="/articles/air-pollution-effects" element={<AirPollutionEffectsPage />} />
                 <Route path="/articles/blood-pressure-measurement" element={<BloodPressureMeasurementPage />} />
                 <Route path="/articles/cardiac-rehab" element={<CardiacRehabPage />} />
                 <Route path="/articles/troponin" element={<TroponinPage />} />
                 <Route path="/articles/annual-screening-tests" element={<AnnualScreeningTestsPage />} />
                 <Route path="/articles/hpv-vaccine" element={<HPVVaccinePage />} />
                  <Route path="/articles/trifluoperazine" element={<TrifluoperazinePage />} />
                   <Route path="/articles/cervical-disc" element={<CervicalDiscPage />} />
                   <Route path="/articles/pregnancy-sleep" element={<PregnancySleepPage />} />
                   <Route path="/articles/huntington-disease" element={<HuntingtonDiseasePage />} />
                   <Route path="/articles/sma" element={<SMAPage />} />
                    <Route path="/articles/thrombolytic-agents" element={<ThrombolyticAgentsPage />} />
                    <Route path="/articles/dvt-anticoagulants" element={<DVTAnticoagulantsPage />} />
                    <Route path="/articles/ai-ethics-medical" element={<AIEthicsMedicalPage />} />
                    <Route path="/articles/influenza-mortality" element={<InfluenzaMortalityPage />} />
                     <Route path="/articles/influenza-medications" element={<InfluenzaMedicationsPage />} />
                     <Route path="/articles/influenza-transmission" element={<InfluenzaTransmissionPage />} />
                     <Route path="/articles/botox" element={<BotoxPage />} />
                     <Route path="/articles/cold-vs-flu" element={<ColdVsFluPage />} />
                     <Route path="/articles/green-tea-health" element={<GreenTeaHealthPage />} />
                     <Route path="/articles/strep-throat" element={<StrepThroatPage />} />
                     <Route path="/articles/zinc-supplement" element={<ZincSupplementPage />} />
                     <Route path="/articles/ear-infection" element={<EarInfectionPage />} />
                     <Route path="/articles/iron-supplement" element={<IronSupplementPage />} />
                     <Route path="/articles/magnesium-supplement" element={<MagnesiumSupplementPage />} />
                     <Route path="/articles/phosphorus-supplement" element={<PhosphorusSupplementPage />} />
                     <Route path="/articles/calcium-supplement" element={<CalciumSupplementPage />} />
                     <Route path="/articles/weight-loss-injections" element={<WeightLossInjectionsPage />} />
                     <Route path="/articles/hemoglobin" element={<HemoglobinPage />} />
                     <Route path="/articles/white-blood-cells" element={<WhiteBloodCellsPage />} />
                      <Route path="/articles/metformin" element={<MetforminPage />} />
                      <Route path="/articles/tilt-table-test" element={<TiltTableTestPage />} />
                      
                      {/* Google Ads Landing Page */}
                      <Route path="/doctor-at-home" element={<GoogleAdsLandingPage />} />
                      <Route path="/articles/hbig-injection" element={<HBIGInjectionPage />} />
                      <Route path="/articles/hepatitis" element={<HepatitisPage />} />
                      <Route path="/articles/tuberculosis" element={<TuberculosisPage />} />
                      <Route path="/articles/tetanus" element={<TetanusPage />} />
                      <Route path="/articles/pneumonia" element={<PneumoniaPage />} />
                      <Route path="/articles/cardiology-home-services" element={<CardiologyHomeServicesPage />} />
                      <Route path="/articles/specialist-home-visit" element={<SpecialistHomeVisitPage />} />
                       <Route path="/articles/iv-serum-home-safety" element={<IVSerumHomeSafetyPage />} />
                       <Route path="/articles/newborn-jaundice-test" element={<NewbornJaundiceTestPage />} />
                       <Route path="/articles/seborrheic-dermatitis" element={<SeborrheicDermatitisPage />} />
                       <Route path="/articles/lichen-planus" element={<LichenPlanusPage />} />
                       <Route path="/articles/food-poisoning" element={<FoodPoisoningPage />} />
                       <Route path="/articles/echo-safety-home" element={<EchoSafetyHomePage />} />
                       <Route path="/articles/ecg-guide" element={<ECGGuidePage />} />
                       <Route path="/articles/holter-guide" element={<HolterGuidePage />} />
                       <Route path="/articles/dandruff" element={<DandruffPage />} />
                       <Route path="/articles/chest-pain-diagnosis" element={<ChestPainDiagnosisPage />} />
                       <Route path="/articles/itraconazole" element={<ItraconazolePage />} />
                       <Route path="/articles/captopril" element={<CaptoprilPage />} />
                       <Route path="/articles/systolic-diastolic" element={<SystolicDiastolicPage />} />
                       <Route path="/articles/sodium-potassium" element={<SodiumPotassiumPage />} />
                       <Route path="/articles/liver-enzymes" element={<LiverEnzymesPage />} />
                       <Route path="/articles/pacemaker-icd" element={<PacemakerICDPage />} />
                       <Route path="/articles/muscle-bridge" element={<MuscleBridgePage />} />
                       <Route path="/articles/mitral-clip" element={<MitralClipPage />} />
                       <Route path="/articles/mitral-valve-replacement" element={<MitralValveReplacementPage />} />
                       <Route path="/articles/tricuspid-valve-replacement" element={<TricuspidValveReplacementPage />} />
                       <Route path="/articles/tavi-procedure" element={<TAVIProcedurePage />} />
                       <Route path="/articles/cabg-surgery" element={<CABGSurgeryPage />} />
                       <Route path="/articles/alopecia-areata" element={<AlopeciaAreataPage />} />
                       <Route path="/articles/heart-medications-warning" element={<HeartMedicationsWarningPage />} />
                       <Route path="/articles/leg-edema" element={<LegEdemaPage />} />
                       <Route path="/articles/inr-monitoring" element={<INRMonitoringPage />} />
                       <Route path="/articles/heparin-enoxaparin" element={<HeparinEnoxaparinPage />} />
                       <Route path="/articles/silent-heart-attack" element={<SilentHeartAttackPage />} />
                       <Route path="/articles/post-ccu-care" element={<PostCCUCarePage />} />
                       <Route path="/articles/resistant-hypertension" element={<ResistantHypertensionPage />} />
                       <Route path="/articles/preoperative-cardiac-evaluation" element={<PreoperativeCardiacEvaluationPage />} />
                       <Route path="/articles/pulmonary-edema" element={<PulmonaryEdemaPage />} />
                       <Route path="/articles/postprandial-hypotension" element={<PostprandialHypotensionPage />} />
                       <Route path="/articles/portable-device-accuracy" element={<PortableDeviceAccuracyPage />} />
                       <Route path="/articles/heart-valve-disease" element={<HeartValveDiseasePage />} />
                       <Route path="/articles/diabetes-heart" element={<DiabetesHeartPage />} />
                       <Route path="/articles/blood-pressure-readings" element={<BloodPressureReadingsPage />} />
                       <Route path="/articles/cardiac-rehab-home" element={<CardiacRehabHomePage />} />
                       <Route path="/articles/women-heart-disease" element={<WomenHeartDiseasePage />} />
                       <Route path="/articles/sleep-apnea-heart" element={<SleepApneaHeartPage />} />
                       <Route path="/articles/supplements-heart-athletes" element={<SupplementsHeartAthletesPage />} />
                       <Route path="/articles/doppler-dvt" element={<DopplerDVTPage />} />
                       <Route path="/articles/abdominal-ultrasound-home" element={<AbdominalUltrasoundHomePage />} />
                       <Route path="/articles/urology-ultrasound-home" element={<UrologyUltrasoundHomePage />} />
                       <Route path="/articles/guillain-barre" element={<GuillainBarrePage />} />
                       <Route path="/articles/bells-palsy" element={<BellsPalsyPage />} />
                       <Route path="/articles/osteosarcoma" element={<OsteosarcomaPage />} />
                       <Route path="/articles/prostate-volume" element={<ProstateVolumePage />} />
                       <Route path="/articles/drug-interactions-heart-prostate" element={<DrugInteractionsHeartProstatePage />} />
                       <Route path="/articles/ejection-fraction" element={<EjectionFractionPage />} />
                       <Route path="/articles/sildenafil-tadalafil" element={<SildenafilTadalafilPage />} />
                       <Route path="/articles/angiography-history" element={<AngiographyHistoryPage />} />
                       <Route path="/articles/angiography-vs-angioplasty" element={<AngiographyVsAngioplastyPage />} />
                        <Route path="/articles/methocarbamol" element={<MethocarbamolPage />} />
                        <Route path="/articles/levothyroxine" element={<LevothyroxinePage />} />
                        <Route path="/articles/chromium-supplement" element={<ChromiumSupplementPage />} />
                        <Route path="/articles/ranolazine" element={<RanolazinePage />} />
                        <Route path="/articles/ivabradine" element={<IvabradinePage />} />
                        <Route path="/articles/ivabradine-vs-betablocker" element={<IvabradineVsBetablockerPage />} />
                         <Route path="/articles/heart-failure-drug-interactions" element={<HeartFailureDrugInteractionsPage />} />
                         <Route path="/articles/hidden-stroke-heart-attack-symptoms" element={<HiddenStrokeHeartAttackPage />} />
                         <Route path="/articles/heart-stroke-risk-quiz" element={<HeartStrokeRiskQuizPage />} />
                         <Route path="/articles/repatha-evolocumab" element={<RepathaEvolocumabPage />} />
                          <Route path="/articles/famotidine" element={<FamotidinePage />} />
                          <Route path="/articles/down-syndrome-home-visit" element={<DownSyndromeHomeVisitPage />} />
                          <Route path="/articles/caffeine-heart-effects" element={<CaffeineHeartEffectsPage />} />
                          <Route path="/articles/turner-syndrome" element={<TurnerSyndromePage />} />
                          <Route path="/articles/hiv-modern-treatment" element={<HIVArticlePage />} />
                          <Route path="/articles/hpv-exercise-stress" element={<HPVExerciseStressPage />} />
                          <Route path="/articles/psvt-sudden-tachycardia" element={<PSVTArticlePage />} />
                          <Route path="/articles/stent-smoking-danger" element={<StentSmokingArticlePage />} />
                          <Route path="/articles/acid-rain-skin" element={<AcidRainSkinPage />} />
                          <Route path="/articles/fruits-heart-health" element={<FruitsHeartHealthPage />} />
                          <Route path="/articles/leech-therapy-heart" element={<LeechTherapyHeartPage />} />
                           <Route path="/articles/traditional-medicine-dangers" element={<TraditionalMedicineDangersPage />} />
                           <Route path="/articles/ultrasound-pregnancy-safety" element={<UltrasoundPregnancySafetyPage />} />
                           <Route path="/articles/mri-imaging-guide" element={<MRIImagingArticlePage />} />
                            <Route path="/articles/cold-treatment-home" element={<ColdTreatmentHomePage />} />
                            <Route path="/articles/anomaly-scan-pregnancy" element={<AnomalyScanPregnancyPage />} />
                            <Route path="/articles/cellulite-treatment" element={<CelluliteTreatmentPage />} />
                            <Route path="/articles/anemia-heart" element={<AnemiaHeartPage />} />
                            <Route path="/articles/hypothyroidism-heart" element={<HypothyroidismHeartPage />} />
                            <Route path="/articles/stress-heart" element={<StressHeartPage />} />
                            <Route path="/articles/vitamin-d-deficiency" element={<VitaminDDeficiencyPage />} />
                            <Route path="/articles/women-urinary-infection" element={<WomenUrinaryInfectionPage />} />


                   {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
         </Routes>
        </Suspense>
       </BrowserRouter>
     </TooltipProvider>
   </QueryClientProvider>
 );
 
 export default App;
