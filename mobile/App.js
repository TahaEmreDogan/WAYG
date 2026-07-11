import { StatusBar } from "expo-status-bar";
import * as Haptics from "expo-haptics";
import { LinearGradient } from "expo-linear-gradient";
import {
  Alert,
  Animated,
  Easing,
  Image,
  ImageBackground,
  KeyboardAvoidingView,
  Modal,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View
} from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import {
  Bookmark,
  Bot,
  CalendarDays,
  Camera,
  Check,
  ChevronDown,
  ChevronRight,
  Compass,
  DollarSign,
  Edit3,
  Globe2,
  Heart,
  KeyRound,
  LockKeyhole,
  LogIn,
  LogOut,
  Mail,
  MapPin,
  MessageCircle,
  Minus,
  Plane,
  Plus,
  RefreshCw,
  Route,
  Save,
  Send,
  ShieldCheck,
  Sparkles,
  Star,
  Trash2,
  User,
  UserPlus,
  Users,
  Wallet
} from "lucide-react-native";
import { useEffect, useMemo, useRef, useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import * as ImageManipulator from "expo-image-manipulator";
import * as ImagePicker from "expo-image-picker";

import { colors, radii, spacing } from "./src/theme";
import {
  destinations,
  estimateTrip,
  findDestination,
  formatTry,
  getDefaultStartDateIso,
  getPlanOrigin,
  normalizeEndDate,
  shiftIsoDate,
  transports,
  travelStyles
} from "./src/data/destinations";
import { askWaygAssistant, calculateLiveTripEstimate } from "./src/services/api";
import {
  createCommunityReply,
  createCommunityTopic,
  createDestinationReview,
  deleteDestinationReview,
  deleteCloudPlan,
  loadCloudFavorites,
  loadAdminReviews,
  loadCloudPlans,
  loadCloudProfile,
  loadCommunityReplies,
  loadCommunityTopics,
  loadDestinationReviewSummaries,
  loadDestinationReviews,
  saveCloudPlan,
  saveCloudFavorites,
  saveCloudProfile,
  updateDestinationReviewStatus
} from "./src/services/cloudData";
import {
  createAccountWithEmail,
  isFirebaseConfigured,
  sendPasswordReset,
  signInWithEmail,
  signOutCurrentUser,
  subscribeToAuthState,
  updateCurrentUserPassword,
  updateCurrentUserProfile
} from "./src/services/firebase";
import { loadExchangeRates } from "./src/services/rates";
import { deleteTripPlan, loadSavedPlans, saveTripPlan } from "./src/storage/plans";

const tabs = [
  { id: "discover", labelKey: "tab.discover", Icon: Compass },
  { id: "plan", labelKey: "tab.plan", Icon: Route },
  { id: "community", labelKey: "tab.community", Icon: Users },
  { id: "profile", labelKey: "tab.profile", Icon: User }
];

const SETTINGS_KEY = "wayg_mobile_settings";
const FAVORITES_KEY = "wayg_mobile_favorite_destinations";
const ONBOARDING_KEY = "wayg_mobile_onboarding_complete";
const destinationImageFallback = require("./assets/WAYG.png");

const copy = {
  tr: {
    "tab.discover": "Kesfet",
    "tab.plan": "Plan",
    "tab.map": "Harita",
    "tab.community": "Topluluk",
    "tab.profile": "Profil",
    appTitle: "Where Are You Going?",
    aiHint: "Seyahat asistanin hazir",
    onboardingTitle: "WAYG ile seyahati sade planla",
    onboardingText: "Rota fikirleri, butce, favoriler ve topluluk tek yerde.",
    onboardingPlanTitle: "Rotani sec",
    onboardingPlanText: "Sehirleri karsilastir, vize ve pasaport bilgisini gor.",
    onboardingBudgetTitle: "Butceni hesapla",
    onboardingBudgetText: "Ulasim, konaklama ve gunluk harcamalari netlestir.",
    onboardingCommunityTitle: "Deneyimlerden yararlan",
    onboardingCommunityText: "Gezgin yorumlari ve AI yardimi ile karar ver.",
    authWelcomeTitle: "Uygulamaya nasil girmek istersin?",
    authWelcomeText: "Hesap acarsan planlarin bulutta saklanir; misafir olarak hemen kesfe baslayabilirsin.",
    continueAsGuest: "Misafir devam et",
    next: "Devam",
    startNow: "Basla",
    onboardingSplashTagline: "Seyahat planini akilli, hizli ve sade kur.",
    onboardingSkip: "Gec",
    onboardingBack: "Geri",
    onboardingProgress: "{current}/{total}",
    onboardingLanguageTitle: "Dilini sec",
    onboardingLanguageText: "WAYG'i hangi dilde kullanmak istedigini sec. Bunu profil ayarlarindan sonra degistirebilirsin.",
    onboardingLanguageContinue: "Sec ve devam et",
    onboardingIntroRouteTitle: "Rotani kesfet",
    onboardingIntroRouteText: "Populer sehirleri, vize bilgisini, yorumlari ve favorilerini tek ekranda toparla.",
    onboardingIntroRoutePointA: "Kesfet ekraninda filtrele",
    onboardingIntroRoutePointB: "Sehir detaylarini incele",
    onboardingIntroRoutePointC: "Favorilerine hizlica ekle",
    onboardingIntroBudgetTitle: "Butceni hesapla",
    onboardingIntroBudgetText: "Nereden nereye gidecegini sec; ulasim, konaklama ve gunluk harcamayi aninda gor.",
    onboardingIntroBudgetPointA: "Tarih ve sure belirle",
    onboardingIntroBudgetPointB: "Tarzina gore maliyet al",
    onboardingIntroBudgetPointC: "Planini kaydet",
    onboardingIntroCommunityTitle: "Daha emin karar ver",
    onboardingIntroCommunityText: "Topluluk yorumlari ve WAYG AI ile rota fikrini netlestir.",
    onboardingIntroCommunityPointA: "Gezgin yorumlarini oku",
    onboardingIntroCommunityPointB: "AI asistana sor",
    onboardingIntroCommunityPointC: "Profilinden planlarini yonet",
    onboardingFinalTitle: "WAYG'e hos geldin",
    onboardingFinalText: "Devam etmek icin hesabina gir veya yeni hesap olustur. Gerekli sozlesmeleri onaylamadan uygulamaya gecemezsin.",
    onboardingTermsTitle: "Gerekli onaylar",
    onboardingAgreementWarning: "Devam etmek icin gerekli sozlesmeleri kabul et.",
    onboardingTermsOfUse: "Kullanici Sozlesmesi'ni kabul ediyorum.",
    onboardingPrivacyPolicy: "KVKK Aydinlatma Metni ve Gizlilik Politikasi'ni kabul ediyorum.",
    budgetHeroEyebrow: "Akilli seyahat butcesi",
    budgetHeroTitle: "Rotani sec, maliyeti aninda gor.",
    budgetHeroText: "Plan, favori ve AI destekli rota fikirleri tek yerde.",
    calculateBudget: "Butce hesapla",
    liveRates: "Canli doviz",
    loading: "Yukleniyor",
    offline: "Cevrimdisi",
    popularRoutes: "Populer rotalar",
    filters: "Filtreler",
    sort: "Sirala",
    allRoutes: "Tum rotalar",
    domesticRoutes: "Yurt ici",
    schengenRoutes: "Schengen",
    visaEasyRoutes: "E-vize / kontrol",
    favoriteRoutes: "Favoriler",
    recommended: "Onerilen",
    bestRated: "En puanli",
    budgetLowHigh: "Butce artan",
    cityAZ: "Sehir A-Z",
    noFilteredRoutes: "Bu filtrede rota yok.",
    compare: "Karsilastir",
    compareEmptyHint: "Karsilastirmak icin sehir kartlarindan secim yap.",
    clearCompare: "Temizle",
    preferences: "Tercihler",
    travelPreferences: "Seyahat tercihleri",
    travelPreferencesMeta: "Kesfet onerilerini incelt",
    prefBudget: "Butce dostu",
    prefCulture: "Kultur",
    prefBeach: "Deniz",
    prefNature: "Doga",
    prefFood: "Yemek",
    prefVisaEasy: "Vize kolay",
    prefComfort: "Konfor",
    timeline: "Plan akisi",
    aiTempo: "Tempo",
    aiEstimatedSpend: "Tahmini harcama",
    cityCount: "{count} sehir",
    detail: "Detay",
    planIt: "Planla",
    noRating: "Puan yok",
    ratingCount: "{count} yorum",
    back: "Geri",
    transport: "Ulasim",
    currency: "Para",
    rating: "Puan",
    comments: "Yorum",
    whyGo: "Neden gitmeli?",
    practicalPlan: "Pratik plan",
    budgetTips: "Butce ipuclari",
    economyDailyTotal: "Ekonomik gunluk toplam",
    standardDailyTotal: "Standart gunluk toplam",
    premiumDailyTotal: "Premium gunluk toplam",
    localTransport: "Sehir ici",
    stay: "Konaklama",
    food: "Yeme-icme",
    extraActivity: "Ekstra aktivite",
    budgetFormula: "Gunluk hesap",
    budgetFormulaText: "Konaklama/yeme + sehir ici + ekstra",
    travelerReviews: "Gezgin yorumlari",
    reviewsLoading: "Yorumlar yukleniyor...",
    noReviews: "Bu sehir icin henuz yorum yok.",
    writeReview: "Yorum yap",
    loginRequired: "Giris gerekli",
    loginForReview: "Yorum icin giris yapmalisin",
    reviewPlaceholder: "Bu sehir hakkinda yorum yaz...",
    startPlanWithCity: "Bu sehirle plan yap",
    routeSelection: "Rota secimi",
    routeMissingText: "Nereden ve nereye alanlarini doldurduktan sonra hesaplayabilirsin.",
    enterCity: "Sehir yaz",
    daysShort: "{count} gun",
    from: "Nereden",
    to: "Nereye",
    startDate: "Baslangic tarihi",
    endDate: "Bitis tarihi",
    travelDuration: "Seyahat suresi",
    travelStyle: "Seyahat tarzi",
    calculateCost: "Maliyeti Hesapla",
    calculatingLivePrices: "Canli fiyatlar aliniyor",
    estimateNotCalculated: "Maliyet henuz hesaplanmadi",
    estimateNotCalculatedText: "Seyahat tarzi veya ulasimi degistirebilirsin; tutar sadece Maliyeti Hesapla butonundan sonra gorunur.",
    liveTotal: "Canli hesaplanan toplam",
    tryEquivalent: "Yaklasik TRY karsiligi: {value}",
    liveSourceHint: "Uygun API verileri ve WAYG tamamlayici tahminleriyle hesaplandi.",
    routeStyleTransport: "Tarz / ulasim",
    dailyAverage: "Gunluk ortalama",
    savePlan: "Plani kaydet",
    saveAfterCalculate: "Hesapladiktan sonra kaydet",
    noSavedPlans: "Kayitli plan yok",
    noSavedPlansText: "Butce ekranindan ilk rotani kaydedebilirsin.",
    profileTitle: "WAYG profil",
    login: "Giris yap",
    profileBind: "Planlarini ve AI kullanimini hesabina bagla",
    plans: "Planlar",
    favorites: "Favoriler",
    accountCurrency: "Hesap",
    savedPlanMeta: "{count} kayitli plan",
    savedRoutes: "Kaydedilen rotalar",
    exchangeRates: "Doviz kurlari",
    liveTryRates: "Canli TRY kurlari",
    currencyConverter: "Doviz hesapla",
    amount: "Tutar",
    convertedAmount: "Cevrilen tutar",
    location: "Konum",
    chooseCity: "Sehir sec",
    accountPreferences: "Hesap ve tercihler",
    editProfile: "Bilgileri duzenle",
    profileInfo: "Profil bilgileri",
    passwordSecurity: "Sifre ve guvenlik",
    changePassword: "Sifre degistir",
    settings: "Ayarlar",
    languageCurrency: "Dil, para birimi",
    adminPanel: "Admin paneli",
    adminPanelMeta: "Yonetici araclari",
    logout: "Cikis yap",
    noFavoriteRoutes: "Henuz favori rota yok",
    favoriteRouteCount: "{count} favori rota",
    favoriteHint: "Kesfet ekraninda kalbe bastigin rotalar burada listelenir.",
    openRoute: "Rotayi ac",
    adminActive: "Admin hesabi aktif",
    adminInfo: "Firestore role=admin yetkisi algilandi. Mobil admin alani hazir.",
    role: "Rol",
    destinationCount: "Destinasyon",
    reviewSummaryCount: "Puanli rota",
    theme: "Tema",
    light: "Aydinlik",
    dark: "Karanlik",
    language: "Dil",
    version: "Surum",
    economy: "Ekonomi",
    standard: "Standart",
    premium: "Premium",
    plane: "Ucak",
    train: "Tren",
    bus: "Otobus",
    communityTitle: "Seyahat Toplulugu",
    communityText: "Vize, konaklama, ulasim ve rota onerilerini diger gezginlerle paylas.",
    newTopic: "Yeni baslik",
    topicTitlePlaceholder: "Orn. Roma'da merkezi konaklama onerisi",
    topicBodyPlaceholder: "Sorunu veya deneyimini yaz...",
    publish: "Yayinla",
    publishAfterLogin: "Giris yapinca yayinla",
    topics: "Basliklar",
    loadingTopics: "Topluluk basliklari getiriliyor.",
    firstTopic: "Ilk basligi sen ac",
    noTopicInCategory: "Bu kategoride henuz paylasim yok.",
    replyCount: "{count} yanit",
    userLabel: "Kullanici",
    replies: "Yanitlar",
    noReplies: "Henuz yanit yok.",
    replyPlaceholder: "Yanitini yaz...",
    sendReply: "Yanit gonder",
    mustLogin: "Giris yapmalisin",
    assistantTyping: "Yaziyor...",
    assistantReady: "Cevap vermeye hazir",
    localDemoMode: "Yerel demo modu",
    messagePlaceholder: "Mesaj yaz...",
    email: "E-posta",
    password: "Sifre",
    signup: "Kayit",
    createAccount: "Hesap olustur",
    wait: "Bekle",
    firebaseMissing: "Firebase ayarlari eksik. .env.local dosyasini kontrol et.",
    searchFavorites: "Favorilerde ara",
    sortByRating: "Puana gore",
    sortByCity: "Sehre gore",
    removeFavorite: "Cikar",
    planRoute: "Plan yap",
    adminReviews: "Yorum moderasyonu",
    adminReviewsHint: "Son yorumlari incele, yayindan kaldir veya sil.",
    noAdminReviews: "Moderasyon icin yorum yok.",
    approveReview: "Yayinla",
    hideReview: "Gizle",
    deleteReview: "Sil",
    reviewDeleted: "Yorum silindi",
    reviewUpdated: "Yorum guncellendi",
    status: "Durum",
    refresh: "Yenile",
    aiPlannerTitle: "WAYG AI gunluk rota",
    aiPlannerText: "Secili sehir, sure ve butce tarzina gore gun gun plan olustur.",
    generateAiPlan: "AI plan olustur",
    regenerateAiPlan: "Plani yenile",
    aiPlanReady: "Gunluk rota hazir",
    aiMorning: "Sabah",
    aiDayLabel: "{count}. gun",
    aiAfternoon: "Ogle",
    aiEvening: "Aksam",
    aiBudgetNote: "Butce notu",
    aiTransportNote: "Ulasim notu",
    mapModeTitle: "Harita modu",
    mapModeText: "Rotalari bolgelerine gore gor, favorileri ve puanlari tek bakista karsilastir.",
    compareRoutes: "Rota karsilastirma",
    compareHint: "En fazla 3 sehir sec; butce, puan, vize ve ulasim kolayligini yan yana gor.",
    selectedRoutes: "{count}/3 secili",
    addCompare: "Karsilastir",
    removeCompare: "Kaldir",
    estimatedTotal: "Tahmini toplam",
    visaPassport: "Vize / Pasaport",
    visa: "Vize",
    passport: "Pasaport",
    region: "Bolge",
    domesticRoute: "Yurt ici rota",
    idEnough: "TC kimlik yeterli",
    schengenArea: "Schengen bolgesi",
    schengenVisaMayBeRequired: "Schengen vizesi gerekebilir",
    passportRequired: "Pasaport gerekli",
    eVisaOrVisaCheck: "E-vize/vize kontrol et",
    visaCheckRequired: "Vize durumunu kontrol et",
    officialCheckHint: "Vize kurallari degisebilir; satin alma oncesi resmi kaynaklardan kontrol et.",
    mapPinHint: "Pine dokunup rotayi sec, sonra detay veya plan ekranina gec.",
    sampleEmail: "ornek@mail.com",
    passwordMinPlaceholder: "En az 6 karakter",
    shortBio: "Kisa bio",
    bioPlaceholder: "Seyahat tarzini yaz...",
    saveToFirebase: "Firebase'e kaydet",
    emailRequired: "E-posta gerekli",
    resetEmailSent: "E-posta gonderildi",
    accountStatus: "Hesap durumu",
    active: "Aktif",
    guest: "Misafir",
    notLoggedIn: "Giris yapilmadi",
    newPassword: "Yeni sifre",
    changePasswordAction: "Sifreyi degistir",
    sendResetEmail: "Sifirlama e-postasi gonder",
    refreshing: "Yenileniyor",
    refreshRates: "Kurlari yenile",
    ratesUnavailable: "Veri alinamadi",
    ratesBaseHint: "Kurlar profilinde secili para birimine gore gosterilir ve cevrimdisi durumda son basarili veri kullanilir.",
    converterHint: "Tutar ve para birimini sec, sonuc aninda degissin.",
    quickAmount: "Hizli tutar",
    sourceCurrency: "Para birimi",
    resultCurrency: "Sonuc birimi",
    swapCurrencies: "Birimleri degistir",
    ratesSnapshot: "Kisa kur ozeti",
    discoverControlTitle: "Rotalari duzenle",
    discoverControlMeta: "{count} rota gosteriliyor",
    show: "Goster",
    traveler: "Gezgin",
    all: "Tum",
    accommodation: "Konaklama",
    recommendations: "Oneriler",
    saved: "Kaydedildi",
    calculateFirstTitle: "Once hesapla",
    calculateFirstText: "Plani kaydetmeden once Maliyeti Hesapla butonuna bas.",
    planSavedTitle: "Plan kaydedildi",
    planSavedText: "{route} plani kayitli planlara eklendi.",
    estimateErrorTitle: "Hesaplama yapilamadi",
    estimateErrorText: "Canli fiyat verileri alinamadi.",
    aiLoginPrompt: "WAYG AI kullanmak icin once Profil ekranindan giris yapmalisin. Giris yaptiktan sonra buradan devam edebilirsin.",
    aiFallbackPrefix: "{city} icin once gun sayisini, ulasim tercihini ve konaklama seviyesini netlestir. Ardindan toplam butceyi yuzde 10-15 payla ayir.",
    missingInfo: "Eksik bilgi",
    missingAuthFields: "E-posta ve sifre alanlarini doldur.",
    passwordShortTitle: "Sifre kisa",
    passwordShortText: "Sifre en az 6 karakter olmali.",
    loginFailed: "Giris basarisiz",
    profileSavedTitle: "Profil kaydedildi",
    profileSavedText: "Bilgilerin Firebase hesabina kaydedildi.",
    profileEditLogin: "Profilini duzenlemek icin once giris yapmalisin.",
    passwordUpdatedTitle: "Sifre guncellendi",
    passwordUpdatedText: "Yeni sifren kaydedildi.",
    resetEmailNeededText: "Sifre sifirlama icin e-posta adresini gir.",
    resetEmailSentText: "Sifre sifirlama baglantisini gelen kutunda kontrol et.",
    reviewShortTitle: "Yorum kisa",
    reviewShortText: "Yorum en az 3 karakter olmali.",
    reviewAddedTitle: "Yorum eklendi",
    reviewAddedText: "Sehir yorumun yayinlandi.",
    reviewFailedTitle: "Yorum eklenemedi",
    retry: "Tekrar dene.",
    choosePhoto: "Fotograf sec",
    permissionRequired: "Izin gerekli",
    photoPermissionText: "Profil fotografi secmek icin galeri izni vermelisin.",
    photoPrepareFailed: "Fotograf hazirlanamadi.",
    photoUploadFailed: "Fotograf yuklenemedi",
    photoUploadRetry: "Baska bir fotografla tekrar dene.",
    profileSaveFailed: "Profil kaydedilemedi",
    passwordChangeFailed: "Sifre degistirilemedi",
    recentLoginRequired: "Guvenlik icin tekrar giris yapip denemelisin.",
    reviewsLoadFailed: "Yorumlar alinamadi.",
    reviewUpdateFailed: "Yorum guncellenemedi.",
    reviewDeleteFailed: "Yorum silinemedi.",
    topicPublishFailed: "Baslik yayinlanamadi",
    replySendFailed: "Yanit gonderilemedi",
    communityLoadFailed: "Topluluk yuklenemedi",
    topicsLoadFailed: "Basliklar alinamadi.",
    topicLoginText: "Toplulukta baslik acmak icin giris yapmalisin.",
    topicShortText: "Baslik en az 4, mesaj en az 8 karakter olmali.",
    replyLoginText: "Yanit yazmak icin giris yapmalisin.",
    replyShortTitle: "Kisa yanit",
    replyShortText: "Yanit en az 3 karakter olmali."
  },
  en: {
    "tab.discover": "Discover",
    "tab.plan": "Plan",
    "tab.map": "Map",
    "tab.community": "Community",
    "tab.profile": "Profile",
    appTitle: "Where Are You Going?",
    aiHint: "Travel assistant is ready",
    onboardingTitle: "Plan travel simply with WAYG",
    onboardingText: "Route ideas, budgets, favorites and community in one place.",
    onboardingPlanTitle: "Choose your route",
    onboardingPlanText: "Compare cities and see visa or passport context.",
    onboardingBudgetTitle: "Estimate your budget",
    onboardingBudgetText: "Clarify transport, stays and daily spending.",
    onboardingCommunityTitle: "Use real experiences",
    onboardingCommunityText: "Decide with traveler reviews and AI support.",
    authWelcomeTitle: "How would you like to enter?",
    authWelcomeText: "Create an account to keep plans in the cloud, or start exploring as a guest.",
    continueAsGuest: "Continue as guest",
    next: "Next",
    startNow: "Start",
    onboardingSplashTagline: "Plan trips in a smarter, faster and simpler way.",
    onboardingSkip: "Skip",
    onboardingBack: "Back",
    onboardingProgress: "{current}/{total}",
    onboardingLanguageTitle: "Choose your language",
    onboardingLanguageText: "Pick the language you want to use in WAYG. You can change it later from profile settings.",
    onboardingLanguageContinue: "Choose and continue",
    onboardingIntroRouteTitle: "Discover your route",
    onboardingIntroRouteText: "Keep popular cities, visa context, reviews and favorites together.",
    onboardingIntroRoutePointA: "Filter in Discover",
    onboardingIntroRoutePointB: "Review city details",
    onboardingIntroRoutePointC: "Save favorites quickly",
    onboardingIntroBudgetTitle: "Estimate your budget",
    onboardingIntroBudgetText: "Choose where you travel from and to, then see transport, stay and daily costs.",
    onboardingIntroBudgetPointA: "Pick dates and duration",
    onboardingIntroBudgetPointB: "Estimate by travel style",
    onboardingIntroBudgetPointC: "Save your plan",
    onboardingIntroCommunityTitle: "Decide with confidence",
    onboardingIntroCommunityText: "Use traveler reviews and WAYG AI to clarify your route idea.",
    onboardingIntroCommunityPointA: "Read traveler reviews",
    onboardingIntroCommunityPointB: "Ask the AI assistant",
    onboardingIntroCommunityPointC: "Manage plans from profile",
    onboardingFinalTitle: "Welcome to WAYG",
    onboardingFinalText: "Log in or create an account to continue. You cannot enter the app before accepting the required agreements.",
    onboardingTermsTitle: "Required approvals",
    onboardingAgreementWarning: "Accept the required agreements to continue.",
    onboardingTermsOfUse: "I accept the Terms of Use.",
    onboardingPrivacyPolicy: "I accept the Privacy Policy and data notice.",
    budgetHeroEyebrow: "Smart travel budget",
    budgetHeroTitle: "Pick a route, see the cost instantly.",
    budgetHeroText: "Plans, favorites and AI route ideas in one place.",
    calculateBudget: "Calculate budget",
    liveRates: "Live FX",
    loading: "Loading",
    offline: "Offline",
    popularRoutes: "Popular routes",
    filters: "Filters",
    sort: "Sort",
    allRoutes: "All routes",
    domesticRoutes: "Domestic",
    schengenRoutes: "Schengen",
    visaEasyRoutes: "E-visa / check",
    favoriteRoutes: "Favorites",
    recommended: "Recommended",
    bestRated: "Best rated",
    budgetLowHigh: "Budget low-high",
    cityAZ: "City A-Z",
    noFilteredRoutes: "No route for this filter.",
    compare: "Compare",
    compareEmptyHint: "Select city cards to compare.",
    clearCompare: "Clear",
    preferences: "Preferences",
    travelPreferences: "Travel preferences",
    travelPreferencesMeta: "Tune Discover suggestions",
    prefBudget: "Budget-friendly",
    prefCulture: "Culture",
    prefBeach: "Beach",
    prefNature: "Nature",
    prefFood: "Food",
    prefVisaEasy: "Visa easy",
    prefComfort: "Comfort",
    timeline: "Timeline",
    aiTempo: "Tempo",
    aiEstimatedSpend: "Estimated spend",
    cityCount: "{count} cities",
    detail: "Details",
    planIt: "Plan",
    noRating: "No rating",
    ratingCount: "{count} reviews",
    back: "Back",
    transport: "Transport",
    currency: "Currency",
    rating: "Rating",
    comments: "Reviews",
    whyGo: "Why go?",
    practicalPlan: "Practical plan",
    budgetTips: "Budget tips",
    economyDailyTotal: "Economy daily total",
    standardDailyTotal: "Standard daily total",
    premiumDailyTotal: "Premium daily total",
    localTransport: "Local transport",
    stay: "Stay",
    food: "Food",
    extraActivity: "Extra activities",
    budgetFormula: "Daily formula",
    budgetFormulaText: "Stay/food + local transport + extras",
    travelerReviews: "Traveler reviews",
    reviewsLoading: "Loading reviews...",
    noReviews: "No reviews for this city yet.",
    writeReview: "Post review",
    loginRequired: "Login required",
    loginForReview: "Login to review",
    reviewPlaceholder: "Write about this city...",
    startPlanWithCity: "Plan with this city",
    routeSelection: "Route selection",
    routeMissingText: "Fill in from and to before calculating.",
    enterCity: "Enter city",
    daysShort: "{count} days",
    from: "From",
    to: "To",
    startDate: "Start date",
    endDate: "End date",
    travelDuration: "Trip length",
    travelStyle: "Travel style",
    calculateCost: "Calculate Cost",
    calculatingLivePrices: "Getting live prices",
    estimateNotCalculated: "Cost is not calculated yet",
    estimateNotCalculatedText: "Adjust style or transport; totals appear after Calculate Cost.",
    liveTotal: "Live calculated total",
    tryEquivalent: "Approx. TRY equivalent: {value}",
    liveSourceHint: "Calculated with available APIs and WAYG fallback estimates.",
    routeStyleTransport: "Style / transport",
    dailyAverage: "Daily average",
    savePlan: "Save plan",
    saveAfterCalculate: "Calculate before saving",
    noSavedPlans: "No saved plans",
    noSavedPlansText: "Save your first route from the budget screen.",
    profileTitle: "WAYG profile",
    login: "Log in",
    profileBind: "Link your plans and AI usage to your account",
    plans: "Plans",
    favorites: "Favorites",
    accountCurrency: "Currency",
    savedPlanMeta: "{count} saved plans",
    savedRoutes: "Saved routes",
    exchangeRates: "Exchange rates",
    liveTryRates: "Live TRY rates",
    currencyConverter: "Currency converter",
    amount: "Amount",
    convertedAmount: "Converted amount",
    location: "Location",
    chooseCity: "Choose city",
    accountPreferences: "Account and preferences",
    editProfile: "Edit profile",
    profileInfo: "Profile info",
    passwordSecurity: "Password and security",
    changePassword: "Change password",
    settings: "Settings",
    languageCurrency: "Language, currency",
    adminPanel: "Admin panel",
    adminPanelMeta: "Admin tools",
    logout: "Log out",
    noFavoriteRoutes: "No favorite routes yet",
    favoriteRouteCount: "{count} favorite routes",
    favoriteHint: "Routes liked on Discover will appear here.",
    openRoute: "Open route",
    adminActive: "Admin account active",
    adminInfo: "Firestore role=admin permission detected. Mobile admin area is ready.",
    role: "Role",
    destinationCount: "Destinations",
    reviewSummaryCount: "Rated routes",
    theme: "Theme",
    light: "Light",
    dark: "Dark",
    language: "Language",
    version: "Version",
    economy: "Economy",
    standard: "Standard",
    premium: "Premium",
    plane: "Plane",
    train: "Train",
    bus: "Bus",
    communityTitle: "Travel Community",
    communityText: "Share visa, stay, transport and route tips with other travelers.",
    newTopic: "New topic",
    topicTitlePlaceholder: "Ex. Central stay tips for Rome",
    topicBodyPlaceholder: "Write your question or experience...",
    publish: "Publish",
    publishAfterLogin: "Log in to publish",
    topics: "Topics",
    loadingTopics: "Loading community topics.",
    firstTopic: "Start the first topic",
    noTopicInCategory: "No posts in this category yet.",
    replyCount: "{count} replies",
    userLabel: "User",
    replies: "Replies",
    noReplies: "No replies yet.",
    replyPlaceholder: "Write your reply...",
    sendReply: "Send reply",
    mustLogin: "You must log in",
    assistantTyping: "Typing...",
    assistantReady: "Ready to answer",
    localDemoMode: "Local demo mode",
    messagePlaceholder: "Write a message...",
    email: "Email",
    password: "Password",
    signup: "Sign up",
    createAccount: "Create account",
    wait: "Wait",
    firebaseMissing: "Firebase settings are missing. Check .env.local.",
    searchFavorites: "Search favorites",
    sortByRating: "By rating",
    sortByCity: "By city",
    removeFavorite: "Remove",
    planRoute: "Plan route",
    adminReviews: "Review moderation",
    adminReviewsHint: "Review recent comments, hide or delete them.",
    noAdminReviews: "No reviews to moderate.",
    approveReview: "Publish",
    hideReview: "Hide",
    deleteReview: "Delete",
    reviewDeleted: "Review deleted",
    reviewUpdated: "Review updated",
    status: "Status",
    refresh: "Refresh",
    aiPlannerTitle: "WAYG AI daily route",
    aiPlannerText: "Generate a day-by-day plan from the selected city, duration and budget style.",
    generateAiPlan: "Generate AI plan",
    regenerateAiPlan: "Refresh plan",
    aiPlanReady: "Daily route ready",
    aiMorning: "Morning",
    aiDayLabel: "Day {count}",
    aiAfternoon: "Afternoon",
    aiEvening: "Evening",
    aiBudgetNote: "Budget note",
    aiTransportNote: "Transport note",
    mapModeTitle: "Map mode",
    mapModeText: "See routes by region and compare favorites and ratings at a glance.",
    compareRoutes: "Route comparison",
    compareHint: "Select up to 3 cities to compare budget, rating, visa and transport ease.",
    selectedRoutes: "{count}/3 selected",
    addCompare: "Compare",
    removeCompare: "Remove",
    estimatedTotal: "Estimated total",
    visaPassport: "Visa / Passport",
    visa: "Visa",
    passport: "Passport",
    region: "Region",
    domesticRoute: "Domestic route",
    idEnough: "National ID is enough",
    schengenArea: "Schengen area",
    schengenVisaMayBeRequired: "Schengen visa may be required",
    passportRequired: "Passport required",
    eVisaOrVisaCheck: "Check e-visa/visa",
    visaCheckRequired: "Check visa status",
    officialCheckHint: "Visa rules can change; check official sources before booking.",
    mapPinHint: "Tap a pin to select a route, then open details or plan.",
    sampleEmail: "example@mail.com",
    passwordMinPlaceholder: "At least 6 characters",
    shortBio: "Short bio",
    bioPlaceholder: "Write your travel style...",
    saveToFirebase: "Save to Firebase",
    emailRequired: "Email required",
    resetEmailSent: "Email sent",
    accountStatus: "Account status",
    active: "Active",
    guest: "Guest",
    notLoggedIn: "Not logged in",
    newPassword: "New password",
    changePasswordAction: "Change password",
    sendResetEmail: "Send reset email",
    refreshing: "Refreshing",
    refreshRates: "Refresh rates",
    ratesUnavailable: "Data unavailable",
    ratesBaseHint: "Rates are shown in the currency selected in your profile and use the latest successful data when offline.",
    converterHint: "Pick an amount and currency; the result updates instantly.",
    quickAmount: "Quick amount",
    sourceCurrency: "Currency",
    resultCurrency: "Result currency",
    swapCurrencies: "Swap currencies",
    ratesSnapshot: "Rate snapshot",
    discoverControlTitle: "Tune routes",
    discoverControlMeta: "{count} routes shown",
    show: "Show",
    traveler: "Traveler",
    all: "All",
    accommodation: "Stay",
    recommendations: "Tips",
    saved: "Saved",
    calculateFirstTitle: "Calculate first",
    calculateFirstText: "Tap Calculate Cost before saving the plan.",
    planSavedTitle: "Plan saved",
    planSavedText: "{route} was added to saved plans.",
    estimateErrorTitle: "Could not calculate",
    estimateErrorText: "Live price data could not be loaded.",
    aiLoginPrompt: "Log in from the Profile screen to use WAYG AI. After logging in, you can continue here.",
    aiFallbackPrefix: "For {city}, first clarify trip length, transport and stay level. Then set the total budget with a 10-15 percent buffer.",
    missingInfo: "Missing info",
    missingAuthFields: "Fill in email and password.",
    passwordShortTitle: "Password too short",
    passwordShortText: "Password must be at least 6 characters.",
    loginFailed: "Login failed",
    profileSavedTitle: "Profile saved",
    profileSavedText: "Your information was saved to your Firebase account.",
    profileEditLogin: "Log in before editing your profile.",
    passwordUpdatedTitle: "Password updated",
    passwordUpdatedText: "Your new password was saved.",
    resetEmailNeededText: "Enter your email address for password reset.",
    resetEmailSentText: "Check your inbox for the password reset link.",
    reviewShortTitle: "Review too short",
    reviewShortText: "Review must be at least 3 characters.",
    reviewAddedTitle: "Review added",
    reviewAddedText: "Your city review was published.",
    reviewFailedTitle: "Could not add review",
    retry: "Try again.",
    choosePhoto: "Choose photo",
    permissionRequired: "Permission required",
    photoPermissionText: "Allow gallery access to choose a profile photo.",
    photoPrepareFailed: "Photo could not be prepared.",
    photoUploadFailed: "Photo upload failed",
    photoUploadRetry: "Try again with another photo.",
    profileSaveFailed: "Could not save profile",
    passwordChangeFailed: "Could not change password",
    recentLoginRequired: "For security, log in again and retry.",
    reviewsLoadFailed: "Reviews could not be loaded.",
    reviewUpdateFailed: "Review could not be updated.",
    reviewDeleteFailed: "Review could not be deleted.",
    topicPublishFailed: "Topic could not be published",
    replySendFailed: "Reply could not be sent",
    communityLoadFailed: "Community could not be loaded",
    topicsLoadFailed: "Topics could not be loaded.",
    topicLoginText: "Log in to start a community topic.",
    topicShortText: "Title must be at least 4 characters and message at least 8.",
    replyLoginText: "Log in to write a reply.",
    replyShortTitle: "Reply too short",
    replyShortText: "Reply must be at least 3 characters."
  },
  de: {
    "tab.discover": "Entdecken",
    "tab.plan": "Plan",
    "tab.map": "Karte",
    "tab.community": "Community",
    "tab.profile": "Profil",
    appTitle: "Where Are You Going?",
    aiHint: "Reiseassistent ist bereit",
    onboardingTitle: "Reisen einfach mit WAYG planen",
    onboardingText: "Routenideen, Budget, Favoriten und Community an einem Ort.",
    onboardingPlanTitle: "Route waehlen",
    onboardingPlanText: "Staedte vergleichen und Visa- oder Passhinweise sehen.",
    onboardingBudgetTitle: "Budget schaetzen",
    onboardingBudgetText: "Transport, Unterkunft und taegliche Kosten klaeren.",
    onboardingCommunityTitle: "Erfahrungen nutzen",
    onboardingCommunityText: "Mit Bewertungen und KI-Unterstuetzung entscheiden.",
    authWelcomeTitle: "Wie moechtest du starten?",
    authWelcomeText: "Mit Konto bleiben Plaene in der Cloud, als Gast kannst du direkt loslegen.",
    continueAsGuest: "Als Gast weiter",
    next: "Weiter",
    startNow: "Starten",
    onboardingSplashTagline: "Plane Reisen smarter, schneller und einfacher.",
    onboardingSkip: "Ueberspringen",
    onboardingBack: "Zurueck",
    onboardingProgress: "{current}/{total}",
    onboardingLanguageTitle: "Sprache waehlen",
    onboardingLanguageText: "Waehle die Sprache, in der du WAYG nutzen moechtest. Du kannst sie spaeter im Profil aendern.",
    onboardingLanguageContinue: "Waehlen und weiter",
    onboardingIntroRouteTitle: "Route entdecken",
    onboardingIntroRouteText: "Beliebte Staedte, Visa-Hinweise, Bewertungen und Favoriten an einem Ort.",
    onboardingIntroRoutePointA: "In Entdecken filtern",
    onboardingIntroRoutePointB: "Stadtdetails pruefen",
    onboardingIntroRoutePointC: "Favoriten schnell speichern",
    onboardingIntroBudgetTitle: "Budget schaetzen",
    onboardingIntroBudgetText: "Start und Ziel waehlen, dann Transport, Unterkunft und Tageskosten sehen.",
    onboardingIntroBudgetPointA: "Datum und Dauer waehlen",
    onboardingIntroBudgetPointB: "Kosten nach Reisestil sehen",
    onboardingIntroBudgetPointC: "Plan speichern",
    onboardingIntroCommunityTitle: "Sicherer entscheiden",
    onboardingIntroCommunityText: "Nutze Reisebewertungen und WAYG AI, um deine Route zu klaeren.",
    onboardingIntroCommunityPointA: "Bewertungen lesen",
    onboardingIntroCommunityPointB: "AI-Assistent fragen",
    onboardingIntroCommunityPointC: "Plaene im Profil verwalten",
    onboardingFinalTitle: "Willkommen bei WAYG",
    onboardingFinalText: "Melde dich an oder erstelle ein Konto. Ohne Zustimmung zu den erforderlichen Vereinbarungen kannst du nicht fortfahren.",
    onboardingTermsTitle: "Erforderliche Zustimmungen",
    onboardingAgreementWarning: "Akzeptiere die erforderlichen Vereinbarungen, um fortzufahren.",
    onboardingTermsOfUse: "Ich akzeptiere die Nutzungsbedingungen.",
    onboardingPrivacyPolicy: "Ich akzeptiere die Datenschutzerklaerung und Datenschutzinformationen.",
    budgetHeroEyebrow: "Smartes Reisebudget",
    budgetHeroTitle: "Route waehlen, Kosten sofort sehen.",
    budgetHeroText: "Plaene, Favoriten und KI-Ideen an einem Ort.",
    calculateBudget: "Budget berechnen",
    liveRates: "Live-Kurse",
    loading: "Laedt",
    offline: "Offline",
    popularRoutes: "Beliebte Routen",
    filters: "Filter",
    sort: "Sortieren",
    allRoutes: "Alle Routen",
    domesticRoutes: "Inland",
    schengenRoutes: "Schengen",
    visaEasyRoutes: "E-Visum / pruefen",
    favoriteRoutes: "Favoriten",
    recommended: "Empfohlen",
    bestRated: "Bestbewertet",
    budgetLowHigh: "Budget aufsteigend",
    cityAZ: "Stadt A-Z",
    noFilteredRoutes: "Keine Route fuer diesen Filter.",
    compare: "Vergleichen",
    compareEmptyHint: "Waehle Stadtkarten zum Vergleichen.",
    clearCompare: "Leeren",
    preferences: "Praeferenzen",
    travelPreferences: "Reisepraeferenzen",
    travelPreferencesMeta: "Entdecken-Empfehlungen verfeinern",
    prefBudget: "Budgetfreundlich",
    prefCulture: "Kultur",
    prefBeach: "Strand",
    prefNature: "Natur",
    prefFood: "Essen",
    prefVisaEasy: "Visa einfach",
    prefComfort: "Komfort",
    timeline: "Ablauf",
    aiTempo: "Tempo",
    aiEstimatedSpend: "Geschaetzte Ausgabe",
    cityCount: "{count} Staedte",
    detail: "Details",
    planIt: "Planen",
    noRating: "Keine Bewertung",
    ratingCount: "{count} Bewertungen",
    back: "Zurueck",
    transport: "Transport",
    currency: "Waehrung",
    rating: "Bewertung",
    comments: "Bewertungen",
    whyGo: "Warum hin?",
    practicalPlan: "Praktischer Plan",
    budgetTips: "Budgettipps",
    economyDailyTotal: "Economy Tagesgesamt",
    standardDailyTotal: "Standard Tagesgesamt",
    premiumDailyTotal: "Premium Tagesgesamt",
    localTransport: "Nahverkehr",
    stay: "Unterkunft",
    food: "Essen",
    extraActivity: "Extras",
    budgetFormula: "Tagesformel",
    budgetFormulaText: "Unterkunft/Essen + Nahverkehr + Extras",
    travelerReviews: "Reisebewertungen",
    reviewsLoading: "Bewertungen werden geladen...",
    noReviews: "Noch keine Bewertungen fuer diese Stadt.",
    writeReview: "Bewerten",
    loginRequired: "Login erforderlich",
    loginForReview: "Zum Bewerten einloggen",
    reviewPlaceholder: "Schreibe ueber diese Stadt...",
    startPlanWithCity: "Mit dieser Stadt planen",
    routeSelection: "Routenauswahl",
    routeMissingText: "Fuellen Sie Von und Nach aus, bevor Sie berechnen.",
    enterCity: "Stadt eingeben",
    daysShort: "{count} Tage",
    from: "Von",
    to: "Nach",
    startDate: "Startdatum",
    endDate: "Enddatum",
    travelDuration: "Reisedauer",
    travelStyle: "Reisestil",
    calculateCost: "Kosten berechnen",
    calculatingLivePrices: "Live-Preise werden geholt",
    estimateNotCalculated: "Kosten noch nicht berechnet",
    estimateNotCalculatedText: "Stil oder Transport anpassen; Summen erscheinen nach der Berechnung.",
    liveTotal: "Live berechnete Summe",
    tryEquivalent: "Ca. TRY Gegenwert: {value}",
    liveSourceHint: "Mit verfuegbaren APIs und WAYG Schaetzungen berechnet.",
    routeStyleTransport: "Stil / Transport",
    dailyAverage: "Tagesdurchschnitt",
    savePlan: "Plan speichern",
    saveAfterCalculate: "Erst berechnen",
    noSavedPlans: "Keine gespeicherten Plaene",
    noSavedPlansText: "Speichere deine erste Route im Budgetbereich.",
    profileTitle: "WAYG Profil",
    login: "Einloggen",
    profileBind: "Plaene und KI-Nutzung mit deinem Konto verbinden",
    plans: "Plaene",
    favorites: "Favoriten",
    accountCurrency: "Waehrung",
    savedPlanMeta: "{count} gespeicherte Plaene",
    savedRoutes: "Gespeicherte Routen",
    exchangeRates: "Wechselkurse",
    liveTryRates: "Live TRY-Kurse",
    currencyConverter: "Waehrung umrechnen",
    amount: "Betrag",
    convertedAmount: "Umgerechneter Betrag",
    location: "Standort",
    chooseCity: "Stadt waehlen",
    accountPreferences: "Konto und Einstellungen",
    editProfile: "Profil bearbeiten",
    profileInfo: "Profilinfos",
    passwordSecurity: "Passwort und Sicherheit",
    changePassword: "Passwort aendern",
    settings: "Einstellungen",
    languageCurrency: "Sprache, Waehrung",
    adminPanel: "Adminbereich",
    adminPanelMeta: "Admin-Tools",
    logout: "Ausloggen",
    noFavoriteRoutes: "Noch keine Favoriten",
    favoriteRouteCount: "{count} Lieblingsrouten",
    favoriteHint: "Routen, die du in Entdecken markierst, erscheinen hier.",
    openRoute: "Route oeffnen",
    adminActive: "Admin-Konto aktiv",
    adminInfo: "Firestore role=admin erkannt. Mobiler Adminbereich ist bereit.",
    role: "Rolle",
    destinationCount: "Destinationen",
    reviewSummaryCount: "Bewertete Routen",
    theme: "Theme",
    light: "Hell",
    dark: "Dunkel",
    language: "Sprache",
    version: "Version",
    economy: "Economy",
    standard: "Standard",
    premium: "Premium",
    plane: "Flug",
    train: "Zug",
    bus: "Bus",
    communityTitle: "Reisecommunity",
    communityText: "Teile Visa-, Unterkunfts-, Transport- und Routentipps mit anderen Reisenden.",
    newTopic: "Neues Thema",
    topicTitlePlaceholder: "Z.B. zentrale Unterkunft in Rom",
    topicBodyPlaceholder: "Schreibe deine Frage oder Erfahrung...",
    publish: "Veroeffentlichen",
    publishAfterLogin: "Zum Veroeffentlichen einloggen",
    topics: "Themen",
    loadingTopics: "Community-Themen werden geladen.",
    firstTopic: "Starte das erste Thema",
    noTopicInCategory: "Noch keine Beitraege in dieser Kategorie.",
    replyCount: "{count} Antworten",
    userLabel: "Nutzer",
    replies: "Antworten",
    noReplies: "Noch keine Antworten.",
    replyPlaceholder: "Schreibe deine Antwort...",
    sendReply: "Antwort senden",
    mustLogin: "Du musst eingeloggt sein",
    assistantTyping: "Schreibt...",
    assistantReady: "Bereit zu antworten",
    localDemoMode: "Lokaler Demo-Modus",
    messagePlaceholder: "Nachricht schreiben...",
    email: "E-Mail",
    password: "Passwort",
    signup: "Registrieren",
    createAccount: "Konto erstellen",
    wait: "Warten",
    firebaseMissing: "Firebase-Einstellungen fehlen. Pruefe .env.local.",
    searchFavorites: "Favoriten suchen",
    sortByRating: "Nach Bewertung",
    sortByCity: "Nach Stadt",
    removeFavorite: "Entfernen",
    planRoute: "Route planen",
    adminReviews: "Bewertungen moderieren",
    adminReviewsHint: "Neue Kommentare pruefen, ausblenden oder loeschen.",
    noAdminReviews: "Keine Bewertungen zur Moderation.",
    approveReview: "Veroeffentlichen",
    hideReview: "Ausblenden",
    deleteReview: "Loeschen",
    reviewDeleted: "Bewertung geloescht",
    reviewUpdated: "Bewertung aktualisiert",
    status: "Status",
    refresh: "Aktualisieren",
    aiPlannerTitle: "WAYG AI Tagesroute",
    aiPlannerText: "Erstelle einen Tagesplan aus Stadt, Dauer und Budgetstil.",
    generateAiPlan: "AI-Plan erstellen",
    regenerateAiPlan: "Plan aktualisieren",
    aiPlanReady: "Tagesroute bereit",
    aiMorning: "Morgen",
    aiDayLabel: "Tag {count}",
    aiAfternoon: "Mittag",
    aiEvening: "Abend",
    aiBudgetNote: "Budgetnotiz",
    aiTransportNote: "Transportnotiz",
    mapModeTitle: "Kartenmodus",
    mapModeText: "Routen nach Region sehen und Favoriten sowie Bewertungen schnell vergleichen.",
    compareRoutes: "Routenvergleich",
    compareHint: "Waehle bis zu 3 Staedte und vergleiche Budget, Bewertung, Visa und Transport.",
    selectedRoutes: "{count}/3 ausgewaehlt",
    addCompare: "Vergleichen",
    removeCompare: "Entfernen",
    estimatedTotal: "Geschaetzte Summe",
    visaPassport: "Visa / Pass",
    visa: "Visa",
    passport: "Pass",
    region: "Region",
    domesticRoute: "Inlandsroute",
    idEnough: "Ausweis reicht",
    schengenArea: "Schengenraum",
    schengenVisaMayBeRequired: "Schengen-Visum evtl. erforderlich",
    passportRequired: "Pass erforderlich",
    eVisaOrVisaCheck: "E-Visum/Visa pruefen",
    visaCheckRequired: "Visastatus pruefen",
    officialCheckHint: "Visaregeln koennen sich aendern; vor Buchung offizielle Quellen pruefen.",
    mapPinHint: "Tippe auf einen Pin, um eine Route zu waehlen, dann Details oder Plan oeffnen.",
    sampleEmail: "beispiel@mail.com",
    passwordMinPlaceholder: "Mindestens 6 Zeichen",
    shortBio: "Kurzbio",
    bioPlaceholder: "Beschreibe deinen Reisestil...",
    saveToFirebase: "In Firebase speichern",
    emailRequired: "E-Mail erforderlich",
    resetEmailSent: "E-Mail gesendet",
    accountStatus: "Kontostatus",
    active: "Aktiv",
    guest: "Gast",
    notLoggedIn: "Nicht eingeloggt",
    newPassword: "Neues Passwort",
    changePasswordAction: "Passwort aendern",
    sendResetEmail: "Reset-E-Mail senden",
    refreshing: "Aktualisiert",
    refreshRates: "Kurse aktualisieren",
    ratesUnavailable: "Keine Daten",
    ratesBaseHint: "Kurse werden in der im Profil gewaehlten Waehrung angezeigt und offline mit den letzten erfolgreichen Daten genutzt.",
    converterHint: "Betrag und Waehrung waehlen; das Ergebnis aktualisiert sich sofort.",
    quickAmount: "Schnellbetrag",
    sourceCurrency: "Waehrung",
    resultCurrency: "Ergebniswaehrung",
    swapCurrencies: "Waehrungen tauschen",
    ratesSnapshot: "Kursuebersicht",
    discoverControlTitle: "Routen anpassen",
    discoverControlMeta: "{count} Routen sichtbar",
    show: "Anzeigen",
    traveler: "Reisende Person",
    all: "Alle",
    accommodation: "Unterkunft",
    recommendations: "Tipps",
    saved: "Gespeichert",
    calculateFirstTitle: "Erst berechnen",
    calculateFirstText: "Tippe vor dem Speichern auf Kosten berechnen.",
    planSavedTitle: "Plan gespeichert",
    planSavedText: "{route} wurde zu gespeicherten Plaenen hinzugefuegt.",
    estimateErrorTitle: "Berechnung fehlgeschlagen",
    estimateErrorText: "Live-Preisdaten konnten nicht geladen werden.",
    aiLoginPrompt: "Melde dich im Profil an, um WAYG AI zu nutzen. Danach kannst du hier fortfahren.",
    aiFallbackPrefix: "Klaere fuer {city} zuerst Reisedauer, Transport und Unterkunftsniveau. Plane dann das Gesamtbudget mit 10-15 Prozent Puffer.",
    missingInfo: "Fehlende Angaben",
    missingAuthFields: "E-Mail und Passwort ausfuellen.",
    passwordShortTitle: "Passwort zu kurz",
    passwordShortText: "Das Passwort muss mindestens 6 Zeichen haben.",
    loginFailed: "Login fehlgeschlagen",
    profileSavedTitle: "Profil gespeichert",
    profileSavedText: "Deine Angaben wurden im Firebase-Konto gespeichert.",
    profileEditLogin: "Melde dich an, bevor du dein Profil bearbeitest.",
    passwordUpdatedTitle: "Passwort aktualisiert",
    passwordUpdatedText: "Dein neues Passwort wurde gespeichert.",
    resetEmailNeededText: "Gib deine E-Mail-Adresse fuer das Zuruecksetzen ein.",
    resetEmailSentText: "Pruefe dein Postfach fuer den Reset-Link.",
    reviewShortTitle: "Bewertung zu kurz",
    reviewShortText: "Die Bewertung muss mindestens 3 Zeichen haben.",
    reviewAddedTitle: "Bewertung hinzugefuegt",
    reviewAddedText: "Deine Stadtbewertung wurde veroeffentlicht.",
    reviewFailedTitle: "Bewertung konnte nicht hinzugefuegt werden",
    retry: "Erneut versuchen.",
    choosePhoto: "Foto waehlen",
    permissionRequired: "Berechtigung erforderlich",
    photoPermissionText: "Erlaube Galeriezugriff, um ein Profilfoto zu waehlen.",
    photoPrepareFailed: "Foto konnte nicht vorbereitet werden.",
    photoUploadFailed: "Foto-Upload fehlgeschlagen",
    photoUploadRetry: "Versuche es mit einem anderen Foto erneut.",
    profileSaveFailed: "Profil konnte nicht gespeichert werden",
    passwordChangeFailed: "Passwort konnte nicht geaendert werden",
    recentLoginRequired: "Melde dich aus Sicherheitsgruenden erneut an und versuche es noch einmal.",
    reviewsLoadFailed: "Bewertungen konnten nicht geladen werden.",
    reviewUpdateFailed: "Bewertung konnte nicht aktualisiert werden.",
    reviewDeleteFailed: "Bewertung konnte nicht geloescht werden.",
    topicPublishFailed: "Thema konnte nicht veroeffentlicht werden",
    replySendFailed: "Antwort konnte nicht gesendet werden",
    communityLoadFailed: "Community konnte nicht geladen werden",
    topicsLoadFailed: "Themen konnten nicht geladen werden.",
    topicLoginText: "Melde dich an, um ein Community-Thema zu starten.",
    topicShortText: "Titel muss mindestens 4 Zeichen und Nachricht mindestens 8 Zeichen haben.",
    replyLoginText: "Melde dich an, um zu antworten.",
    replyShortTitle: "Antwort zu kurz",
    replyShortText: "Antwort muss mindestens 3 Zeichen haben."
  }
};

function createTranslator(language) {
  const dictionary = copy[language] || copy.tr;
  const translator = (key, values = {}) => {
    const template = dictionary[key] || copy.tr[key] || key;
    return Object.entries(values).reduce(
      (text, [name, value]) => text.replaceAll(`{${name}}`, String(value)),
      template
    );
  };
  translator.language = copy[language] ? language : "tr";
  return translator;
}

const localeByLanguage = {
  tr: "tr-TR",
  en: "en-US",
  de: "de-DE"
};

const countryTranslations = {
  tr: {
    ABD: "Amerika Birlesik Devletleri",
    Almanya: "Almanya",
    Avusturya: "Avusturya",
    BAE: "Birlesik Arap Emirlikleri",
    Cekya: "Cekya",
    Endonezya: "Endonezya",
    Fas: "Fas",
    Fransa: "Fransa",
    "Guney Kore": "Guney Kore",
    Hollanda: "Hollanda",
    Ingiltere: "Birlesik Krallik",
    Ispanya: "Ispanya",
    Isvec: "Isvec",
    Italya: "Italya",
    Japonya: "Japonya",
    Portekiz: "Portekiz",
    Tayland: "Tayland",
    Turkiye: "Turkiye",
    Yunanistan: "Yunanistan"
  },
  en: {
    ABD: "USA",
    Almanya: "Germany",
    Avusturya: "Austria",
    BAE: "UAE",
    Cekya: "Czechia",
    Endonezya: "Indonesia",
    Fas: "Morocco",
    Fransa: "France",
    Guney: "South",
    "Guney Kore": "South Korea",
    Hollanda: "Netherlands",
    Ingiltere: "United Kingdom",
    Ispanya: "Spain",
    Isvec: "Sweden",
    Italya: "Italy",
    Japonya: "Japan",
    Portekiz: "Portugal",
    Tayland: "Thailand",
    Turkiye: "Turkey",
    Yunanistan: "Greece"
  },
  de: {
    ABD: "USA",
    Almanya: "Deutschland",
    Avusturya: "Oesterreich",
    BAE: "VAE",
    Cekya: "Tschechien",
    Endonezya: "Indonesien",
    Fas: "Marokko",
    Fransa: "Frankreich",
    "Guney Kore": "Suedkorea",
    Hollanda: "Niederlande",
    Ingiltere: "Vereinigtes Koenigreich",
    Ispanya: "Spanien",
    Isvec: "Schweden",
    Italya: "Italien",
    Japonya: "Japan",
    Portekiz: "Portugal",
    Tayland: "Thailand",
    Turkiye: "Tuerkei",
    Yunanistan: "Griechenland"
  }
};

const cityTranslations = {
  tr: {
    Bali: "Denpasar (Bali)",
    Kapadokya: "Nevsehir (Kapadokya)",
    Marakes: "Marrakesh",
    Seul: "Seoul"
  },
  en: {
    Atina: "Athens",
    Barselona: "Barcelona",
    Kapadokya: "Cappadocia (Nevsehir)",
    Lizbon: "Lisbon",
    Londra: "London",
    Marakes: "Marrakesh",
    Prag: "Prague",
    Roma: "Rome",
    Seul: "Seoul",
    Viyana: "Vienna"
  },
  de: {
    Atina: "Athen",
    Barselona: "Barcelona",
    Kapadokya: "Kappadokien (Nevsehir)",
    Lizbon: "Lissabon",
    Londra: "London",
    Marakes: "Marrakesch",
    Prag: "Prag",
    Roma: "Rom",
    Seul: "Seoul",
    Viyana: "Wien"
  }
};

const tagTranslations = {
  en: {
    Ada: "Island",
    Akdeniz: "Mediterranean",
    Alisveris: "Shopping",
    Alternatif: "Alternative",
    Antik: "Ancient",
    Balon: "Balloon",
    Bisiklet: "Bike",
    Broadway: "Broadway",
    Deniz: "Sea",
    Doga: "Nature",
    Fotograf: "Photo",
    Gastronomi: "Gastronomy",
    Gece: "Nightlife",
    Gunes: "Sun",
    Kale: "Castle",
    Kanal: "Canal",
    Kafe: "Cafe",
    Kultur: "Culture",
    "K-pop": "K-pop",
    Metro: "Metro",
    Mimari: "Architecture",
    Modern: "Modern",
    Makarna: "Pasta",
    Muze: "Museum",
    Muzik: "Music",
    Okyanus: "Ocean",
    Pazar: "Market",
    Plaj: "Beach",
    Riad: "Riad",
    Sahil: "Coast",
    Saray: "Palace",
    Skyline: "Skyline",
    Tapas: "Tapas",
    Tapinak: "Temple",
    Tasarim: "Design",
    Tarih: "History",
    Teknoloji: "Technology",
    Tramvay: "Tram",
    Uygun: "Affordable",
    Uzak: "Long-haul",
    Yayla: "Highland",
    Yaz: "Summer",
    Yemek: "Food",
    Yoga: "Yoga",
    Yuruyus: "Walk"
  },
  de: {
    Ada: "Insel",
    Akdeniz: "Mittelmeer",
    Alisveris: "Shopping",
    Alternatif: "Alternativ",
    Antik: "Antike",
    Balon: "Ballon",
    Bisiklet: "Fahrrad",
    Broadway: "Broadway",
    Deniz: "Meer",
    Doga: "Natur",
    Fotograf: "Foto",
    Gastronomi: "Gastronomie",
    Gece: "Nachtleben",
    Gunes: "Sonne",
    Kale: "Burg",
    Kanal: "Kanal",
    Kafe: "Cafe",
    Kultur: "Kultur",
    "K-pop": "K-pop",
    Metro: "Metro",
    Mimari: "Architektur",
    Modern: "Modern",
    Makarna: "Pasta",
    Muze: "Museum",
    Muzik: "Musik",
    Okyanus: "Ozean",
    Pazar: "Markt",
    Plaj: "Strand",
    Riad: "Riad",
    Sahil: "Kueste",
    Saray: "Palast",
    Skyline: "Skyline",
    Tapas: "Tapas",
    Tapinak: "Tempel",
    Tasarim: "Design",
    Tarih: "Geschichte",
    Teknoloji: "Technologie",
    Tramvay: "Tram",
    Uygun: "Guendig",
    Uzak: "Fernreise",
    Yayla: "Hochebene",
    Yaz: "Sommer",
    Yemek: "Essen",
    Yoga: "Yoga",
    Yuruyus: "Spaziergang"
  }
};

const bestForTranslations = {
  en: {
    "Akilli butce": "Smart budget",
    "Butce dostu Avrupa": "Budget-friendly Europe",
    "Buyuk rota": "Big route",
    "Buyuk sehir": "Big city",
    "Canli tatil": "Lively holiday",
    "Enerjik tatil": "Energetic holiday",
    "Farkli deneyim": "Different experience",
    "Ilk Avrupa tatili": "First Europe trip",
    "Iskandinav deneyimi": "Nordic experience",
    "Kisa kacamak": "Short escape",
    "Konforlu hafta sonu": "Comfortable weekend",
    "Kultur karmasi": "Culture mix",
    "Modern Asya": "Modern Asia",
    "Rahat Avrupa": "Easy Europe",
    "Rahat kesif": "Easy discovery",
    "Sakin kesif": "Calm discovery",
    "Sehir klasigi": "City classic",
    "Uzak rota": "Long-haul route",
    "Uzak ve ekonomik": "Long-haul and affordable",
    "Uzun tatil": "Long holiday",
    "Yakin yurtdisi": "Nearby abroad",
    "Yaz tatili": "Summer holiday",
    "Yerli deneyim": "Local experience",
    "Yerli kultur": "Local culture",
    "Doga molasi": "Nature break"
  },
  de: {
    "Akilli butce": "Smartes Budget",
    "Butce dostu Avrupa": "Budgetfreundliches Europa",
    "Buyuk rota": "Grosse Route",
    "Buyuk sehir": "Grossstadt",
    "Canli tatil": "Lebendiger Urlaub",
    "Enerjik tatil": "Energiegeladener Urlaub",
    "Farkli deneyim": "Andere Erfahrung",
    "Ilk Avrupa tatili": "Erste Europareise",
    "Iskandinav deneyimi": "Nordische Erfahrung",
    "Kisa kacamak": "Kurztrip",
    "Konforlu hafta sonu": "Komfortables Wochenende",
    "Kultur karmasi": "Kulturmix",
    "Modern Asya": "Modernes Asien",
    "Rahat Avrupa": "Entspanntes Europa",
    "Rahat kesif": "Entspannte Entdeckung",
    "Sakin kesif": "Ruhige Entdeckung",
    "Sehir klasigi": "Stadtklassiker",
    "Uzak rota": "Fernroute",
    "Uzak ve ekonomik": "Fern und guenstig",
    "Uzun tatil": "Langer Urlaub",
    "Yakin yurtdisi": "Nahes Ausland",
    "Yaz tatili": "Sommerurlaub",
    "Yerli deneyim": "Lokale Erfahrung",
    "Yerli kultur": "Lokale Kultur",
    "Doga molasi": "Naturpause"
  }
};

function getLanguage(t) {
  return t.language || "tr";
}

function getLocale(t) {
  return localeByLanguage[getLanguage(t)] || "tr-TR";
}

function translateCountry(country, t) {
  return countryTranslations[getLanguage(t)]?.[country] || country;
}

function translateCity(city, t) {
  return cityTranslations[getLanguage(t)]?.[city] || city;
}

function translateTag(tag, t) {
  return tagTranslations[getLanguage(t)]?.[tag] || tag;
}

function translateBestFor(bestFor, t) {
  return bestForTranslations[getLanguage(t)]?.[bestFor] || bestFor;
}

function getDestinationLabel(destination, t) {
  return `${translateCity(destination.city, t)}, ${translateCountry(destination.country, t)}`;
}

function getDestinationTags(destination, t) {
  return destination.tags.map((tag) => translateTag(tag, t));
}

function getDestinationSummary(destination, t) {
  const language = getLanguage(t);
  if (language === "tr") return destination.summary;
  const tags = getDestinationTags(destination, t).join(", ");
  const bestFor = translateBestFor(destination.bestFor, t).toLowerCase();
  const city = translateCity(destination.city, t);
  if (language === "de") {
    return `${city} ist eine ${bestFor}-Route mit Fokus auf ${tags}.`;
  }
  return `${city} is a ${bestFor} route focused on ${tags}.`;
}

function getDestinationImageSource(destination, imageFailed = false) {
  if (imageFailed || !destination?.image) return destinationImageFallback;
  return { uri: destination.image };
}

function convertCurrencyAmount(amount, fromCurrency, toCurrency, exchangeRates) {
  const numeric = Number(amount) || 0;
  if (fromCurrency === toCurrency) return numeric;
  if (fromCurrency === "TRY") {
    const toRate = Number(exchangeRates?.rates?.[toCurrency]);
    return toCurrency === "TRY" || !toRate ? numeric : numeric / toRate;
  }
  const fromRate = Number(exchangeRates?.rates?.[fromCurrency]);
  if (!fromRate) return numeric;
  if (toCurrency === "TRY") return numeric * fromRate;
  const toRate = Number(exchangeRates?.rates?.[toCurrency]);
  return toRate ? (numeric * fromRate) / toRate : numeric;
}

function formatCurrencyAmount(value, currency = "TRY", t, options = {}) {
  const amount = Number(value) || 0;
  if (currency === "TRY" && options.roundTry !== false) return formatTry(amount);
  return `${amount.toLocaleString(getLocale(t), {
    maximumFractionDigits: options.maximumFractionDigits ?? 2,
    minimumFractionDigits: options.minimumFractionDigits ?? 2
  })} ${currency}`;
}

function formatRateForCurrency(value, fromCurrency, selectedCurrency, exchangeRates, t) {
  const converted = convertCurrencyAmount(value, fromCurrency, selectedCurrency, exchangeRates);
  return formatCurrencyAmount(converted, selectedCurrency, t, {
    maximumFractionDigits: 4,
    minimumFractionDigits: 2,
    roundTry: false
  });
}

function formatConvertedCurrency(value, currency, t) {
  return formatCurrencyAmount(value, currency, t, {
    maximumFractionDigits: 4,
    minimumFractionDigits: 2,
    roundTry: false
  });
}

function formatMoneyByCurrency(value, currency = "TRY", exchangeRates, t = createTranslator("tr")) {
  const amount = Number(value) || 0;
  if (currency === "TRY") return formatTry(amount);
  const rate = Number(exchangeRates?.rates?.[currency]);
  if (!rate) return formatTry(amount);
  const converted = amount / rate;
  return formatCurrencyAmount(converted, currency, t);
}

function formatLocalizedIsoDate(value, t) {
  const date = parseIsoDateValue(value);
  return date.toLocaleDateString(getLocale(t), {
    day: "numeric",
    month: "short",
    year: "numeric"
  });
}

function formatLocalizedDateRange(startDate, endDate, t) {
  const start = parseIsoDateValue(startDate);
  const end = parseIsoDateValue(endDate || startDate);
  const startIso = toIsoDateValue(start);
  const endIso = toIsoDateValue(end);
  if (startIso === endIso) return formatLocalizedIsoDate(startIso, t);
  return `${formatLocalizedIsoDate(startIso, t)} - ${formatLocalizedIsoDate(endIso, t)}`;
}

function mergeUniqueIds(ids) {
  return [...new Set(ids.filter(Boolean))];
}

async function loadLocalFavoriteDestinations() {
  try {
    const raw = await AsyncStorage.getItem(FAVORITES_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? mergeUniqueIds(parsed) : [];
  } catch (error) {
    return [];
  }
}

async function saveLocalFavoriteDestinations(destinationIds) {
  try {
    await AsyncStorage.setItem(FAVORITES_KEY, JSON.stringify(mergeUniqueIds(destinationIds)));
  } catch (error) {}
}

function getRatingText(summary, t) {
  if (!summary?.count) return t("noRating");
  return `${Number(summary.average || 0).toFixed(1)}/5`;
}

function getTravelStyleLabel(value, t) {
  return t(value) || travelStyles[value]?.label || value;
}

function getTransportLabel(value, t) {
  return t(value) || transports[value]?.label || value;
}

const SCHENGEN_COUNTRIES = new Set([
  "Fransa",
  "Italya",
  "Hollanda",
  "Ispanya",
  "Almanya",
  "Avusturya",
  "Cekya",
  "Portekiz",
  "Yunanistan",
  "Isvec"
]);

const EASY_CHECK_COUNTRIES = new Set(["BAE", "Japonya", "Tayland", "Endonezya", "Fas"]);

const MAP_POSITIONS = {
  "paris-fransa": { x: 44, y: 31 },
  "tokyo-japonya": { x: 83, y: 39 },
  "roma-italya": { x: 50, y: 39 },
  "dubai-bae": { x: 62, y: 53 },
  "kapadokya-turkiye": { x: 58, y: 44 },
  "amsterdam-hollanda": { x: 45, y: 27 },
  "londra-ingiltere": { x: 40, y: 27 },
  "barselona-ispanya": { x: 43, y: 40 },
  "berlin-almanya": { x: 49, y: 29 },
  "viyana-avusturya": { x: 52, y: 33 },
  "prag-cekya": { x: 50, y: 32 },
  "lizbon-portekiz": { x: 36, y: 42 },
  "new-york-abd": { x: 21, y: 35 },
  "bangkok-tayland": { x: 73, y: 58 },
  "seul-guney-kore": { x: 80, y: 38 },
  "sydney-avustralya": { x: 84, y: 78 },
  "marakes-fas": { x: 40, y: 50 },
  "atina-yunanistan": { x: 55, y: 43 },
  "stockholm-isvec": { x: 51, y: 20 },
  "bali-endonezya": { x: 75, y: 69 },
  "mardin-turkiye": { x: 60, y: 46 },
  "trabzon-turkiye": { x: 60, y: 42 },
  "antalya-turkiye": { x: 57, y: 46 }
};

function getMapPosition(destination, index = 0) {
  return MAP_POSITIONS[destination.id] || {
    x: 18 + ((index * 13) % 66),
    y: 24 + ((index * 17) % 52)
  };
}

function getDestinationTravelInfo(destination, t) {
  if (destination.country === "Turkiye") {
    return {
      region: t("domesticRoute"),
      visa: t("domesticRoute"),
      passport: t("idEnough"),
      tone: "domestic"
    };
  }
  if (SCHENGEN_COUNTRIES.has(destination.country)) {
    return {
      region: t("schengenArea"),
      visa: t("schengenVisaMayBeRequired"),
      passport: t("passportRequired"),
      tone: "schengen"
    };
  }
  if (EASY_CHECK_COUNTRIES.has(destination.country)) {
    return {
      region: translateCountry(destination.country, t),
      visa: t("eVisaOrVisaCheck"),
      passport: t("passportRequired"),
      tone: "check"
    };
  }
  return {
    region: translateCountry(destination.country, t),
    visa: t("visaCheckRequired"),
    passport: t("passportRequired"),
    tone: "check"
  };
}

function getCompareEstimate(destination) {
  const transport = destination.transport.plane > 0
    ? "plane"
    : destination.transport.bus > 0
      ? "bus"
      : "train";
  return estimateTrip({
    destination,
    days: 4,
    originCity: "Istanbul",
    startDate: getDefaultStartDateIso(),
    travelStyle: "standard",
    transport
  });
}

const weekDaysByLanguage = {
  tr: ["Pzt", "Sal", "Car", "Per", "Cum", "Cmt", "Paz"],
  en: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
  de: ["Mo", "Di", "Mi", "Do", "Fr", "Sa", "So"]
};
const calendarMonthsByLanguage = {
  tr: ["Ocak", "Subat", "Mart", "Nisan", "Mayis", "Haziran", "Temmuz", "Agustos", "Eylul", "Ekim", "Kasim", "Aralik"],
  en: ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"],
  de: ["Januar", "Februar", "Maerz", "April", "Mai", "Juni", "Juli", "August", "September", "Oktober", "November", "Dezember"]
};
const themeOptions = [
  { value: "light", labelKey: "light" },
  { value: "dark", labelKey: "dark" }
];
const currencyOptions = [
  { value: "TRY", label: "TRY" },
  { value: "USD", label: "USD" },
  { value: "EUR", label: "EUR" },
  { value: "GBP", label: "GBP" }
];
const exchangeCurrencyOptions = [
  { value: "TRY", label: "TRY" },
  { value: "USD", label: "USD" },
  { value: "EUR", label: "EUR" },
  { value: "GBP", label: "GBP" },
  { value: "AED", label: "AED" },
  { value: "JPY", label: "JPY" }
];
const routeFilterOptions = [
  { value: "all", labelKey: "allRoutes", Icon: Compass },
  { value: "domestic", labelKey: "domesticRoutes", Icon: MapPin },
  { value: "schengen", labelKey: "schengenRoutes", Icon: Globe2 },
  { value: "visaEasy", labelKey: "visaEasyRoutes", Icon: ShieldCheck },
  { value: "favorites", labelKey: "favoriteRoutes", Icon: Heart }
];
const routeSortOptions = [
  { value: "recommended", labelKey: "recommended", Icon: Sparkles },
  { value: "rating", labelKey: "bestRated", Icon: Star },
  { value: "budget", labelKey: "budgetLowHigh", Icon: Wallet },
  { value: "city", labelKey: "cityAZ", Icon: MapPin }
];
const travelPreferenceOptions = [
  { value: "budget", labelKey: "prefBudget" },
  { value: "culture", labelKey: "prefCulture" },
  { value: "beach", labelKey: "prefBeach" },
  { value: "nature", labelKey: "prefNature" },
  { value: "food", labelKey: "prefFood" },
  { value: "visaEasy", labelKey: "prefVisaEasy" },
  { value: "comfort", labelKey: "prefComfort" }
];
const languageOptions = [
  { value: "tr", label: "Turkce" },
  { value: "en", label: "English" },
  { value: "de", label: "Deutsch" }
];

export default function App() {
  const [activeTab, setActiveTab] = useState("discover");
  const [discoverDetailDestinationId, setDiscoverDetailDestinationId] = useState(null);
  const [selectedDestinationId, setSelectedDestinationId] = useState("");
  const [originCity, setOriginCity] = useState("");
  const [startDate, setStartDate] = useState(getDefaultStartDateIso());
  const [endDate, setEndDate] = useState(() => shiftIsoDate(getDefaultStartDateIso(), 3));
  const [days, setDays] = useState(4);
  const [travelStyle, setTravelStyle] = useState("standard");
  const [transport, setTransport] = useState("plane");
  const [savedPlans, setSavedPlans] = useState([]);
  const [liveEstimate, setLiveEstimate] = useState(null);
  const [estimateLoading, setEstimateLoading] = useState(false);
  const [question, setQuestion] = useState("");
  const [assistantCity, setAssistantCity] = useState(destinations[0].city);
  const [assistantMessages, setAssistantMessages] = useState(() => [
    {
      id: "welcome",
      role: "model",
      text: "Merhaba, ben WAYG AI. Rota, butce, vize, konaklama veya gunluk plan icin yazabilirsin.",
      createdAt: new Date().toISOString()
    }
  ]);
  const [assistantLoading, setAssistantLoading] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);
  const [userProfile, setUserProfile] = useState(null);
  const [authMode, setAuthMode] = useState("login");
  const [authEmail, setAuthEmail] = useState("");
  const [authPassword, setAuthPassword] = useState("");
  const [authLoading, setAuthLoading] = useState(false);
  const [onboardingReady, setOnboardingReady] = useState(false);
  const [hasCompletedOnboarding, setHasCompletedOnboarding] = useState(false);
  const [assistantHintVisible, setAssistantHintVisible] = useState(true);
  const [exchangeRates, setExchangeRates] = useState(null);
  const [ratesLoading, setRatesLoading] = useState(false);
  const [appSettings, setAppSettings] = useState({
    currency: "TRY",
    language: "tr",
    preferences: [],
    theme: "light"
  });
  const [favoriteDestinationIds, setFavoriteDestinationIds] = useState([]);
  const [destinationRatings, setDestinationRatings] = useState({});
  const isDarkMode = appSettings.theme === "dark";
  const t = useMemo(() => createTranslator(appSettings.language), [appSettings.language]);
  const favoriteDestinations = useMemo(
    () => favoriteDestinationIds.map((id) => destinations.find((destination) => destination.id === id)).filter(Boolean),
    [favoriteDestinationIds]
  );

  const selectedDestination = useMemo(
    () => (selectedDestinationId ? findDestination(selectedDestinationId) : null),
    [selectedDestinationId]
  );

  const currentEstimate = useMemo(
    () =>
      selectedDestination && originCity.trim()
        ? estimateTrip({
            destination: selectedDestination,
            days,
            endDate,
            originCity,
            startDate,
            travelStyle,
            transport
          })
        : null,
    [days, endDate, originCity, selectedDestination, startDate, transport, travelStyle]
  );

  const displayEstimate = liveEstimate || currentEstimate;

  useEffect(() => {
    AsyncStorage.getItem(SETTINGS_KEY)
      .then((raw) => {
        if (raw) setAppSettings((current) => ({ ...current, ...JSON.parse(raw) }));
      })
      .catch(() => {});
    AsyncStorage.getItem(ONBOARDING_KEY)
      .then((value) => setHasCompletedOnboarding(value === "done"))
      .finally(() => setOnboardingReady(true));
    loadLocalFavoriteDestinations().then(setFavoriteDestinationIds);
    loadSavedPlans().then(setSavedPlans);
    refreshExchangeRates();
    refreshDestinationRatings();
  }, []);

  useEffect(() => subscribeToAuthState(setCurrentUser), []);

  useEffect(() => {
    AsyncStorage.setItem(SETTINGS_KEY, JSON.stringify(appSettings)).catch(() => {});
  }, [appSettings]);

  useEffect(() => {
    if (!currentUser) {
      setUserProfile(null);
      loadSavedPlans().then(setSavedPlans);
      return;
    }

    loadCloudProfile(currentUser.uid)
      .then((profile) => {
        const fallbackName = currentUser.displayName || currentUser.email?.split("@")[0] || "";
        const nextProfile = {
          displayName: profile?.displayName || fallbackName,
          homeCity: profile?.homeCity || originCity,
          bio: profile?.bio || "",
          photoURL: profile?.photoURL || currentUser.photoURL || "",
          role: profile?.role || "member",
          settings: profile?.settings || {}
        };
        setUserProfile(nextProfile);
        if (profile?.settings) setAppSettings((current) => ({ ...current, ...profile.settings }));
      })
      .catch(() => {});

    loadCloudFavorites(currentUser.uid)
      .then((cloudFavorites) => {
        setFavoriteDestinationIds((current) => {
          const merged = mergeUniqueIds([...current, ...cloudFavorites]);
          saveLocalFavoriteDestinations(merged);
          if (merged.length !== cloudFavorites.length) {
            saveCloudFavorites(currentUser.uid, merged).catch(() => {});
          }
          return merged;
        });
      })
      .catch(() => {});

    loadCloudPlans(currentUser.uid)
      .then((plans) => {
        if (plans.length) setSavedPlans(plans);
      })
      .catch(() => {});
  }, [currentUser]);

  useEffect(() => {
    const hideTimer = setTimeout(() => setAssistantHintVisible(false), 5000);
    const interval = setInterval(() => {
      setAssistantHintVisible(true);
      setTimeout(() => setAssistantHintVisible(false), 4500);
    }, 22000);
    return () => {
      clearTimeout(hideTimer);
      clearInterval(interval);
    };
  }, []);

  useEffect(() => {
    setLiveEstimate(null);
  }, [endDate, originCity, selectedDestinationId, startDate, travelStyle, transport]);

  async function refreshExchangeRates() {
    setRatesLoading(true);
    try {
      setExchangeRates(await loadExchangeRates());
    } finally {
      setRatesLoading(false);
    }
  }

  async function refreshDestinationRatings() {
    try {
      setDestinationRatings(await loadDestinationReviewSummaries());
    } catch (error) {
      setDestinationRatings({});
    }
  }

  function toggleFavoriteDestination(destinationId) {
    Haptics.selectionAsync();
    setFavoriteDestinationIds((current) => {
      const next = current.includes(destinationId)
        ? current.filter((id) => id !== destinationId)
        : [...current, destinationId];
      saveLocalFavoriteDestinations(next);
      if (currentUser) saveCloudFavorites(currentUser.uid, next).catch(() => {});
      return next;
    });
  }

  function removeFavoriteDestination(destinationId) {
    setFavoriteDestinationIds((current) => {
      const next = current.filter((id) => id !== destinationId);
      saveLocalFavoriteDestinations(next);
      if (currentUser) saveCloudFavorites(currentUser.uid, next).catch(() => {});
      return next;
    });
  }

  function openFavoriteDestination(destinationId) {
    setDiscoverDetailDestinationId(destinationId);
    selectDestination(destinationId);
    setActiveTab("discover");
  }

  function planFavoriteDestination(destinationId) {
    startPlanForDestination(destinationId);
  }

  function selectDestination(destinationId) {
    const nextDestination = findDestination(destinationId);
    Haptics.selectionAsync();
    setSelectedDestinationId(destinationId);
    setAssistantCity(nextDestination.city);
    setTransport((currentTransport) =>
      nextDestination.transport[currentTransport] > 0 ? currentTransport : "plane"
    );
  }

  function openDestinationDetail(destinationId) {
    const nextDestination = findDestination(destinationId);
    Haptics.selectionAsync();
    setSelectedDestinationId(destinationId);
    setAssistantCity(nextDestination.city);
    setDiscoverDetailDestinationId(destinationId);
  }

  function startPlanForDestination(destinationId) {
    selectDestination(destinationId);
    setDiscoverDetailDestinationId(null);
    setActiveTab("plan");
  }

  function openBlankPlan() {
    setOriginCity("");
    setSelectedDestinationId("");
    setLiveEstimate(null);
    setActiveTab("plan");
  }

  function handleChangeTab(tabId) {
    if (tabId === "plan") {
      openBlankPlan();
      return;
    }
    setActiveTab(tabId);
  }

  function changeStartDate(nextStartDate) {
    setStartDate(nextStartDate);
    setEndDate((currentEndDate) => normalizeEndDate(nextStartDate, currentEndDate));
  }

  function changeEndDate(nextEndDate) {
    setEndDate(normalizeEndDate(startDate, nextEndDate));
  }

  async function handleSavePlan() {
    if (!selectedDestination || !originCity.trim()) {
      Alert.alert(t("missingInfo"), t("routeMissingText"));
      return;
    }
    if (!liveEstimate) {
      Alert.alert(t("calculateFirstTitle"), t("calculateFirstText"));
      return;
    }
    const planToSave = displayEstimate;
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    const next = await saveTripPlan(planToSave);
    if (currentUser) await saveCloudPlan(currentUser.uid, planToSave).catch(() => {});
    setSavedPlans(next);
    Alert.alert(t("planSavedTitle"), t("planSavedText", { route: `${planToSave.originCity} - ${planToSave.city}` }));
  }

  async function handleCalculateEstimate() {
    if (!selectedDestination || !originCity.trim() || !currentEstimate) {
      Alert.alert(t("missingInfo"), t("routeMissingText"));
      return;
    }
    setEstimateLoading(true);
    setLiveEstimate(null);
    Haptics.selectionAsync();
    try {
      const result = await calculateLiveTripEstimate({
        fallbackEstimate: currentEstimate,
        destination: selectedDestination,
        travelStyle,
        transport
      });
      setLiveEstimate(result);
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    } catch (error) {
      Alert.alert(t("estimateErrorTitle"), error.message || t("estimateErrorText"));
    } finally {
      setEstimateLoading(false);
    }
  }

  async function handleDeletePlan(planId) {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    const next = await deleteTripPlan(planId);
    if (currentUser) await deleteCloudPlan(currentUser.uid, planId).catch(() => {});
    setSavedPlans(next);
  }

  async function handleAskAssistant() {
    const trimmed = question.trim();
    if (!trimmed) return;
    const userMessage = {
      id: `user-${Date.now()}`,
      role: "user",
      text: trimmed,
      city: assistantCity,
      createdAt: new Date().toISOString()
    };
    const history = assistantMessages
      .filter((message) => message.role === "user" || message.role === "model")
      .slice(-8);
    setAssistantMessages((messages) => [...messages, userMessage]);
    setQuestion("");
    Haptics.selectionAsync();

    if (!currentUser) {
      setAssistantMessages((messages) => [
        ...messages,
        {
          id: `auth-${Date.now()}`,
          role: "model",
          text: t("aiLoginPrompt"),
          createdAt: new Date().toISOString()
        }
      ]);
      return;
    }
    setAssistantLoading(true);
    try {
      const result = await askWaygAssistant({
        city: assistantCity,
        question: trimmed,
        history
      });
      setAssistantMessages((messages) => [
        ...messages,
        {
          id: `ai-${Date.now()}`,
          role: "model",
          text: result.text,
          remaining: result.remaining,
          createdAt: new Date().toISOString()
        }
      ]);
    } catch (error) {
      setAssistantMessages((messages) => [
        ...messages,
        {
          id: `fallback-${Date.now()}`,
          role: "model",
          text: `${t("aiFallbackPrefix", { city: assistantCity || t("routeSelection") })} ${error.message}`,
          createdAt: new Date().toISOString()
        }
      ]);
    } finally {
      setAssistantLoading(false);
    }
  }

  async function handleAuthSubmit() {
    const email = authEmail.trim();
    const password = authPassword;
    if (!email || !password) {
      Alert.alert(t("missingInfo"), t("missingAuthFields"));
      return;
    }
    if (password.length < 6) {
      Alert.alert(t("passwordShortTitle"), t("passwordShortText"));
      return;
    }
    setAuthLoading(true);
    try {
      if (authMode === "signup") {
        const credential = await createAccountWithEmail(email, password);
        await saveCloudProfile(credential.user.uid, {
          displayName: email.split("@")[0],
          homeCity: originCity,
          bio: "",
          photoURL: "",
          settings: appSettings
        }).catch(() => {});
      } else {
        await signInWithEmail(email, password);
      }
      setAuthPassword("");
      completeOnboarding();
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    } catch (error) {
      Alert.alert(t("loginFailed"), getAuthErrorMessage(error, t));
    } finally {
      setAuthLoading(false);
    }
  }

  function completeOnboarding() {
    setHasCompletedOnboarding(true);
    AsyncStorage.setItem(ONBOARDING_KEY, "done").catch(() => {});
  }

  function handleGuestEntry() {
    Haptics.selectionAsync();
    completeOnboarding();
    setActiveTab("discover");
  }

  function updateAppSetting(key, value) {
    Haptics.selectionAsync();
    setAppSettings((current) => {
      const next = { ...current, [key]: value };
      if (currentUser) {
        saveCloudProfile(currentUser.uid, {
          ...(userProfile || {}),
          settings: next
        }).catch(() => {});
      }
      return next;
    });
  }

  async function handleSaveProfile(nextProfile) {
    if (!currentUser) {
      Alert.alert(t("loginRequired"), t("profileEditLogin"));
      return;
    }
    const profileToSave = {
      ...userProfile,
      ...nextProfile,
      settings: appSettings
    };
    const authProfile = { displayName: profileToSave.displayName };
    if (profileToSave.photoURL?.startsWith("http")) authProfile.photoURL = profileToSave.photoURL;
    await updateCurrentUserProfile(authProfile);
    await saveCloudProfile(currentUser.uid, profileToSave);
    setUserProfile(profileToSave);
    Alert.alert(t("profileSavedTitle"), t("profileSavedText"));
  }

  async function handleChangePassword(newPassword) {
    if (newPassword.length < 6) {
      Alert.alert(t("passwordShortTitle"), t("passwordShortText"));
      return;
    }
    await updateCurrentUserPassword(newPassword);
    Alert.alert(t("passwordUpdatedTitle"), t("passwordUpdatedText"));
  }

  async function handleSendPasswordReset() {
    const email = currentUser?.email || authEmail.trim();
    if (!email) {
      Alert.alert(t("emailRequired"), t("resetEmailNeededText"));
      return;
    }
    await sendPasswordReset(email);
    Alert.alert(t("resetEmailSent"), t("resetEmailSentText"));
  }

  async function handleSignOut() {
    setAuthLoading(true);
    try {
      await signOutCurrentUser();
      setAuthPassword("");
    } finally {
      setAuthLoading(false);
    }
  }

  function renderScreen() {
    if (activeTab === "discover") {
      return (
        <DiscoverScreen
          currentUser={currentUser}
          detailDestinationId={discoverDetailDestinationId}
          destinationRatings={destinationRatings}
          exchangeRates={exchangeRates}
          favoriteDestinationIds={favoriteDestinationIds}
          onRefreshRates={refreshExchangeRates}
          onBackToList={() => setDiscoverDetailDestinationId(null)}
          onOpenDestinationDetail={openDestinationDetail}
          onStartPlanForDestination={startPlanForDestination}
          onToggleFavorite={toggleFavoriteDestination}
          onReviewsChanged={refreshDestinationRatings}
          ratesLoading={ratesLoading}
          selectedCurrency={appSettings.currency}
          selectedDestinationId={selectedDestinationId}
          travelPreferences={appSettings.preferences || []}
          t={t}
          userProfile={userProfile}
          onSelectDestination={selectDestination}
          onStartPlan={openBlankPlan}
        />
      );
    }

    if (activeTab === "plan") {
      return (
        <PlanScreen
          days={days}
          destination={selectedDestination}
          endDate={endDate}
          estimate={displayEstimate}
          estimateLoading={estimateLoading}
          exchangeRates={exchangeRates}
          hasLiveEstimate={Boolean(liveEstimate)}
          onCalculateEstimate={handleCalculateEstimate}
          onChangeOriginCity={setOriginCity}
          onChangeEndDate={changeEndDate}
          onChangeStartDate={changeStartDate}
          onSavePlan={handleSavePlan}
          onSelectDestination={selectDestination}
          onSelectStyle={setTravelStyle}
          onSelectTransport={setTransport}
          originCity={originCity}
          selectedCurrency={appSettings.currency}
          selectedDestinationId={selectedDestinationId}
          startDate={startDate}
          t={t}
          travelStyle={travelStyle}
          transport={transport}
        />
      );
    }

    if (activeTab === "trips") {
      return (
        <SavedTripsScreen
          exchangeRates={exchangeRates}
          plans={savedPlans}
          selectedCurrency={appSettings.currency}
          t={t}
          onDeletePlan={handleDeletePlan}
        />
      );
    }

    if (activeTab === "assistant") {
      return (
        <AssistantScreen
          assistantCity={assistantCity}
          assistantLoading={assistantLoading}
          assistantMessages={assistantMessages}
          onAsk={handleAskAssistant}
          onChangeQuestion={setQuestion}
          question={question}
          t={t}
        />
      );
    }

    if (activeTab === "community") {
      return <CommunityScreen currentUser={currentUser} t={t} userProfile={userProfile} />;
    }

    return (
        <ProfileScreen
        authEmail={authEmail}
        authLoading={authLoading}
        authMode={authMode}
        authPassword={authPassword}
        currentUser={currentUser}
        destinationRatings={destinationRatings}
        exchangeRates={exchangeRates}
        favoriteDestinations={favoriteDestinations}
        onChangeAuthEmail={setAuthEmail}
        onChangeAuthMode={setAuthMode}
        onChangeAuthPassword={setAuthPassword}
        onChangePassword={handleChangePassword}
        onOpenPlans={() => setActiveTab("trips")}
        onOpenFavoriteDestination={openFavoriteDestination}
        onPlanFavoriteDestination={planFavoriteDestination}
        onRefreshRates={refreshExchangeRates}
        onRemoveFavoriteDestination={removeFavoriteDestination}
        onSaveProfile={handleSaveProfile}
        onReviewsChanged={refreshDestinationRatings}
        onSendPasswordReset={handleSendPasswordReset}
        onUpdateSetting={updateAppSetting}
        onSignOut={handleSignOut}
        onSubmitAuth={handleAuthSubmit}
        ratesLoading={ratesLoading}
        savedCount={savedPlans.length}
        settings={appSettings}
        t={t}
        userProfile={userProfile}
      />
    );
  }

  return (
    <SafeAreaProvider style={styles.safeAreaProvider}>
      <SafeAreaView style={[styles.safeArea, isDarkMode && styles.safeAreaDark]}>
        <StatusBar style={isDarkMode ? "light" : "dark"} />
        <KeyboardAvoidingView
          behavior={Platform.OS === "ios" ? "padding" : undefined}
          style={styles.keyboard}
        >
          <View style={styles.shell}>
            {onboardingReady && !hasCompletedOnboarding && !currentUser ? (
              <OnboardingGate
                authEmail={authEmail}
                authLoading={authLoading}
                authMode={authMode}
                authPassword={authPassword}
                onChangeAuthEmail={setAuthEmail}
                onChangeAuthMode={setAuthMode}
                onChangeAuthPassword={setAuthPassword}
                onContinueGuest={handleGuestEntry}
                onSelectLanguage={(language) => updateAppSetting("language", language)}
                onSubmitAuth={handleAuthSubmit}
                selectedLanguage={appSettings.language}
                t={t}
              />
            ) : (
              <>
                <AppHeader
                  onOpenAssistant={() => {
                    setAssistantHintVisible(false);
                    setActiveTab("assistant");
                  }}
                  isDarkMode={isDarkMode}
                  showAssistantHint={assistantHintVisible && activeTab !== "assistant"}
                  t={t}
                />
                <View style={styles.screen}>{renderScreen()}</View>
                <TabBar activeTab={activeTab} isDarkMode={isDarkMode} onChangeTab={handleChangeTab} t={t} />
              </>
            )}
          </View>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

function OnboardingGate({
  authEmail,
  authLoading,
  authMode,
  authPassword,
  onChangeAuthEmail,
  onChangeAuthMode,
  onChangeAuthPassword,
  onContinueGuest,
  onSelectLanguage,
  onSubmitAuth,
  selectedLanguage,
  t
}) {
  const introPages = [
    {
      Icon: Compass,
      accentColor: colors.blue,
      backgroundColors: [colors.blue, colors.blueDark],
      title: t("onboardingIntroRouteTitle"),
      text: t("onboardingIntroRouteText"),
      metric: t("popularRoutes"),
      metricValue: "24+",
      previewTitle: "Istanbul - Roma",
      previewMeta: t("visaPassport"),
      chips: [t("schengenRoutes"), t("bestRated")],
      points: [
        t("onboardingIntroRoutePointA"),
        t("onboardingIntroRoutePointB"),
        t("onboardingIntroRoutePointC")
      ]
    },
    {
      Icon: Wallet,
      accentColor: colors.teal,
      backgroundColors: [colors.teal, colors.blueDark],
      title: t("onboardingIntroBudgetTitle"),
      text: t("onboardingIntroBudgetText"),
      metric: t("liveTotal"),
      metricValue: "18.450 TRY",
      previewTitle: t("dailyAverage"),
      previewMeta: "3 " + t("daysShort", { count: 3 }).replace("3 ", ""),
      chips: [t("transport"), t("stay")],
      points: [
        t("onboardingIntroBudgetPointA"),
        t("onboardingIntroBudgetPointB"),
        t("onboardingIntroBudgetPointC")
      ]
    },
    {
      Icon: Users,
      accentColor: colors.coral,
      backgroundColors: [colors.coral, colors.blueDark],
      title: t("onboardingIntroCommunityTitle"),
      text: t("onboardingIntroCommunityText"),
      metric: t("travelerReviews"),
      metricValue: "4.8",
      previewTitle: "WAYG AI",
      previewMeta: t("assistantReady"),
      chips: [t("tab.community"), "AI"],
      points: [
        t("onboardingIntroCommunityPointA"),
        t("onboardingIntroCommunityPointB"),
        t("onboardingIntroCommunityPointC")
      ]
    }
  ];
  const authStepIndex = introPages.length + 1;
  const [stepIndex, setStepIndex] = useState(-1);
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [acceptedPrivacy, setAcceptedPrivacy] = useState(false);
  const splashOpacity = useRef(new Animated.Value(0)).current;
  const splashScale = useRef(new Animated.Value(0.82)).current;
  const splashLift = useRef(new Animated.Value(22)).current;
  const splashSpin = useRef(new Animated.Value(0)).current;
  const pageOpacity = useRef(new Animated.Value(1)).current;
  const pageTranslate = useRef(new Animated.Value(0)).current;
  const agreementsAccepted = acceptedTerms && acceptedPrivacy;

  useEffect(() => {
    if (stepIndex !== 0) return undefined;
    Animated.parallel([
      Animated.timing(splashOpacity, {
        duration: 620,
        easing: Easing.out(Easing.cubic),
        toValue: 1,
        useNativeDriver: true
      }),
      Animated.spring(splashScale, {
        friction: 6,
        tension: 76,
        toValue: 1,
        useNativeDriver: true
      }),
      Animated.timing(splashLift, {
        duration: 760,
        easing: Easing.out(Easing.cubic),
        toValue: 0,
        useNativeDriver: true
      }),
      Animated.timing(splashSpin, {
        duration: 820,
        easing: Easing.out(Easing.cubic),
        toValue: 1,
        useNativeDriver: true
      })
    ]).start();

    const timer = setTimeout(() => setStepIndex(1), 1900);
    return () => clearTimeout(timer);
  }, [splashLift, splashOpacity, splashScale, splashSpin, stepIndex]);

  useEffect(() => {
    if (stepIndex <= 0) return;
    pageOpacity.setValue(0);
    pageTranslate.setValue(18);
    Animated.parallel([
      Animated.timing(pageOpacity, {
        duration: 260,
        easing: Easing.out(Easing.cubic),
        toValue: 1,
        useNativeDriver: true
      }),
      Animated.timing(pageTranslate, {
        duration: 260,
        easing: Easing.out(Easing.cubic),
        toValue: 0,
        useNativeDriver: true
      })
    ]).start();
  }, [pageOpacity, pageTranslate, stepIndex]);

  function goToStep(nextStep) {
    Haptics.selectionAsync();
    setStepIndex(Math.max(1, Math.min(authStepIndex, nextStep)));
  }

  function continueFromLanguage() {
    Haptics.selectionAsync();
    setStepIndex(0);
  }

  function submitAuthWithAgreements() {
    if (!agreementsAccepted) return;
    onSubmitAuth();
  }

  function continueGuestWithAgreements() {
    if (!agreementsAccepted) return;
    onContinueGuest();
  }

  if (stepIndex === -1) {
    return (
      <View style={styles.onboardingLanguageScreen}>
        <View style={styles.onboardingLanguageBrand}>
          <Image source={require("./assets/WAYG.png")} style={styles.onboardingLanguageLogo} />
          <View style={styles.onboardingLanguageBrandCopy}>
            <Text style={styles.onboardingLanguageKicker}>WAYG</Text>
            <Text style={styles.onboardingLanguageTitle}>{t("onboardingLanguageTitle")}</Text>
          </View>
        </View>

        <Text style={styles.onboardingLanguageText}>{t("onboardingLanguageText")}</Text>

        <View style={styles.onboardingLanguageList}>
          {languageOptions.map((option) => {
            const isActive = option.value === selectedLanguage;
            return (
              <Pressable
                key={option.value}
                onPress={() => {
                  Haptics.selectionAsync();
                  onSelectLanguage(option.value);
                }}
                style={[styles.onboardingLanguageOption, isActive && styles.onboardingLanguageOptionActive]}
              >
                <View style={[styles.onboardingLanguageMark, isActive && styles.onboardingLanguageMarkActive]}>
                  {isActive && <Check color={colors.surface} size={14} />}
                </View>
                <Text style={[styles.onboardingLanguageOptionText, isActive && styles.onboardingLanguageOptionTextActive]}>
                  {option.label}
                </Text>
              </Pressable>
            );
          })}
        </View>

        <Pressable onPress={continueFromLanguage} style={styles.onboardingNextButton}>
          <Text style={styles.onboardingNextButtonText}>{t("onboardingLanguageContinue")}</Text>
          <ChevronRight color={colors.surface} size={20} />
        </Pressable>
      </View>
    );
  }

  if (stepIndex === 0) {
    const rotate = splashSpin.interpolate({
      inputRange: [0, 1],
      outputRange: ["-7deg", "0deg"]
    });

    return (
      <LinearGradient colors={[colors.blueDark, colors.blue, colors.teal]} style={styles.onboardingSplash}>
        <Animated.View
          style={[
            styles.onboardingSplashLogoWrap,
            {
              opacity: splashOpacity,
              transform: [{ translateY: splashLift }, { scale: splashScale }, { rotate }]
            }
          ]}
        >
          <Image source={require("./assets/WAYG.png")} style={styles.onboardingSplashLogo} />
        </Animated.View>
        <Animated.View
          style={[
            styles.onboardingSplashCopy,
            {
              opacity: splashOpacity,
              transform: [{ translateY: splashLift }]
            }
          ]}
        >
          <Text style={styles.onboardingSplashKicker}>WAYG</Text>
          <Text style={styles.onboardingSplashTitle}>{t("appTitle")}</Text>
          <Text style={styles.onboardingSplashText}>{t("onboardingSplashTagline")}</Text>
        </Animated.View>
      </LinearGradient>
    );
  }

  const isAuthStep = stepIndex === authStepIndex;
  const currentIntroPage = introPages[stepIndex - 1];
  const IntroIcon = currentIntroPage?.Icon || Compass;
  const progressText = t("onboardingProgress", {
    current: Math.min(stepIndex, introPages.length),
    total: introPages.length
  });

  return (
    <View style={styles.onboardingFrame}>
      <View style={styles.onboardingTopBar}>
        {stepIndex > 1 ? (
          <Pressable onPress={() => goToStep(stepIndex - 1)} style={styles.onboardingTopButton}>
            <Text style={styles.onboardingTopButtonText}>{t("onboardingBack")}</Text>
          </Pressable>
        ) : (
          <View style={styles.onboardingTopPlaceholder} />
        )}

        <View style={styles.onboardingMiniBrand}>
          <Image source={require("./assets/WAYG.png")} style={styles.onboardingMiniLogo} />
          <Text style={styles.onboardingMiniBrandText}>WAYG</Text>
        </View>

        {!isAuthStep ? (
          <Pressable onPress={() => goToStep(authStepIndex)} style={styles.onboardingTopButton}>
            <Text style={styles.onboardingTopButtonText}>{t("onboardingSkip")}</Text>
          </Pressable>
        ) : (
          <View style={styles.onboardingTopPlaceholder} />
        )}
      </View>

      <Animated.View
        style={[
          styles.onboardingPage,
          { opacity: pageOpacity, transform: [{ translateY: pageTranslate }] }
        ]}
      >
        {!isAuthStep ? (
          <ScrollView
            contentContainerStyle={styles.onboardingIntroContent}
            showsVerticalScrollIndicator={false}
          >
            <View style={styles.onboardingProgressRow}>
              {introPages.map((page, index) => (
                <View
                  key={page.title}
                  style={[
                    styles.onboardingProgressDot,
                    index === stepIndex - 1 && styles.onboardingProgressDotActive
                  ]}
                />
              ))}
              <Text style={styles.onboardingProgressText}>{progressText}</Text>
            </View>

            <OnboardingShowcase page={currentIntroPage} Icon={IntroIcon} />

            <View style={styles.onboardingHero}>
              <Text style={styles.onboardingTitle}>{currentIntroPage.title}</Text>
              <Text style={styles.onboardingText}>{currentIntroPage.text}</Text>
            </View>

            <View style={styles.onboardingFeatureGrid}>
              {currentIntroPage.points.map((point, index) => (
                <View key={point} style={styles.onboardingFeatureCard}>
                  <View style={styles.onboardingFeatureIcon}>
                    <Text style={styles.onboardingFeatureNumber}>{index + 1}</Text>
                  </View>
                  <View style={styles.onboardingFeatureCopy}>
                    <Text style={styles.onboardingFeatureTitle}>{point}</Text>
                  </View>
                </View>
              ))}
            </View>

            <Pressable onPress={() => goToStep(stepIndex + 1)} style={styles.onboardingNextButton}>
              <Text style={styles.onboardingNextButtonText}>
                {stepIndex === introPages.length ? t("startNow") : t("next")}
              </Text>
              <ChevronRight color={colors.surface} size={20} />
            </Pressable>
          </ScrollView>
        ) : (
          <ScrollView
            contentContainerStyle={styles.onboardingAuthContent}
            showsVerticalScrollIndicator={false}
          >
            <LinearGradient colors={[colors.blueDark, colors.teal]} style={styles.onboardingAuthHero}>
              <View style={styles.onboardingAuthLogoWrap}>
                <Image source={require("./assets/WAYG.png")} style={styles.onboardingAuthLogo} />
              </View>
              <View style={styles.onboardingAuthHeroCopy}>
                <Text style={styles.onboardingAuthKicker}>WAYG</Text>
                <Text style={styles.onboardingAuthHeroTitle}>{t("startNow")}</Text>
              </View>
              <View style={styles.onboardingAuthBadges}>
                <View style={styles.onboardingAuthBadge}>
                  <ShieldCheck color={colors.teal} size={15} />
                  <Text style={styles.onboardingAuthBadgeText}>{t("onboardingTermsTitle")}</Text>
                </View>
                <View style={styles.onboardingAuthBadge}>
                  <LockKeyhole color={colors.blue} size={15} />
                  <Text style={styles.onboardingAuthBadgeText}>{t("passwordSecurity")}</Text>
                </View>
              </View>
            </LinearGradient>

            <View style={styles.onboardingHero}>
              <Text style={styles.onboardingTitle}>{t("onboardingFinalTitle")}</Text>
              <Text style={styles.onboardingText}>{t("onboardingFinalText")}</Text>
            </View>

            <AuthFormPanel
              authEmail={authEmail}
              authLoading={authLoading}
              authMode={authMode}
              authPassword={authPassword}
              disabled={!agreementsAccepted}
              onChangeAuthEmail={onChangeAuthEmail}
              onChangeAuthMode={onChangeAuthMode}
              onChangeAuthPassword={onChangeAuthPassword}
              onSubmitAuth={submitAuthWithAgreements}
              t={t}
              title={t("authWelcomeTitle")}
              text={t("authWelcomeText")}
            />

            <View style={styles.agreementPanel}>
              <Text style={styles.agreementTitle}>{t("onboardingTermsTitle")}</Text>
              <AgreementToggle
                checked={acceptedTerms}
                label={t("onboardingTermsOfUse")}
                onPress={() => setAcceptedTerms((current) => !current)}
              />
              <AgreementToggle
                checked={acceptedPrivacy}
                label={t("onboardingPrivacyPolicy")}
                onPress={() => setAcceptedPrivacy((current) => !current)}
              />
              {!agreementsAccepted && (
                <Text style={styles.agreementHint}>{t("onboardingAgreementWarning")}</Text>
              )}
            </View>

            <Pressable
              disabled={!agreementsAccepted}
              onPress={continueGuestWithAgreements}
              style={[styles.guestEntryButton, !agreementsAccepted && styles.buttonDisabled]}
            >
              <User color={colors.blue} size={18} />
              <Text style={styles.guestEntryButtonText}>{t("continueAsGuest")}</Text>
            </Pressable>
          </ScrollView>
        )}
      </Animated.View>
    </View>
  );
}

function OnboardingShowcase({ page, Icon }) {
  return (
    <View style={styles.onboardingVisualCard}>
      <LinearGradient colors={page.backgroundColors} style={styles.onboardingVisualGradient}>
        <View style={styles.onboardingVisualHeader}>
          <View style={styles.onboardingVisualIcon}>
            <Icon color={colors.surface} size={25} />
          </View>
          <View style={styles.onboardingVisualMetric}>
            <Text style={styles.onboardingVisualMetricLabel}>{page.metric}</Text>
            <Text style={styles.onboardingVisualMetricValue}>{page.metricValue}</Text>
          </View>
        </View>

        <View style={styles.onboardingMockPanel}>
          <View style={styles.onboardingMockPanelHeader}>
            <Image source={require("./assets/WAYG.png")} style={styles.onboardingMockLogo} />
            <View style={styles.onboardingMockTitleBlock}>
              <Text style={styles.onboardingMockTitle}>{page.previewTitle}</Text>
              <Text style={styles.onboardingMockMeta}>{page.previewMeta}</Text>
            </View>
            <ChevronRight color={colors.blue} size={18} />
          </View>
          <View style={styles.onboardingMockRoute}>
            <View style={styles.onboardingMockDot} />
            <View style={styles.onboardingMockLine} />
            <MapPin color={page.accentColor} size={17} />
          </View>
          <View style={styles.onboardingMockChips}>
            {page.chips.map((chip) => (
              <View key={chip} style={styles.onboardingMockChip}>
                <Text style={styles.onboardingMockChipText}>{chip}</Text>
              </View>
            ))}
          </View>
        </View>

        <View style={styles.onboardingVisualFooter}>
          <View style={styles.onboardingVisualBarWide} />
          <View style={styles.onboardingVisualBar} />
        </View>
      </LinearGradient>
    </View>
  );
}

function AgreementToggle({ checked, label, onPress }) {
  return (
    <Pressable onPress={onPress} style={styles.agreementRow}>
      <View style={[styles.agreementCheck, checked && styles.agreementCheckActive]}>
        {checked && <Check color={colors.surface} size={15} />}
      </View>
      <Text style={styles.agreementLabel}>{label}</Text>
    </Pressable>
  );
}

function AuthFormPanel({
  authEmail,
  authLoading,
  authMode,
  authPassword,
  disabled = false,
  disabledHint = "",
  onChangeAuthEmail,
  onChangeAuthMode,
  onChangeAuthPassword,
  onSubmitAuth,
  t,
  title,
  text
}) {
  return (
    <View style={styles.authPanel}>
      {!!title && (
        <View style={styles.authIntroCopy}>
          <Text style={styles.authIntroTitle}>{title}</Text>
          {!!text && <Text style={styles.authIntroText}>{text}</Text>}
        </View>
      )}
      <View style={styles.authModeRow}>
        <Pressable
          onPress={() => onChangeAuthMode("login")}
          style={[styles.authModeButton, authMode === "login" && styles.authModeButtonActive]}
        >
          <LogIn color={authMode === "login" ? colors.surface : colors.blue} size={17} />
          <Text
            style={[
              styles.authModeText,
              authMode === "login" && styles.authModeTextActive
            ]}
          >
            {t("login")}
          </Text>
        </Pressable>
        <Pressable
          onPress={() => onChangeAuthMode("signup")}
          style={[styles.authModeButton, authMode === "signup" && styles.authModeButtonActive]}
        >
          <UserPlus color={authMode === "signup" ? colors.surface : colors.blue} size={17} />
          <Text
            style={[
              styles.authModeText,
              authMode === "signup" && styles.authModeTextActive
            ]}
          >
            {t("signup")}
          </Text>
        </Pressable>
      </View>

      <Text style={styles.label}>{t("email")}</Text>
      <View style={styles.inputWithIcon}>
        <Mail color={colors.muted} size={18} />
        <TextInput
          autoCapitalize="none"
          keyboardType="email-address"
          onChangeText={onChangeAuthEmail}
          placeholder={t("sampleEmail")}
          placeholderTextColor={colors.muted}
          style={styles.iconInput}
          value={authEmail}
        />
      </View>

      <Text style={styles.label}>{t("password")}</Text>
      <View style={styles.inputWithIcon}>
        <LockKeyhole color={colors.muted} size={18} />
        <TextInput
          onChangeText={onChangeAuthPassword}
          placeholder={t("passwordMinPlaceholder")}
          placeholderTextColor={colors.muted}
          secureTextEntry
          style={styles.iconInput}
          value={authPassword}
        />
      </View>

      <Pressable
        disabled={authLoading || !isFirebaseConfigured || disabled}
        onPress={onSubmitAuth}
        style={[styles.primaryButton, (authLoading || !isFirebaseConfigured || disabled) && styles.buttonDisabled]}
      >
        {authMode === "signup" ? (
          <UserPlus color={colors.surface} size={18} />
        ) : (
          <LogIn color={colors.surface} size={18} />
        )}
        <Text style={styles.primaryButtonText}>
          {authLoading ? t("wait") : authMode === "signup" ? t("createAccount") : t("login")}
        </Text>
      </Pressable>

      {!isFirebaseConfigured && (
        <Text style={styles.authHint}>{t("firebaseMissing")}</Text>
      )}
      {!!disabledHint && isFirebaseConfigured && (
        <Text style={styles.authHint}>{disabledHint}</Text>
      )}
    </View>
  );
}

function AppHeader({ isDarkMode, onOpenAssistant, showAssistantHint, t }) {
  return (
    <View style={styles.header}>
      <View style={styles.headerCopy}>
        <View style={styles.headerBrandRow}>
          <Image source={require("./assets/WAYG.png")} style={styles.headerLogo} />
          <Text style={styles.kicker}>WAYG</Text>
        </View>
        <Text style={[styles.title, isDarkMode && styles.titleDark]}>{t("appTitle")}</Text>
      </View>
      <View style={styles.headerAssistantWrap}>
        {showAssistantHint && (
          <Pressable onPress={onOpenAssistant} style={styles.aiHintBubble}>
            <Text adjustsFontSizeToFit minimumFontScale={0.76} numberOfLines={1} style={styles.aiHintText}>
              {t("aiHint")}
            </Text>
          </Pressable>
        )}
        <Pressable onPress={onOpenAssistant} style={[styles.headerBadge, isDarkMode && styles.headerBadgeDark]}>
          <Sparkles color={colors.blue} size={18} />
          <Text style={styles.headerBadgeText}>AI</Text>
        </Pressable>
      </View>
    </View>
  );
}

function getPreferenceScore(destination, preferences = []) {
  if (!preferences.length) return 0;
  const tags = new Set(destination.tags);
  const travelInfo = getDestinationTravelInfo(destination, createTranslator("tr"));
  return preferences.reduce((score, preference) => {
    if (preference === "budget" && getCompareEstimate(destination).total < 22000) return score + 2;
    if (preference === "culture" && (tags.has("Kultur") || tags.has("Tarih") || tags.has("Muze"))) return score + 2;
    if (preference === "beach" && (tags.has("Deniz") || tags.has("Plaj") || tags.has("Sahil"))) return score + 2;
    if (preference === "nature" && (tags.has("Doga") || tags.has("Yayla") || tags.has("Balon"))) return score + 2;
    if (preference === "food" && (tags.has("Yemek") || tags.has("Gastronomi") || tags.has("Kafe") || tags.has("Tapas"))) return score + 2;
    if (preference === "visaEasy" && travelInfo.tone !== "schengen") return score + 2;
    if (preference === "comfort" && destination.daily.premium > 0) return score + 1;
    return score;
  }, 0);
}

function getFilteredSortedDestinations({
  destinationRatings,
  favoriteDestinationIds,
  filter,
  sort,
  travelPreferences
}) {
  return [...destinations]
    .filter((destination) => {
      const travelInfo = getDestinationTravelInfo(destination, createTranslator("tr"));
      if (filter === "domestic") return travelInfo.tone === "domestic";
      if (filter === "schengen") return travelInfo.tone === "schengen";
      if (filter === "visaEasy") return travelInfo.tone !== "schengen";
      if (filter === "favorites") return favoriteDestinationIds.includes(destination.id);
      return true;
    })
    .sort((a, b) => {
      if (sort === "rating") {
        return Number(destinationRatings[b.id]?.average || 0) - Number(destinationRatings[a.id]?.average || 0);
      }
      if (sort === "budget") return getCompareEstimate(a).total - getCompareEstimate(b).total;
      if (sort === "city") return a.city.localeCompare(b.city);
      return getPreferenceScore(b, travelPreferences) - getPreferenceScore(a, travelPreferences)
        || Number(destinationRatings[b.id]?.average || 0) - Number(destinationRatings[a.id]?.average || 0)
        || getCompareEstimate(a).total - getCompareEstimate(b).total;
    });
}

function DiscoverScreen({
  currentUser,
  detailDestinationId,
  destinationRatings,
  exchangeRates,
  favoriteDestinationIds,
  onBackToList,
  onOpenDestinationDetail,
  onRefreshRates,
  onReviewsChanged,
  onSelectDestination,
  onStartPlan,
  onStartPlanForDestination,
  onToggleFavorite,
  ratesLoading,
  selectedCurrency,
  selectedDestinationId,
  travelPreferences,
  t,
  userProfile
}) {
  const [routeFilter, setRouteFilter] = useState("all");
  const [routeSort, setRouteSort] = useState("recommended");
  const [compareIds, setCompareIds] = useState([]);
  const visibleDestinations = useMemo(
    () =>
      getFilteredSortedDestinations({
        destinationRatings,
        favoriteDestinationIds,
        filter: routeFilter,
        sort: routeSort,
        travelPreferences
      }),
    [destinationRatings, favoriteDestinationIds, routeFilter, routeSort, travelPreferences]
  );

  function toggleCompare(destinationId) {
    Haptics.selectionAsync();
    setCompareIds((current) => {
      if (current.includes(destinationId)) return current.filter((id) => id !== destinationId);
      return [...current, destinationId].slice(-3);
    });
  }

  if (detailDestinationId) {
    return (
      <DestinationDetailScreen
        currentUser={currentUser}
        destination={findDestination(detailDestinationId)}
        onBack={onBackToList}
        onReviewsChanged={onReviewsChanged}
        onStartPlan={() => onStartPlanForDestination(detailDestinationId)}
        reviewSummary={destinationRatings[detailDestinationId]}
        t={t}
        userProfile={userProfile}
      />
    );
  }

  return (
    <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
      <View style={styles.discoverIntroCard}>
        <View style={styles.discoverIntroIcon}>
          <Wallet color={colors.teal} size={22} />
        </View>
        <View style={styles.discoverIntroCopy}>
          <Text style={styles.discoverIntroEyebrow}>{t("budgetHeroEyebrow")}</Text>
          <Text style={styles.discoverIntroTitle}>{t("calculateBudget")}</Text>
          <Text style={styles.discoverIntroText}>{t("budgetHeroTitle")}</Text>
        </View>
        <Pressable accessibilityLabel={t("calculateBudget")} style={styles.discoverIntroButton} onPress={onStartPlan}>
          <Wallet color={colors.surface} size={18} />
        </Pressable>
      </View>

      <RatesTicker
        exchangeRates={exchangeRates}
        loading={ratesLoading}
        onRefresh={onRefreshRates}
        selectedCurrency={selectedCurrency}
        t={t}
      />

      <DiscoverControlPanel
        count={visibleDestinations.length}
        filter={routeFilter}
        onChangeFilter={setRouteFilter}
        onChangeSort={setRouteSort}
        sort={routeSort}
        t={t}
      />

      {!!compareIds.length && (
        <RouteComparePanel
          compareIds={compareIds}
          destinationRatings={destinationRatings}
          exchangeRates={exchangeRates}
          onClear={() => setCompareIds([])}
          selectedCurrency={selectedCurrency}
          t={t}
        />
      )}

      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>{t("popularRoutes")}</Text>
        <Text style={styles.sectionMeta}>{t("cityCount", { count: visibleDestinations.length })}</Text>
      </View>

      {!visibleDestinations.length && (
        <View style={styles.emptyStateCompact}>
          <Text style={styles.emptyText}>{t("noFilteredRoutes")}</Text>
        </View>
      )}

      {visibleDestinations.map((destination) => (
        <DestinationCard
          destination={destination}
          isCompared={compareIds.includes(destination.id)}
          isFavorite={favoriteDestinationIds.includes(destination.id)}
          isSelected={destination.id === selectedDestinationId}
          key={destination.id}
          onOpenDetail={() => onOpenDestinationDetail(destination.id)}
          onPress={() => onSelectDestination(destination.id)}
          onStartPlan={() => onStartPlanForDestination(destination.id)}
          onToggleCompare={() => toggleCompare(destination.id)}
          onToggleFavorite={() => onToggleFavorite(destination.id)}
          ratingSummary={destinationRatings[destination.id]}
          t={t}
        />
      ))}
    </ScrollView>
  );
}

function MapCompareScreen({
  destinationRatings,
  favoriteDestinationIds,
  onOpenDestinationDetail,
  onSelectDestination,
  onStartPlanForDestination,
  selectedDestinationId,
  t
}) {
  const [focusedDestinationId, setFocusedDestinationId] = useState(selectedDestinationId);
  const [focusedImageFailed, setFocusedImageFailed] = useState(false);
  const [compareIds, setCompareIds] = useState(() => {
    const favorites = favoriteDestinationIds.slice(0, 2);
    return mergeUniqueIds([selectedDestinationId, ...favorites]).slice(0, 3);
  });
  const focusedDestination = findDestination(focusedDestinationId) || destinations[0];
  const focusedTravelInfo = getDestinationTravelInfo(focusedDestination, t);
  const focusedRating = destinationRatings[focusedDestination.id];
  const compareDestinations = compareIds.map(findDestination).filter(Boolean);

  useEffect(() => {
    setFocusedDestinationId(selectedDestinationId);
  }, [selectedDestinationId]);

  useEffect(() => {
    setFocusedImageFailed(false);
  }, [focusedDestination.id, focusedDestination.image]);

  function focusDestination(destinationId) {
    Haptics.selectionAsync();
    setFocusedDestinationId(destinationId);
    onSelectDestination(destinationId);
  }

  function toggleCompare(destinationId) {
    setCompareIds((current) => {
      if (current.includes(destinationId)) return current.filter((id) => id !== destinationId);
      return [...current, destinationId].slice(-3);
    });
  }

  return (
    <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
      <LinearGradient colors={[colors.blueDark, colors.teal]} style={styles.mapHero}>
        <View style={styles.mapHeroCopy}>
          <Text style={styles.heroEyebrow}>{t("mapModeTitle")}</Text>
          <Text style={styles.mapHeroTitle}>{t("mapModeText")}</Text>
          <Text style={styles.mapHeroHint}>{t("mapPinHint")}</Text>
        </View>
      </LinearGradient>

      <View style={styles.mapPanel}>
        <View style={styles.worldMap}>
          <View style={[styles.mapGuideLine, styles.mapGuideLineOne]} />
          <View style={[styles.mapGuideLine, styles.mapGuideLineTwo]} />
          {destinations.map((destination, index) => {
            const position = getMapPosition(destination, index);
            const isFocused = destination.id === focusedDestinationId;
            const isFavorite = favoriteDestinationIds.includes(destination.id);
            return (
              <Pressable
                key={destination.id}
                onPress={() => focusDestination(destination.id)}
                style={[
                  styles.mapPin,
                  {
                    left: `${position.x}%`,
                    top: `${position.y}%`
                  },
                  isFocused && styles.mapPinActive,
                  isFavorite && styles.mapPinFavorite
                ]}
              >
                <MapPin color={isFocused ? colors.surface : colors.blue} fill={isFavorite ? colors.coral : colors.surface} size={17} />
              </Pressable>
            );
          })}
        </View>

        <View style={styles.mapFocusCard}>
          <Image
            onError={() => setFocusedImageFailed(true)}
            source={getDestinationImageSource(focusedDestination, focusedImageFailed)}
            style={styles.mapFocusImage}
          />
          <View style={styles.mapFocusCopy}>
            <Text style={styles.mapFocusTitle}>
              {focusedDestination.city}, {focusedDestination.country}
            </Text>
            <Text style={styles.mapFocusMeta}>
              {getRatingText(focusedRating, t)} - {focusedTravelInfo.visa}
            </Text>
            <Text style={styles.mapFocusHint}>{t("officialCheckHint")}</Text>
          </View>
        </View>
        <View style={styles.mapActionRow}>
          <Pressable onPress={() => onOpenDestinationDetail(focusedDestination.id)} style={styles.detailButton}>
            <Text style={styles.detailButtonText}>{t("detail")}</Text>
            <ChevronRight color={colors.blue} size={17} />
          </Pressable>
          <Pressable onPress={() => onStartPlanForDestination(focusedDestination.id)} style={styles.planButtonSmall}>
            <Wallet color={colors.surface} size={16} />
            <Text style={styles.planButtonSmallText}>{t("planIt")}</Text>
          </Pressable>
        </View>
      </View>

      <View style={styles.comparePanel}>
        <View style={styles.sectionHeader}>
          <View>
            <Text style={styles.sectionTitle}>{t("compareRoutes")}</Text>
            <Text style={styles.compareHint}>{t("compareHint")}</Text>
          </View>
          <Text style={styles.sectionMeta}>{t("selectedRoutes", { count: compareIds.length })}</Text>
        </View>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.compareChipRow}>
          {destinations.map((destination) => {
            const isSelected = compareIds.includes(destination.id);
            return (
              <Pressable
                key={destination.id}
                onPress={() => toggleCompare(destination.id)}
                style={[styles.compareChip, isSelected && styles.compareChipActive]}
              >
                <Text style={[styles.compareChipText, isSelected && styles.compareChipTextActive]}>
                  {translateCity(destination.city, t)}
                </Text>
              </Pressable>
            );
          })}
        </ScrollView>

        {compareDestinations.map((destination) => {
          const travelInfo = getDestinationTravelInfo(destination, t);
          const estimate = getCompareEstimate(destination);
          return (
            <View key={destination.id} style={styles.compareCard}>
              <View style={styles.compareCardTop}>
              <View>
                  <Text style={styles.compareCity}>{translateCity(destination.city, t)}</Text>
                  <Text style={styles.compareCountry}>{translateCountry(destination.country, t)}</Text>
                </View>
                <Text style={styles.compareRating}>{getRatingText(destinationRatings[destination.id], t)}</Text>
              </View>
              <View style={styles.compareMetricGrid}>
                <MiniMetric label={t("estimatedTotal")} value={formatTry(estimate.total)} />
                <MiniMetric label={t("dailyAverage")} value={formatTry(estimate.dailyTotal)} />
                <MiniMetric label={t("visa")} value={travelInfo.visa} />
                <MiniMetric label={t("passport")} value={travelInfo.passport} />
              </View>
            </View>
          );
        })}
      </View>
    </ScrollView>
  );
}

function MiniMetric({ label, value }) {
  return (
    <View style={styles.miniMetric}>
      <Text style={styles.miniMetricLabel}>{label}</Text>
      <Text numberOfLines={2} style={styles.miniMetricValue}>{value}</Text>
    </View>
  );
}

function DiscoverControlPanel({ count, filter, onChangeFilter, onChangeSort, sort, t }) {
  const [activeMenu, setActiveMenu] = useState(null);
  const selectedFilter = routeFilterOptions.find((option) => option.value === filter) || routeFilterOptions[0];
  const selectedSort = routeSortOptions.find((option) => option.value === sort) || routeSortOptions[0];

  return (
    <>
      <View style={styles.filterPanel}>
        <View style={styles.filterHeader}>
          <View>
            <Text style={styles.filterTitle}>{t("discoverControlTitle")}</Text>
            <Text style={styles.filterMeta}>{t("discoverControlMeta", { count })}</Text>
          </View>
          <View style={styles.filterHeaderIcon}>
            <Globe2 color={colors.blue} size={19} />
          </View>
        </View>

        <View style={styles.filterDropdownStack}>
          <FilterDropdown
            Icon={selectedFilter.Icon}
            label={t("show")}
            onPress={() => setActiveMenu("filter")}
            value={t(selectedFilter.labelKey)}
          />
          <FilterDropdown
            Icon={selectedSort.Icon}
            label={t("sort")}
            onPress={() => setActiveMenu("sort")}
            value={t(selectedSort.labelKey)}
          />
        </View>
      </View>

      <OptionSheet
        onClose={() => setActiveMenu(null)}
        onSelect={(value) => {
          onChangeFilter(value);
          setActiveMenu(null);
        }}
        options={routeFilterOptions.map((option) => ({
          label: t(option.labelKey),
          value: option.value
        }))}
        selectedValue={filter}
        title={t("show")}
        visible={activeMenu === "filter"}
      />

      <OptionSheet
        onClose={() => setActiveMenu(null)}
        onSelect={(value) => {
          onChangeSort(value);
          setActiveMenu(null);
        }}
        options={routeSortOptions.map((option) => ({
          label: t(option.labelKey),
          value: option.value
        }))}
        selectedValue={sort}
        title={t("sort")}
        visible={activeMenu === "sort"}
      />
    </>
  );
}

function FilterDropdown({ Icon, label, onPress, value }) {
  return (
    <Pressable onPress={onPress} style={styles.filterDropdown}>
      <View style={styles.filterDropdownLeading}>
        <Text style={styles.filterDropdownLabel}>{label}</Text>
        <View style={styles.filterDropdownValueRow}>
          {!!Icon && (
            <View style={styles.filterDropdownIcon}>
              <Icon color={colors.blue} fill={Icon === Heart ? colors.blue : "transparent"} size={14} />
            </View>
          )}
          <Text numberOfLines={1} style={styles.filterDropdownValue}>{value}</Text>
        </View>
      </View>
      <ChevronDown color={colors.blue} size={18} />
    </Pressable>
  );
}

function FilterChip({ Icon, active, label, onPress }) {
  return (
    <Pressable onPress={onPress} style={[styles.filterChip, active && styles.filterChipActive]}>
      {!!Icon && (
        <View style={[styles.filterChipIcon, active && styles.filterChipIconActive]}>
          <Icon color={active ? colors.blue : colors.muted} fill={Icon === Heart && active ? colors.blue : "transparent"} size={13} />
        </View>
      )}
      <Text style={[styles.filterChipText, active && styles.filterChipTextActive]}>{label}</Text>
    </Pressable>
  );
}

function RouteComparePanel({ compareIds, destinationRatings, exchangeRates, onClear, selectedCurrency, t }) {
  const compareDestinations = compareIds.map(findDestination).filter(Boolean);
  return (
    <View style={styles.comparePanel}>
      <View style={styles.sectionHeader}>
        <View>
          <Text style={styles.sectionTitle}>{t("compareRoutes")}</Text>
          <Text style={styles.compareHint}>
            {compareDestinations.length
              ? t("selectedRoutes", { count: compareDestinations.length })
              : t("compareEmptyHint")}
          </Text>
        </View>
        {!!compareDestinations.length && (
          <Pressable onPress={onClear} style={styles.clearCompareButton}>
            <Text style={styles.clearCompareText}>{t("clearCompare")}</Text>
          </Pressable>
        )}
      </View>
      {!!compareDestinations.length && compareDestinations.map((destination) => {
        const travelInfo = getDestinationTravelInfo(destination, t);
        const estimate = getCompareEstimate(destination);
        return (
          <View key={destination.id} style={styles.compareCard}>
            <View style={styles.compareCardTop}>
              <View>
                <Text style={styles.compareCity}>{getDestinationLabel(destination, t)}</Text>
                <Text style={styles.compareCountry}>{translateBestFor(destination.bestFor, t)}</Text>
              </View>
              <Text style={styles.compareRating}>{getRatingText(destinationRatings[destination.id], t)}</Text>
            </View>
            <View style={styles.compareMetricGrid}>
              <MiniMetric label={t("estimatedTotal")} value={formatMoneyByCurrency(estimate.total, selectedCurrency, exchangeRates, t)} />
              <MiniMetric label={t("dailyAverage")} value={formatMoneyByCurrency(estimate.dailyTotal, selectedCurrency, exchangeRates, t)} />
              <MiniMetric label={t("visa")} value={travelInfo.visa} />
              <MiniMetric label={t("passport")} value={travelInfo.passport} />
            </View>
          </View>
        );
      })}
    </View>
  );
}

function RatesTicker({ exchangeRates, loading, onRefresh, selectedCurrency = "TRY", t }) {
  const rates = exchangeRates?.rates || {};
  const items = ["USD", "EUR", "GBP", "AED", "JPY", "TRY"].filter((code) => code !== selectedCurrency && (code === "TRY" || rates[code]));
  const tickerProgress = useRef(new Animated.Value(0)).current;
  const [tickerGroupWidth, setTickerGroupWidth] = useState(0);
  const tickerItems = items.length
    ? items.map((code) => ({
        id: code,
        label: `1 ${code}`,
        value: formatRateForCurrency(1, code, selectedCurrency, exchangeRates, t)
      }))
    : [{
        id: "fallback",
        label: loading ? t("loading") : "FX",
        value: loading ? "..." : t("offline")
      }];
  const tickerKey = tickerItems.map((item) => `${item.id}:${item.value}`).join("|");
  const tickerTranslateX = tickerProgress.interpolate({
    inputRange: [0, 1],
    outputRange: [0, -Math.max(tickerGroupWidth, 1)]
  });

  useEffect(() => {
    tickerProgress.stopAnimation();
    tickerProgress.setValue(0);
    if (!tickerGroupWidth) return undefined;
    const animation = Animated.loop(
      Animated.timing(tickerProgress, {
        duration: Math.max(12000, tickerGroupWidth * 28),
        easing: Easing.linear,
        toValue: 1,
        useNativeDriver: true
      })
    );
    animation.start();
    return () => animation.stop();
  }, [tickerGroupWidth, tickerKey, tickerProgress]);

  function renderTickerGroup(copyIndex) {
    return (
      <View
        collapsable={false}
        key={`rates-group-${copyIndex}`}
        onLayout={copyIndex === 0
          ? (event) => {
              const nextWidth = event.nativeEvent.layout.width;
              setTickerGroupWidth((currentWidth) => (Math.abs(currentWidth - nextWidth) < 1 ? currentWidth : nextWidth));
            }
          : undefined}
        style={styles.ratesTickerGroup}
      >
        {tickerItems.map((item, index) => (
          <View key={`${copyIndex}-${item.id}-${index}`} style={styles.ratesTickerItem}>
            <Text numberOfLines={1} style={styles.ratesTickerCode}>{item.label}</Text>
            <Text numberOfLines={1} style={styles.ratesTickerValue}>{item.value}</Text>
          </View>
        ))}
      </View>
    );
  }

  return (
    <View style={styles.ratesTicker}>
      <View style={styles.ratesTickerTitleWrap}>
        <DollarSign color={colors.mint} size={15} />
        <Text numberOfLines={1} style={styles.ratesTickerTitle}>{t("liveRates")}</Text>
      </View>
      <View style={styles.ratesTickerViewport}>
        <Animated.View style={[styles.ratesTickerTrack, { transform: [{ translateX: tickerTranslateX }] }]}>
          {[0, 1, 2].map(renderTickerGroup)}
        </Animated.View>
      </View>
      <Pressable onPress={onRefresh} style={styles.ratesTickerRefreshButton}>
        <RefreshCw color={colors.surface} size={14} />
      </Pressable>
    </View>
  );
}

function LegacyRatesTicker({ exchangeRates, loading, onRefresh, selectedCurrency = "TRY", t }) {
  const rates = exchangeRates?.rates || {};
  const items = ["USD", "EUR", "GBP", "AED", "JPY", "TRY"].filter((code) => code !== selectedCurrency && (code === "TRY" || rates[code]));
  const tickerProgress = useRef(new Animated.Value(0)).current;
  const [tickerContentWidth, setTickerContentWidth] = useState(0);
  const tickerSegments = items.length
    ? items.map((code) => `1 ${code} = ${formatRateForCurrency(1, code, selectedCurrency, exchangeRates, t)}`)
    : [`${loading ? t("loading") : "FX"} = ${loading ? "..." : t("offline")}`];
  const tickerText = tickerSegments.join("   •   ");
  const marqueeText = `${tickerText}   •   ${tickerText}   •   `;
  const tickerDistance = Math.max(tickerContentWidth / 2, 1);
  const tickerTranslateX = tickerProgress.interpolate({
    inputRange: [0, 1],
    outputRange: [0, -tickerDistance]
  });

  useEffect(() => {
    tickerProgress.stopAnimation();
    tickerProgress.setValue(0);
    if (!tickerContentWidth) return undefined;
    const animation = Animated.loop(
      Animated.timing(tickerProgress, {
        duration: Math.max(10000, tickerContentWidth * 18),
        easing: Easing.linear,
        toValue: 1,
        useNativeDriver: true
      })
    );
    animation.start();
    return () => animation.stop();
  }, [tickerContentWidth, tickerProgress, tickerText]);

  return (
    <View style={styles.ratesTicker}>
      <View style={styles.ratesTickerTitleWrap}>
        <DollarSign color={colors.mint} size={15} />
        <Text numberOfLines={1} style={styles.ratesTickerTitle}>{t("liveRates")}</Text>
      </View>
      <View style={styles.ratesTickerViewport}>
        <Animated.View
          onLayout={(event) => {
            const nextWidth = event.nativeEvent.layout.width;
            setTickerContentWidth((currentWidth) => (currentWidth === nextWidth ? currentWidth : nextWidth));
          }}
          style={[styles.ratesTickerTrack, { transform: [{ translateX: tickerTranslateX }] }]}
        >
          <Text numberOfLines={1} style={styles.ratesTickerText}>{marqueeText}</Text>
        </Animated.View>
      </View>
      <Pressable onPress={onRefresh} style={styles.ratesTickerRefreshButton}>
        <RefreshCw color={colors.surface} size={14} />
      </Pressable>
    </View>
  );
}

function DestinationCard({
  destination,
  isCompared,
  isFavorite,
  isSelected,
  onOpenDetail,
  onPress,
  onStartPlan,
  onToggleCompare,
  onToggleFavorite,
  ratingSummary,
  t
}) {
  const travelInfo = getDestinationTravelInfo(destination, t);
  const destinationLabel = getDestinationLabel(destination, t);
  const destinationTags = getDestinationTags(destination, t);
  const [imageFailed, setImageFailed] = useState(false);

  useEffect(() => {
    setImageFailed(false);
  }, [destination.id, destination.image]);

  return (
    <View style={[styles.destinationCard, isSelected && styles.destinationCardSelected]}>
      <Pressable onPress={onPress}>
        <ImageBackground
          imageStyle={styles.destinationImage}
          onError={() => setImageFailed(true)}
          source={getDestinationImageSource(destination, imageFailed)}
          style={styles.destinationMedia}
        >
          <View pointerEvents="none" style={styles.mediaShade} />
          <View style={styles.destinationTopRow}>
            <View style={styles.destinationPill}>
              <MapPin color={colors.blueDark} size={14} />
              <Text style={styles.destinationPillText}>{translateBestFor(destination.bestFor, t)}</Text>
            </View>
            <View style={styles.destinationTopActions}>
              <Pressable
                onPress={(event) => {
                  event.stopPropagation?.();
                  onToggleFavorite();
                }}
                style={styles.favoriteButton}
              >
                <Heart
                  color={isFavorite ? colors.coral : colors.surface}
                  fill={isFavorite ? colors.coral : "transparent"}
                  size={22}
                />
              </Pressable>
            </View>
          </View>
        </ImageBackground>
      </Pressable>
      <View style={styles.destinationCaption}>
        <Text numberOfLines={1} style={styles.destinationName}>{destinationLabel}</Text>
        <Text numberOfLines={2} style={styles.destinationSummary}>{getDestinationSummary(destination, t)}</Text>
      </View>
      <View style={styles.tagRow}>
        <View style={styles.tagList}>
          {destinationTags.map((tag) => (
            <View key={tag} style={styles.tag}>
              <Text style={styles.tagText}>{tag}</Text>
            </View>
          ))}
        </View>
        <View style={styles.tagRatingBadge}>
          <Star color={colors.amber} fill={ratingSummary?.count ? colors.amber : "transparent"} size={13} />
          <Text style={styles.tagRatingText}>{getRatingText(ratingSummary, t)}</Text>
        </View>
      </View>
      <View style={styles.travelInfoRow}>
        <TravelInfoChip label={t("visa")} value={travelInfo.visa} />
        <TravelInfoChip label={t("passport")} value={travelInfo.passport} />
      </View>
      <View style={styles.destinationActions}>
        <Pressable onPress={onOpenDetail} style={styles.detailButton}>
          <Text style={styles.detailButtonText}>{t("detail")}</Text>
          <ChevronRight color={colors.blue} size={17} />
        </Pressable>
        <Pressable onPress={onToggleCompare} style={[styles.compareSmallButton, isCompared && styles.compareSmallButtonActive]}>
          <Text style={[styles.compareSmallButtonText, isCompared && styles.compareSmallButtonTextActive]}>{t("compare")}</Text>
        </Pressable>
        <Pressable onPress={onStartPlan} style={styles.planButtonSmall}>
          <Wallet color={colors.surface} size={16} />
          <Text style={styles.planButtonSmallText}>{t("planIt")}</Text>
        </Pressable>
      </View>
    </View>
  );
}

function TravelInfoChip({ Icon, isRating = false, label, value }) {
  return (
    <View style={styles.travelInfoChip}>
      <View style={styles.travelInfoLabelRow}>
        {!!Icon && <Icon color={colors.amber} fill={isRating ? colors.amber : "transparent"} size={12} />}
        <Text style={styles.travelInfoLabel}>{label}</Text>
      </View>
      <Text numberOfLines={1} style={styles.travelInfoValue}>{value}</Text>
    </View>
  );
}

function DestinationDetailScreen({
  currentUser,
  destination,
  onBack,
  onReviewsChanged,
  onStartPlan,
  reviewSummary,
  t,
  userProfile
}) {
  const detail = getDestinationDetail(destination, t);
  const travelInfo = getDestinationTravelInfo(destination, t);
  const destinationLabel = getDestinationLabel(destination, t);
  const destinationTags = getDestinationTags(destination, t);
  const [imageFailed, setImageFailed] = useState(false);
  const [reviews, setReviews] = useState([]);
  const [reviewText, setReviewText] = useState("");
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewsLoading, setReviewsLoading] = useState(false);
  const availableTransport = Object.entries(transports)
    .filter(([value]) => destination.transport[value] > 0)
    .map(([value]) => t(value))
    .join(", ");
  const dailyEconomy = destination.daily.economy + destination.local + destination.extra;
  const dailyStandard = destination.daily.standard + destination.local + destination.extra;
  const dailyPremium = destination.daily.premium + destination.local + destination.extra;
  const liveReviewSummary = reviews.length
    ? {
        count: reviews.length,
        average: reviews.reduce((total, review) => total + Number(review.rating || 0), 0) / reviews.length
      }
    : reviewSummary;

  useEffect(() => {
    refreshReviews();
  }, [destination.id]);

  useEffect(() => {
    setImageFailed(false);
  }, [destination.id, destination.image]);

  async function refreshReviews() {
    setReviewsLoading(true);
    try {
      setReviews(await loadDestinationReviews(destination.id));
    } catch (error) {
      setReviews([]);
    } finally {
      setReviewsLoading(false);
    }
  }

  async function submitReview() {
    if (!currentUser) {
      Alert.alert(t("loginRequired"), t("loginForReview"));
      return;
    }
    if (reviewText.trim().length < 3) {
      Alert.alert(t("reviewShortTitle"), t("reviewShortText"));
      return;
    }
    try {
      await createDestinationReview({
        destinationId: destination.id,
        rating: reviewRating,
        text: reviewText,
        user: currentUser,
        userProfile
      });
      setReviewText("");
      setReviewRating(5);
      await refreshReviews();
      onReviewsChanged?.();
      Alert.alert(t("reviewAddedTitle"), t("reviewAddedText"));
    } catch (error) {
      Alert.alert(t("reviewFailedTitle"), error.message || t("retry"));
    }
  }

  return (
    <ScrollView contentContainerStyle={styles.detailScrollContent} showsVerticalScrollIndicator={false}>
      <View style={styles.detailTopBar}>
        <Pressable onPress={onBack} style={styles.detailBackButton}>
          <ChevronRight color={colors.blue} size={18} style={styles.detailBackIcon} />
          <Text style={styles.detailBackText}>{t("back")}</Text>
        </Pressable>
        <Text numberOfLines={1} style={styles.detailTopBarTitle}>
          {destinationLabel}
        </Text>
      </View>

      <View style={styles.detailHero}>
        <ImageBackground
          imageStyle={styles.detailHeroImage}
          onError={() => setImageFailed(true)}
          source={getDestinationImageSource(destination, imageFailed)}
          style={styles.detailHeroMedia}
        >
          <View pointerEvents="none" style={styles.detailHeroShade} />
          <View style={styles.detailHeroCopy}>
            <Text style={styles.detailEyebrow}>{translateBestFor(destination.bestFor, t)}</Text>
            <Text style={styles.detailTitle}>{destinationLabel}</Text>
            <Text style={styles.detailSummary}>{getDestinationSummary(destination, t)}</Text>
          </View>
        </ImageBackground>
      </View>

      <View style={styles.detailMetricGrid}>
        <DetailMetric Icon={Plane} label={t("transport")} value={availableTransport} />
        <DetailMetric Icon={MapPin} label={t("currency")} value={destination.currency} />
        <DetailMetric Icon={Star} label={t("rating")} value={getRatingText(liveReviewSummary, t)} />
        <DetailMetric Icon={MessageCircle} label={t("comments")} value={t("ratingCount", { count: liveReviewSummary?.count || 0 })} />
        <DetailMetric Icon={Globe2} label={t("visa")} value={travelInfo.visa} />
        <DetailMetric Icon={Bookmark} label={t("passport")} value={travelInfo.passport} />
      </View>

      <View style={styles.travelNotice}>
        <Text style={styles.travelNoticeTitle}>{t("visaPassport")}</Text>
        <Text style={styles.travelNoticeText}>
          {travelInfo.region} - {t("officialCheckHint")}
        </Text>
      </View>

      <View style={styles.detailPanel}>
        <Text style={styles.detailSectionTitle}>{t("whyGo")}</Text>
        {detail.highlights.map((highlight) => (
          <View key={highlight} style={styles.detailBulletRow}>
            <View style={styles.detailBulletDot} />
            <Text style={styles.detailBulletText}>{highlight}</Text>
          </View>
        ))}
      </View>

      <View style={styles.detailPanel}>
        <Text style={styles.detailSectionTitle}>{t("practicalPlan")}</Text>
        {detail.plan.map((item) => (
          <View key={item.label} style={styles.detailPlanRow}>
            <View style={styles.detailPlanIcon}>
              <Route color={colors.blue} size={17} />
            </View>
            <View style={styles.detailPlanCopy}>
              <Text style={styles.detailPlanLabel}>{item.label}</Text>
              <Text style={styles.detailPlanText}>{item.text}</Text>
            </View>
          </View>
        ))}
      </View>

      <View style={styles.detailPanel}>
        <Text style={styles.detailSectionTitle}>{t("budgetTips")}</Text>
        <CostRow label={t("economyDailyTotal")} value={formatTry(dailyEconomy)} />
        <CostRow label={t("standardDailyTotal")} value={formatTry(dailyStandard)} />
        <CostRow label={t("premiumDailyTotal")} value={formatTry(dailyPremium)} />
        <CostRow label={t("localTransport")} value={formatTry(destination.local)} />
        <CostRow label={t("extraActivity")} value={formatTry(destination.extra)} />
        <CostRow label={t("budgetFormula")} value={t("budgetFormulaText")} />
      </View>

      <View style={styles.detailTagRow}>
        {destinationTags.map((tag) => (
          <View key={tag} style={styles.tag}>
            <Text style={styles.tagText}>{tag}</Text>
          </View>
        ))}
      </View>

      <View style={styles.detailPanel}>
        <View style={styles.reviewHeader}>
          <Text style={styles.detailSectionTitle}>{t("travelerReviews")}</Text>
          <Pressable onPress={refreshReviews} style={styles.ratesRefreshButton}>
            <RefreshCw color={colors.blue} size={16} />
          </Pressable>
        </View>
        <View style={styles.ratingRow}>
          {[1, 2, 3, 4, 5].map((rating) => (
            <Pressable
              key={rating}
              onPress={() => setReviewRating(rating)}
              style={[styles.ratingPill, reviewRating === rating && styles.ratingPillActive]}
            >
              <Text style={[styles.ratingPillText, reviewRating === rating && styles.ratingPillTextActive]}>
                {rating}
              </Text>
            </Pressable>
          ))}
        </View>
        <TextInput
          multiline
          onChangeText={setReviewText}
          placeholder={currentUser ? t("reviewPlaceholder") : t("loginForReview")}
          placeholderTextColor={colors.muted}
          style={[styles.input, styles.textArea]}
          value={reviewText}
        />
        <Pressable onPress={submitReview} style={[styles.primaryButton, !currentUser && styles.buttonDisabled]}>
          <MessageCircle color={colors.surface} size={18} />
          <Text style={styles.primaryButtonText}>{currentUser ? t("writeReview") : t("loginRequired")}</Text>
        </Pressable>
        {reviewsLoading && <Text style={styles.profileModalHint}>{t("reviewsLoading")}</Text>}
        {!reviewsLoading && !reviews.length && (
          <Text style={styles.profileModalHint}>{t("noReviews")}</Text>
        )}
        {reviews.map((review) => (
          <View key={review.id} style={styles.reviewCard}>
            <View style={styles.reviewTopRow}>
              <Text style={styles.reviewAuthor}>{review.userName || t("traveler")}</Text>
              <Text style={styles.reviewRating}>{Number(review.rating || 0)}/5</Text>
            </View>
            <Text style={styles.reviewText}>{review.text}</Text>
          </View>
        ))}
      </View>

      <Pressable onPress={onStartPlan} style={styles.detailPrimaryButton}>
        <Wallet color={colors.surface} size={18} />
        <Text style={styles.primaryButtonText}>{t("startPlanWithCity")}</Text>
      </Pressable>
    </ScrollView>
  );
}

function DetailMetric({ Icon, label, value }) {
  return (
    <View style={styles.detailMetricCard}>
      <Icon color={colors.blue} size={18} />
      <Text style={styles.detailMetricLabel}>{label}</Text>
      <Text numberOfLines={2} style={styles.detailMetricValue}>{value}</Text>
    </View>
  );
}

function getDestinationDetail(destination, t = createTranslator("tr")) {
  const language = getLanguage(t);
  const city = translateCity(destination.city, t);
  if (language !== "tr") {
    const tags = getDestinationTags(destination, t).join(", ");
    if (language === "de") {
      return {
        highlights: [
          `${city} passt gut zu ${tags} und laesst sich als kompakte Route planen.`,
          "Transport, Unterkunft und Tagesausgaben koennen in einem Budget zusammengefasst werden.",
          "Nutze Bewertung, Visa-Info und Reisetyp, um schnell eine passende Route zu bauen."
        ],
        plan: [
          { label: t("aiDayLabel", { count: 1 }), text: "Ankommen, zentrale Umgebung erkunden und Unterkunftsviertel kennenlernen." },
          { label: t("aiDayLabel", { count: 2 }), text: `Hauptstopps mit Fokus auf ${tags} und lokale Essenspausen.` },
          { label: t("aiDayLabel", { count: 3 }), text: "Freie Entdeckung, Einkauf oder ruhiger Abschluss vor der Rueckreise." }
        ]
      };
    }
    return {
      highlights: [
        `${city} works well for ${tags} and can be planned as a compact route.`,
        "Transport, stay and daily spending can be estimated in one budget.",
        "Use rating, visa info and travel style to quickly shape the right route."
      ],
      plan: [
        { label: t("aiDayLabel", { count: 1 }), text: "Arrive, explore the central area and settle into your stay." },
        { label: t("aiDayLabel", { count: 2 }), text: `Main stops focused on ${tags}, with local food breaks.` },
        { label: t("aiDayLabel", { count: 3 }), text: "Free discovery, shopping or a relaxed final route before return." }
      ]
    };
  }
  const details = {
    "paris-fransa": {
      highlights: [
        "Louvre, Orsay ve mahalle kafeleriyle kultur odakli gunler kolay kurulur.",
        "Sehir merkezi yuruyerek gezilebilir; metro ile uzak noktalar hizli baglanir.",
        "Ilk Avrupa tatili icin romantik ama pratik bir rota sunar."
      ],
      plan: [
        { label: "1. gun", text: "Seine kiyisi, Notre-Dame cevresi ve Latin Quarter yuruyusu." },
        { label: "2. gun", text: "Louvre veya Orsay, ardindan Montmartre ve gun batimi." },
        { label: "3. gun", text: "Eyfel cevresi, lokal kafe molalari ve alisveris sokaklari." }
      ]
    },
    "tokyo-japonya": {
      highlights: [
        "Metro agi cok guclu; farkli mahalleleri tek gunde rahat baglarsin.",
        "Yemek, teknoloji ve geleneksel tapinak deneyimi ayni planda bulusur.",
        "Uzak rota oldugu icin 5-7 gunluk planlarda daha verimli olur."
      ],
      plan: [
        { label: "1. gun", text: "Shibuya, Harajuku ve akilli ulasim karti ile sehre alisma." },
        { label: "2. gun", text: "Asakusa tapinaklari, Ueno parklari ve yerel yemek duraklari." },
        { label: "3. gun", text: "Akihabara, Ginza veya Odaiba ile teknoloji ve alisveris." }
      ]
    },
    "roma-italya": {
      highlights: [
        "Tarihi alanlar birbirine yakin; kisa tatilde bile dolu bir rota cikar.",
        "Yemek molalari planin dogal parcasi olur, ekstra transfer ihtiyaci azdir.",
        "Muze ve meydan dengesiyle ilk Italya seyahati icin guvenli secimdir."
      ],
      plan: [
        { label: "1. gun", text: "Colosseum, Forum ve tarihi merkez yuruyusu." },
        { label: "2. gun", text: "Vatikan, Trastevere ve klasik Roma aksam yemegi." },
        { label: "3. gun", text: "Trevi, Pantheon, Ispanyol Merdivenleri ve serbest kesif." }
      ]
    },
    "dubai-bae": {
      highlights: [
        "Kisa surede modern sehir, plaj ve alisveris deneyimi birlestirilebilir.",
        "Ulasim maliyeti net, konaklama tarzi butceyi en cok etkileyen kalemdir.",
        "Konforlu hafta sonu veya ilk yurt disi kacamaklari icin pratik bir rota."
      ],
      plan: [
        { label: "1. gun", text: "Downtown, Burj Khalifa cevresi ve Dubai Mall." },
        { label: "2. gun", text: "Marina, JBR sahili ve gun batimi rotasi." },
        { label: "3. gun", text: "Eski Dubai, souk bolgesi veya col deneyimi." }
      ]
    },
    "kapadokya-turkiye": {
      highlights: [
        "Balon, vadiler ve gun dogumu deneyimiyle fotograf odakli guclu rota.",
        "Yerli seyahat oldugu icin ulasim alternatifleri ve toplam butce esnektir.",
        "Butik oteller ve vadiler kisa hafta sonunu bile ozel hissettirir."
      ],
      plan: [
        { label: "1. gun", text: "Goreme, Uchisar ve gun batimi seyir noktasi." },
        { label: "2. gun", text: "Balon izleme, vadiler ve acik hava muzesi." },
        { label: "3. gun", text: "Avanos, yerel atolyeler ve sakin kahvalti." }
      ]
    },
    "amsterdam-hollanda": {
      highlights: [
        "Kompakt sehir yapisi sayesinde bisiklet ve yuruyusle rahat kesfedilir.",
        "Kanallar, muzeler ve sakin mahalleler dengeli bir Avrupa deneyimi verir.",
        "Kisa kacamakta bile keyifli ama pahali olmayan alternatifler bulunabilir."
      ],
      plan: [
        { label: "1. gun", text: "Kanal cevresi, Jordaan ve merkez yuruyusu." },
        { label: "2. gun", text: "Rijksmuseum veya Van Gogh, ardindan Vondelpark." },
        { label: "3. gun", text: "Bisiklet rotasi, pazarlar ve sakin kafe molalari." }
      ]
    }
  };

  return details[destination.id] || {
    highlights: [
      "Sehir profili butce ve rota secimi icin dengeli bir baslangic sunar.",
      "Ulasim, konaklama ve gunluk harcamalar tek planda hesaplanabilir.",
      "Etiketleri ve maliyetleri kullanarak hizli bir rota cikarabilirsin."
    ],
    plan: [
      { label: "1. gun", text: "Sehre alisma ve merkez bolge kesfi." },
      { label: "2. gun", text: "Ana aktiviteler ve yerel lezzet duraklari." },
      { label: "3. gun", text: "Serbest kesif ve donus oncesi kisa rota." }
    ]
  };
}

function generateSmartItinerary({ destination, estimate, transport, travelStyle, t }) {
  const detail = getDestinationDetail(destination, t);
  const language = getLanguage(t);
  const city = translateCity(destination.city, t);
  const styleLabel = getTravelStyleLabel(travelStyle, t).toLowerCase();
  const transportLabel = getTransportLabel(transport, t).toLowerCase();
  const basePlan = detail.plan.length ? detail.plan : [{ text: getDestinationSummary(destination, t) }];
  const tags = getDestinationTags(destination, t).join(", ");
  const days = Array.from({ length: estimate.days }, (_, index) => {
    const base = basePlan[index % basePlan.length];
    const dayNumber = index + 1;
    const isFirstDay = index === 0;
    const isLastDay = index === estimate.days - 1;
    return {
      id: `${destination.id}-ai-${dayNumber}`,
      title: t("aiDayLabel", { count: dayNumber }),
      tempo: isFirstDay || isLastDay
        ? language === "de" ? "Leicht" : language === "en" ? "Light" : "Rahat"
        : language === "de" ? "Mittel" : language === "en" ? "Balanced" : "Dengeli",
      spend: formatTry(Math.round((estimate.dailyTotal || 0) * (isFirstDay || isLastDay ? 0.85 : 1.05))),
      morning: isFirstDay
        ? language === "de"
          ? `${city} Zentrum kennenlernen, Unterkunftsviertel und nahe Umgebung erkunden.`
          : language === "en"
            ? `Get oriented in central ${city}, your stay area and nearby streets.`
            : `${city} merkezine alisma, konaklama bolgesi ve yakin cevre kesfi.`
        : base.text,
      afternoon: language === "de"
        ? `Hauptstopps mit Fokus auf ${tags} und lokale Essenspause.`
        : language === "en"
          ? `Main stops focused on ${tags}, with a local food break.`
          : `${tags} odakli ana duraklar ve yerel yemek molasi.`,
      evening: isLastDay
        ? language === "de"
          ? "Ruhiger Spaziergang, Souvenir/Einkauf und fruehe Transfer-Vorbereitung."
          : language === "en"
            ? "Calm walk, souvenir/shopping time and early transfer prep before return."
            : "Donus oncesi sakin yuruyus, hediyelik/alisveris ve erken transfer hazirligi."
        : language === "de"
          ? "Sonnenuntergang, entspanntes Abendessen und kurze Vorbereitung fuer morgen."
          : language === "en"
            ? "Sunset spot, relaxed dinner and a short prep for the next day."
            : "Gun batimi noktasi, rahat aksam yemegi ve ertesi gun icin kisa hazirlik."
    };
  });

  return {
    summary: language === "de"
      ? `${estimate.days}-taegige ${styleLabel}-Route fuer ${city}. Transport: ${transportLabel}.`
      : language === "en"
        ? `${estimate.days}-day ${styleLabel} route for ${city}. Transport: ${transportLabel}.`
        : `${city} icin ${estimate.days} gunluk ${styleLabel} rota. Ulasim tercihi: ${transportLabel}.`,
    days,
    tips: [
      language === "de"
        ? `${t("aiBudgetNote")}: Nutze ${formatTry(estimate.dailyTotal)} als Tagesrahmen und lasse 10% Puffer fuer beliebte Aktivitaeten.`
        : language === "en"
          ? `${t("aiBudgetNote")}: Use ${formatTry(estimate.dailyTotal)} as the daily frame and leave 10% buffer for popular activities.`
          : `${t("aiBudgetNote")}: ${formatTry(estimate.dailyTotal)} gunluk ortalamayi ana sinir kabul et; populer aktiviteler icin %10 pay birak.`,
      language === "de"
        ? `${t("aiTransportNote")}: Plane Ankunft und Rueckreise mit ${transportLabel} so, dass erster und letzter Tag leichter bleiben.`
        : language === "en"
          ? `${t("aiTransportNote")}: Plan arrival and return with ${transportLabel} so first and last days stay lighter.`
          : `${t("aiTransportNote")}: ${transportLabel} ile varis/donus saatlerini ilk ve son gunu daha hafif planlayacak sekilde ayarla.`
    ]
  };
}

function PlanScreen({
  days,
  destination,
  endDate,
  estimate,
  estimateLoading,
  exchangeRates,
  hasLiveEstimate,
  onCalculateEstimate,
  onChangeOriginCity,
  onChangeEndDate,
  onChangeStartDate,
  onSavePlan,
  onSelectDestination,
  onSelectStyle,
  onSelectTransport,
  originCity,
  selectedCurrency,
  startDate,
  t,
  travelStyle,
  transport
}) {
  const routeReady = Boolean(destination && estimate);
  const dateRange = routeReady
    ? formatLocalizedDateRange(estimate.startDate, estimate.endDate, t)
    : formatLocalizedDateRange(startDate, endDate, t);
  const [menuType, setMenuType] = useState(null);
  const [calendarType, setCalendarType] = useState(null);
  const [aiPlan, setAiPlan] = useState(null);
  const destinationValue = destination ? getDestinationLabel(destination, t) : "";
  const maxBreakdown = Math.max(
    estimate?.transportCost || 0,
    estimate?.stayTotal || 0,
    estimate?.foodTotal || 0,
    estimate?.localTotal || 0,
    estimate?.extraTotal || 0,
    1
  );
  const formatEstimateMoney = (value) => formatMoneyByCurrency(value, selectedCurrency, exchangeRates, t);

  useEffect(() => {
    setAiPlan(null);
  }, [destination?.id, estimate?.days, estimate?.startDate, estimate?.endDate, travelStyle, transport]);

  function handleGenerateAiPlan() {
    if (!routeReady) {
      Alert.alert(t("missingInfo"), t("routeMissingText"));
      return;
    }
    Haptics.selectionAsync();
    setAiPlan(generateSmartItinerary({ destination, estimate, transport, travelStyle, t }));
  }

  return (
    <>
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>{t("routeSelection")}</Text>
          <Text style={styles.sectionMeta}>{t("daysShort", { count: estimate?.days || days })}</Text>
        </View>

        <View style={styles.toolPanel}>
          <View style={styles.routeInputs}>
            <TextEntryField
              label={t("from")}
              onChangeText={onChangeOriginCity}
              placeholder={t("enterCity")}
              value={originCity}
            />
            <SelectField
              label={t("to")}
              value={destinationValue || t("chooseCity")}
              onPress={() => setMenuType("destination")}
            />
          </View>

          <View style={styles.routeInputs}>
            <SelectField
              Icon={CalendarDays}
              label={t("startDate")}
              value={formatLocalizedIsoDate(startDate, t)}
              onPress={() => setCalendarType("start")}
            />
            <SelectField
              Icon={CalendarDays}
              label={t("endDate")}
              value={formatLocalizedIsoDate(endDate, t)}
              onPress={() => setCalendarType("end")}
            />
          </View>

          <View style={styles.durationBand}>
            <CalendarDays color={colors.teal} size={20} />
            <View>
              <Text style={styles.durationLabel}>{t("travelDuration")}</Text>
              <Text style={styles.durationValue}>{dateRange} - {t("daysShort", { count: estimate?.days || days })}</Text>
            </View>
          </View>

          <Text style={styles.label}>{t("travelStyle")}</Text>
          <SegmentedControl
            activeValue={travelStyle}
            options={Object.entries(travelStyles).map(([value, item]) => ({
              value,
              label: getTravelStyleLabel(value, t)
            }))}
            onChange={onSelectStyle}
          />

          {!!destination && (
            <>
              <Text style={styles.label}>{t("transport")}</Text>
              <SegmentedControl
                activeValue={transport}
                options={Object.entries(transports)
                  .filter(([value]) => destination.transport[value] > 0)
                  .map(([value]) => ({ value, label: getTransportLabel(value, t) }))}
                onChange={onSelectTransport}
              />
            </>
          )}

          <Pressable
            disabled={estimateLoading}
            onPress={onCalculateEstimate}
            style={[styles.primaryButton, estimateLoading && styles.buttonDisabled]}
          >
            {estimateLoading ? (
              <CalculatingDots color={colors.surface} />
            ) : (
              <Wallet color={colors.surface} size={18} />
            )}
            <Text style={styles.primaryButtonText}>
              {estimateLoading ? t("calculatingLivePrices") : t("calculateCost")}
            </Text>
          </Pressable>
        </View>

        <View style={styles.aiPlannerPanel}>
          <View style={styles.aiPlannerHeader}>
            <View style={styles.aiPlannerIcon}>
              <Sparkles color={colors.surface} size={20} />
            </View>
            <View style={styles.aiPlannerCopy}>
              <Text style={styles.aiPlannerTitle}>{t("aiPlannerTitle")}</Text>
              <Text style={styles.aiPlannerText}>{t("aiPlannerText")}</Text>
            </View>
          </View>
          <Pressable onPress={handleGenerateAiPlan} style={styles.secondaryButton}>
            <Sparkles color={colors.coral} size={17} />
            <Text style={styles.secondaryButtonText}>
              {aiPlan ? t("regenerateAiPlan") : t("generateAiPlan")}
            </Text>
          </Pressable>
          {!!aiPlan && (
            <View style={styles.aiPlanResult}>
              <Text style={styles.aiPlanSummary}>{aiPlan.summary}</Text>
              {aiPlan.days.map((day) => (
                <View key={day.id} style={styles.aiDayCard}>
                  <Text style={styles.aiDayTitle}>{day.title}</Text>
                  <View style={styles.aiDayMetaRow}>
                    <Text style={styles.aiDayMetaPill}>{t("aiTempo")}: {day.tempo}</Text>
                    <Text style={styles.aiDayMetaPill}>{t("aiEstimatedSpend")}: {day.spend}</Text>
                  </View>
                  <Text style={styles.aiDayText}>{t("aiMorning")}: {day.morning}</Text>
                  <Text style={styles.aiDayText}>{t("aiAfternoon")}: {day.afternoon}</Text>
                  <Text style={styles.aiDayText}>{t("aiEvening")}: {day.evening}</Text>
                </View>
              ))}
              {aiPlan.tips.map((tip) => (
                <Text key={tip} style={styles.aiPlanTip}>{tip}</Text>
              ))}
            </View>
          )}
        </View>

        <View style={styles.estimatePanel}>
          <View style={styles.estimateHeader}>
            <View>
              <Text style={styles.estimateCity}>
                {destinationValue || t("chooseCity")}
              </Text>
              <Text style={styles.estimateSubtitle}>
                {routeReady ? `${estimate.originCity} - ${translateCity(destination.city, t)}` : t("routeMissingText")}
              </Text>
            </View>
            <Plane color={colors.blue} size={24} />
          </View>

          {estimateLoading ? (
            <CalculationAnimation />
          ) : hasLiveEstimate ? (
            <View style={styles.totalBand}>
              <Text style={styles.totalLabel}>{t("liveTotal")}</Text>
              <Text style={styles.totalValue}>{formatEstimateMoney(estimate.total)}</Text>
              {selectedCurrency !== "TRY" && (
                <Text style={styles.totalHint}>{t("tryEquivalent", { value: formatTry(estimate.total) })}</Text>
              )}
              <Text style={styles.totalHint}>
                {t("liveSourceHint")}
              </Text>
            </View>
          ) : (
            <View style={styles.emptyEstimateBand}>
              <Wallet color={colors.blue} size={26} />
              <Text style={styles.emptyEstimateTitle}>{t("estimateNotCalculated")}</Text>
              <Text style={styles.emptyEstimateText}>
                {t("estimateNotCalculatedText")}
              </Text>
            </View>
          )}

          {!!routeReady && (
            <>
              <CostRow label={t("from")} value={estimate.originCity} />
              <CostRow label={t("to")} value={destinationValue} />
              <CostRow label={t("startDate")} value={formatLocalizedIsoDate(estimate.startDate, t)} />
              <CostRow label={t("endDate")} value={formatLocalizedIsoDate(estimate.endDate, t)} />
              <CostRow label={t("travelDuration")} value={t("daysShort", { count: estimate.days })} />
              <CostRow
                label={t("routeStyleTransport")}
                value={`${getTravelStyleLabel(travelStyle, t)} - ${getTransportLabel(transport, t)}`}
              />
            </>
          )}
          {!!hasLiveEstimate && (
            <>
              <CostRow label={t("transport")} value={formatEstimateMoney(estimate.transportCost)} />
              <CostRow label={t("dailyAverage")} value={formatEstimateMoney(estimate.dailyTotal)} />
            </>
          )}

          {!!hasLiveEstimate && (
            <View style={styles.breakdownPanel}>
              <BreakdownRow label={t("transport")} value={estimate.transportCost} maxValue={maxBreakdown} formatMoney={formatEstimateMoney} />
              <BreakdownRow label={t("stay")} value={estimate.stayTotal} maxValue={maxBreakdown} formatMoney={formatEstimateMoney} />
              <BreakdownRow label={t("food")} value={estimate.foodTotal} maxValue={maxBreakdown} formatMoney={formatEstimateMoney} />
              <BreakdownRow label={t("localTransport")} value={estimate.localTotal} maxValue={maxBreakdown} formatMoney={formatEstimateMoney} />
              <BreakdownRow label={t("extraActivity")} value={estimate.extraTotal} maxValue={maxBreakdown} formatMoney={formatEstimateMoney} />
            </View>
          )}

          {!!estimate?.sources?.length && (
            <View style={styles.sourcePanel}>
              {estimate.sources.map((source) => (
                <View key={source.label} style={styles.sourceRow}>
                  <View
                    style={[
                      styles.sourceDot,
                      source.status === "live" ? styles.sourceDotLive : styles.sourceDotFallback
                    ]}
                  />
                  <Text style={styles.sourceText}>
                    {source.label}: {source.text}
                  </Text>
                </View>
              ))}
            </View>
          )}

          <Pressable
            disabled={!hasLiveEstimate || estimateLoading}
            style={[styles.primaryButton, (!hasLiveEstimate || estimateLoading) && styles.buttonDisabled]}
            onPress={onSavePlan}
          >
            <Save color={colors.surface} size={18} />
            <Text style={styles.primaryButtonText}>
              {hasLiveEstimate ? t("savePlan") : t("saveAfterCalculate")}
            </Text>
          </Pressable>
        </View>
      </ScrollView>

      <OptionSheet
        title={t("to")}
        visible={Boolean(menuType)}
        options={destinations.map((item) => ({
          label: getDestinationLabel(item, t),
          value: item.id
        }))}
        selectedValue={destination?.id || ""}
        onClose={() => setMenuType(null)}
        onSelect={(value) => {
          onSelectDestination(value);
          setMenuType(null);
        }}
      />

      <CalendarPicker
        title={calendarType === "start" ? t("startDate") : t("endDate")}
        t={t}
        visible={Boolean(calendarType)}
        value={calendarType === "start" ? startDate : endDate}
        minDate={calendarType === "end" ? startDate : undefined}
        onClose={() => setCalendarType(null)}
        onSelect={(value) => {
          if (calendarType === "start") {
            onChangeStartDate(value);
          } else {
            onChangeEndDate(value);
          }
          setCalendarType(null);
        }}
      />
    </>
  );
}

function SelectField({ Icon = ChevronDown, label, onPress, value }) {
  return (
    <View style={styles.fieldGroup}>
      <Text style={styles.label}>{label}</Text>
      <Pressable onPress={onPress} style={styles.selectField}>
        <Text numberOfLines={1} style={styles.selectFieldText}>{value}</Text>
        <Icon color={colors.blue} size={18} />
      </Pressable>
    </View>
  );
}

function CalculatingDots({ color }) {
  const pulse = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(pulse, {
          duration: 520,
          easing: Easing.out(Easing.quad),
          toValue: 1,
          useNativeDriver: true
        }),
        Animated.timing(pulse, {
          duration: 520,
          easing: Easing.in(Easing.quad),
          toValue: 0,
          useNativeDriver: true
        })
      ])
    );
    loop.start();
    return () => loop.stop();
  }, [pulse]);

  const scale = pulse.interpolate({
    inputRange: [0, 1],
    outputRange: [0.72, 1.18]
  });

  return (
    <View style={styles.calcDots}>
      {[0, 1, 2].map((item) => (
        <Animated.View
          key={item}
          style={[
            styles.calcDot,
            {
              backgroundColor: color,
              opacity: item === 1 ? 0.82 : 0.56,
              transform: [{ scale }]
            }
          ]}
        />
      ))}
    </View>
  );
}

function CalculationAnimation() {
  const spin = useRef(new Animated.Value(0)).current;
  const pulse = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const spinLoop = Animated.loop(
      Animated.timing(spin, {
        duration: 1250,
        easing: Easing.linear,
        toValue: 1,
        useNativeDriver: true
      })
    );
    const pulseLoop = Animated.loop(
      Animated.sequence([
        Animated.timing(pulse, {
          duration: 700,
          easing: Easing.out(Easing.quad),
          toValue: 1,
          useNativeDriver: true
        }),
        Animated.timing(pulse, {
          duration: 700,
          easing: Easing.in(Easing.quad),
          toValue: 0,
          useNativeDriver: true
        })
      ])
    );
    spinLoop.start();
    pulseLoop.start();
    return () => {
      spinLoop.stop();
      pulseLoop.stop();
    };
  }, [pulse, spin]);

  const rotate = spin.interpolate({
    inputRange: [0, 1],
    outputRange: ["0deg", "360deg"]
  });
  const scale = pulse.interpolate({
    inputRange: [0, 1],
    outputRange: [0.92, 1.05]
  });

  return (
    <View style={styles.calcPanel}>
      <View style={styles.calcOrbWrap}>
        <Animated.View style={[styles.calcRing, { transform: [{ rotate }] }]} />
        <Animated.View style={[styles.calcOrb, { transform: [{ scale }] }]}>
          <Wallet color={colors.blue} size={26} />
        </Animated.View>
      </View>
      <View style={styles.calcCopy}>
        <Text style={styles.calcTitle}>Gercek fiyatlar hesaplaniyor</Text>
        <Text style={styles.calcText}>Ucus, otel, kur ve sehir ici giderler canli kaynaklardan kontrol ediliyor.</Text>
      </View>
      <View style={styles.calcStepRow}>
        {["Ucus", "Otel", "Kur", "Gider"].map((step) => (
          <View key={step} style={styles.calcStep}>
            <Text style={styles.calcStepText}>{step}</Text>
          </View>
        ))}
      </View>
    </View>
  );
}

function TextEntryField({ label, onChangeText, placeholder, value }) {
  return (
    <View style={styles.fieldGroup}>
      <Text style={styles.label}>{label}</Text>
      <TextInput
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={colors.muted}
        style={styles.routeTextInput}
        value={value}
      />
    </View>
  );
}

function OptionSheet({ onClose, onSelect, options, selectedValue, title, visible }) {
  return (
    <Modal animationType="fade" transparent visible={visible} onRequestClose={onClose}>
      <Pressable style={styles.modalBackdrop} onPress={onClose}>
        <Pressable style={styles.sheet} onPress={() => {}}>
          <Text style={styles.sheetTitle}>{title}</Text>
          <ScrollView style={styles.optionScroll} showsVerticalScrollIndicator>
            {options.map((option) => {
              const isSelected = option.value === selectedValue;
              return (
                <Pressable
                  key={option.value}
                  onPress={() => onSelect(option.value)}
                  style={[styles.optionRow, isSelected && styles.optionRowActive]}
                >
                  <Text style={[styles.optionText, isSelected && styles.optionTextActive]}>
                    {option.label}
                  </Text>
                </Pressable>
              );
            })}
          </ScrollView>
        </Pressable>
      </Pressable>
    </Modal>
  );
}

function CalendarPicker({ minDate, onClose, onSelect, t, title, value, visible }) {
  const [visibleMonth, setVisibleMonth] = useState(() => getMonthStart(value));
  const days = getCalendarCells(visibleMonth);
  const language = getLanguage(t);
  const weekDays = weekDaysByLanguage[language] || weekDaysByLanguage.tr;
  const calendarMonths = calendarMonthsByLanguage[language] || calendarMonthsByLanguage.tr;
  const monthLabel = `${calendarMonths[visibleMonth.getMonth()]} ${visibleMonth.getFullYear()}`;

  useEffect(() => {
    if (visible) setVisibleMonth(getMonthStart(value));
  }, [value, visible]);

  return (
    <Modal animationType="fade" transparent visible={visible} onRequestClose={onClose}>
      <Pressable style={styles.modalBackdrop} onPress={onClose}>
        <Pressable style={styles.calendarSheet} onPress={() => {}}>
          <Text style={styles.sheetTitle}>{title}</Text>
          <View style={styles.calendarHeader}>
            <IconButton Icon={Minus} onPress={() => setVisibleMonth(addMonths(visibleMonth, -1))} />
            <Text style={styles.calendarMonth}>{monthLabel}</Text>
            <IconButton Icon={Plus} onPress={() => setVisibleMonth(addMonths(visibleMonth, 1))} />
          </View>
          <View style={styles.weekRow}>
            {weekDays.map((day) => (
              <Text key={day} style={styles.weekDay}>{day}</Text>
            ))}
          </View>
          <View style={styles.calendarGrid}>
            {days.map((item, index) => {
              if (!item) return <View key={`blank-${index}`} style={styles.calendarDay} />;
              const iso = toIsoDateValue(item);
              const isSelected = iso === value;
              const isDisabled = Boolean(minDate && iso < minDate);
              return (
                <Pressable
                  disabled={isDisabled}
                  key={iso}
                  onPress={() => onSelect(iso)}
                  style={[
                    styles.calendarDay,
                    isSelected && styles.calendarDayActive,
                    isDisabled && styles.calendarDayDisabled
                  ]}
                >
                  <Text
                    style={[
                      styles.calendarDayText,
                      isSelected && styles.calendarDayTextActive,
                      isDisabled && styles.calendarDayTextDisabled
                    ]}
                  >
                    {item.getDate()}
                  </Text>
                </Pressable>
              );
            })}
          </View>
        </Pressable>
      </Pressable>
    </Modal>
  );
}

function parseIsoDateValue(value) {
  const [year, month, day] = String(value || "").split("-").map(Number);
  const parsed = new Date(year || new Date().getFullYear(), (month || 1) - 1, day || 1);
  if (Number.isNaN(parsed.getTime())) return new Date();
  return parsed;
}

function toIsoDateValue(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function getMonthStart(value) {
  const date = parseIsoDateValue(value);
  return new Date(date.getFullYear(), date.getMonth(), 1);
}

function addMonths(date, offset) {
  return new Date(date.getFullYear(), date.getMonth() + offset, 1);
}

function getCalendarCells(monthStart) {
  const firstDay = new Date(monthStart.getFullYear(), monthStart.getMonth(), 1);
  const lastDay = new Date(monthStart.getFullYear(), monthStart.getMonth() + 1, 0);
  const mondayOffset = (firstDay.getDay() + 6) % 7;
  const cells = Array.from({ length: mondayOffset }, () => null);
  for (let day = 1; day <= lastDay.getDate(); day += 1) {
    cells.push(new Date(monthStart.getFullYear(), monthStart.getMonth(), day));
  }
  while (cells.length % 7 !== 0) cells.push(null);
  return cells;
}

function SavedTripsScreen({ exchangeRates, plans, selectedCurrency, t, onDeletePlan }) {
  if (!plans.length) {
    return (
      <View style={styles.emptyState}>
        <Bookmark color={colors.blue} size={34} />
        <Text style={styles.emptyTitle}>{t("noSavedPlans")}</Text>
        <Text style={styles.emptyText}>{t("noSavedPlansText")}</Text>
      </View>
    );
  }

  return (
    <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>{t("plans")}</Text>
        <Text style={styles.sectionMeta}>{t("savedPlanMeta", { count: plans.length })}</Text>
      </View>

      {plans.map((plan) => {
        const planOrigin = getPlanOrigin(plan);
        const planDateRange = formatLocalizedDateRange(plan.startDate, plan.endDate, t);
        const destination = plan.destinationId ? findDestination(plan.destinationId) : null;
        const planDestinationLabel = destination
          ? getDestinationLabel(destination, t)
          : `${plan.city}, ${plan.country}`;

        return (
          <View key={plan.id} style={styles.savedCard}>
            <View style={styles.savedHeader}>
              <View style={styles.savedHeaderCopy}>
                <Text style={styles.savedTitle}>
                  {planDestinationLabel}
                </Text>
                <Text style={styles.savedMeta}>
                  {t("daysShort", { count: plan.days })} - {getTravelStyleLabel(plan.travelStyle || "standard", t)}
                </Text>
              </View>
              <Pressable style={styles.deleteButton} onPress={() => onDeletePlan(plan.id)}>
                <Trash2 color={colors.coral} size={20} />
              </Pressable>
            </View>
            <View style={styles.savedFacts}>
              <View style={styles.savedFact}>
                <Route color={colors.blue} size={18} />
                <Text style={styles.savedFactText}>
                  {planOrigin} - {plan.city}
                </Text>
              </View>
              <View style={styles.savedFact}>
                <CalendarDays color={colors.teal} size={18} />
                <Text style={styles.savedFactText}>
                  {planDateRange} - {t("daysShort", { count: plan.days })}
                </Text>
              </View>
            </View>
            <SavedPlanTimeline plan={plan} selectedCurrency={selectedCurrency} exchangeRates={exchangeRates} t={t} />
            <View style={styles.savedTotal}>
              <Wallet color={colors.teal} size={18} />
              <Text style={styles.savedTotalText}>
                {formatMoneyByCurrency(plan.total, selectedCurrency, exchangeRates, t)}
              </Text>
            </View>
          </View>
        );
      })}
    </ScrollView>
  );
}

function SavedPlanTimeline({ exchangeRates, plan, selectedCurrency, t }) {
  const formatPlanMoney = (value) => formatMoneyByCurrency(value, selectedCurrency, exchangeRates, t);
  const items = [
    { Icon: Plane, label: t("transport"), value: getTransportLabel(plan.transport || "plane", t) },
    { Icon: CalendarDays, label: t("travelDuration"), value: t("daysShort", { count: plan.days || 1 }) },
    { Icon: Wallet, label: t("dailyAverage"), value: formatPlanMoney(plan.dailyTotal || 0) },
    { Icon: Save, label: t("estimatedTotal"), value: formatPlanMoney(plan.total || 0) }
  ];
  return (
    <View style={styles.savedTimeline}>
      <Text style={styles.savedTimelineTitle}>{t("timeline")}</Text>
      {items.map(({ Icon, label, value }, index) => (
        <View key={`${label}-${index}`} style={styles.savedTimelineRow}>
          <View style={styles.savedTimelineIcon}>
            <Icon color={colors.blue} size={15} />
          </View>
          <View style={styles.savedTimelineCopy}>
            <Text style={styles.savedTimelineLabel}>{label}</Text>
            <Text style={styles.savedTimelineValue}>{value}</Text>
          </View>
        </View>
      ))}
    </View>
  );
}

const communityCategories = [
  { value: "all", labelKey: "all" },
  { value: "vize", labelKey: "visa" },
  { value: "konaklama", labelKey: "accommodation" },
  { value: "ulasim", labelKey: "transport" },
  { value: "oneriler", labelKey: "recommendations" }
];

function CommunityScreen({ currentUser, t, userProfile }) {
  const [category, setCategory] = useState("all");
  const [topics, setTopics] = useState([]);
  const [loading, setLoading] = useState(false);
  const [topicTitle, setTopicTitle] = useState("");
  const [topicBody, setTopicBody] = useState("");
  const [selectedTopic, setSelectedTopic] = useState(null);
  const [replies, setReplies] = useState([]);
  const [replyBody, setReplyBody] = useState("");

  useEffect(() => {
    refreshTopics(category);
  }, [category]);

  async function refreshTopics(nextCategory = category) {
    setLoading(true);
    try {
      setTopics(await loadCommunityTopics(nextCategory));
    } catch (error) {
      Alert.alert(t("communityLoadFailed"), error.message || t("topicsLoadFailed"));
    } finally {
      setLoading(false);
    }
  }

  async function openTopic(topic) {
    setSelectedTopic(topic);
    try {
      setReplies(await loadCommunityReplies(topic.id));
    } catch (error) {
      setReplies([]);
    }
  }

  async function submitTopic() {
    if (!currentUser) {
      Alert.alert(t("loginRequired"), t("topicLoginText"));
      return;
    }
    if (topicTitle.trim().length < 4 || topicBody.trim().length < 8) {
      Alert.alert(t("missingInfo"), t("topicShortText"));
      return;
    }
    try {
      await createCommunityTopic({
        title: topicTitle,
        body: topicBody,
        category: category === "all" ? "oneriler" : category,
        user: {
          uid: currentUser.uid,
          email: currentUser.email,
          displayName: userProfile?.displayName || currentUser.displayName
        }
      });
      setTopicTitle("");
      setTopicBody("");
      await refreshTopics(category);
    } catch (error) {
      Alert.alert(t("topicPublishFailed"), error.message || t("retry"));
    }
  }

  async function submitReply() {
    if (!currentUser || !selectedTopic) {
      Alert.alert(t("loginRequired"), t("replyLoginText"));
      return;
    }
    if (replyBody.trim().length < 3) {
      Alert.alert(t("replyShortTitle"), t("replyShortText"));
      return;
    }
    try {
      await createCommunityReply({
        body: replyBody,
        topicId: selectedTopic.id,
        user: {
          uid: currentUser.uid,
          email: currentUser.email,
          displayName: userProfile?.displayName || currentUser.displayName
        }
      });
      setReplyBody("");
      await openTopic(selectedTopic);
      await refreshTopics(category);
    } catch (error) {
      Alert.alert(t("replySendFailed"), error.message || t("retry"));
    }
  }

  return (
    <>
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <LinearGradient colors={[colors.blueDark, colors.teal]} style={styles.communityHero}>
          <View style={styles.communityHeroIcon}>
            <Users color={colors.surface} size={24} />
          </View>
          <Text style={styles.communityHeroTitle}>{t("communityTitle")}</Text>
          <Text style={styles.communityHeroText}>
            {t("communityText")}
          </Text>
        </LinearGradient>

        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.communityCategoryRow}>
          {communityCategories.map((item) => {
            const isActive = item.value === category;
            return (
              <Pressable
                key={item.value}
                onPress={() => setCategory(item.value)}
                style={[styles.communityCategoryChip, isActive && styles.communityCategoryChipActive]}
              >
                <Text style={[styles.communityCategoryText, isActive && styles.communityCategoryTextActive]}>
                  {t(item.labelKey)}
                </Text>
              </Pressable>
            );
          })}
        </ScrollView>

        <View style={styles.communityComposer}>
          <Text style={styles.profileSectionTitle}>{t("newTopic")}</Text>
          <TextInput
            onChangeText={setTopicTitle}
            placeholder={t("topicTitlePlaceholder")}
            placeholderTextColor={colors.muted}
            style={styles.input}
            value={topicTitle}
          />
          <TextInput
            multiline
            onChangeText={setTopicBody}
            placeholder={t("topicBodyPlaceholder")}
            placeholderTextColor={colors.muted}
            style={[styles.input, styles.textArea]}
            value={topicBody}
          />
          <Pressable onPress={submitTopic} style={[styles.primaryButton, !currentUser && styles.buttonDisabled]}>
            <MessageCircle color={colors.surface} size={18} />
            <Text style={styles.primaryButtonText}>{currentUser ? t("publish") : t("publishAfterLogin")}</Text>
          </Pressable>
        </View>

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>{t("topics")}</Text>
          <Pressable onPress={() => refreshTopics(category)} style={styles.ratesRefreshButton}>
            <RefreshCw color={colors.blue} size={16} />
          </Pressable>
        </View>

        {loading && (
          <View style={styles.emptyState}>
            <Text style={styles.emptyTitle}>{t("loading")}</Text>
            <Text style={styles.emptyText}>{t("loadingTopics")}</Text>
          </View>
        )}

        {!loading && !topics.length && (
          <View style={styles.emptyState}>
            <Text style={styles.emptyTitle}>{t("firstTopic")}</Text>
            <Text style={styles.emptyText}>{t("noTopicInCategory")}</Text>
          </View>
        )}

        {topics.map((topic) => (
          <Pressable key={topic.id} onPress={() => openTopic(topic)} style={styles.topicCard}>
            <View style={styles.topicTopRow}>
              <Text style={styles.topicBadge}>
                {t(communityCategories.find((item) => item.value === topic.category)?.labelKey || topic.category)}
              </Text>
              <Text style={styles.topicMeta}>{t("replyCount", { count: topic.replyCount || 0 })}</Text>
            </View>
            <Text style={styles.topicTitle}>{topic.title}</Text>
            <Text numberOfLines={3} style={styles.topicBody}>{topic.body}</Text>
            <Text style={styles.topicAuthor}>{t("userLabel")}: {topic.userName || t("traveler")}</Text>
          </Pressable>
        ))}
      </ScrollView>

      <Modal animationType="slide" transparent visible={Boolean(selectedTopic)} onRequestClose={() => setSelectedTopic(null)}>
        <View style={styles.profileModalOverlay}>
          <Pressable style={styles.profileModalBackdrop} onPress={() => setSelectedTopic(null)} />
          <View style={styles.profileModalCard}>
            <View style={styles.profileModalHeader}>
              <Text numberOfLines={1} style={styles.profileModalTitle}>{selectedTopic?.title || t("topics")}</Text>
              <Pressable onPress={() => setSelectedTopic(null)} style={styles.profileModalClose}>
                <Text style={styles.profileModalCloseText}>X</Text>
              </Pressable>
            </View>
            <ScrollView contentContainerStyle={styles.profileModalBody}>
              <Text style={styles.topicBody}>{selectedTopic?.body}</Text>
              <Text style={styles.topicAuthor}>{t("userLabel")}: {selectedTopic?.userName || t("traveler")}</Text>
              <Text style={styles.profileSectionTitle}>{t("replies")}</Text>
              {replies.map((reply) => (
                <View key={reply.id} style={styles.replyCard}>
                  <Text style={styles.topicAuthor}>{t("userLabel")}: {reply.userName || t("traveler")}</Text>
                  <Text style={styles.topicBody}>{reply.body}</Text>
                </View>
              ))}
              {!replies.length && <Text style={styles.profileModalHint}>{t("noReplies")}</Text>}
              <TextInput
                multiline
                onChangeText={setReplyBody}
                placeholder={t("replyPlaceholder")}
                placeholderTextColor={colors.muted}
                style={[styles.input, styles.textArea]}
                value={replyBody}
              />
              <Pressable onPress={submitReply} style={[styles.primaryButton, !currentUser && styles.buttonDisabled]}>
                <Send color={colors.surface} size={18} />
                <Text style={styles.primaryButtonText}>{currentUser ? t("sendReply") : t("mustLogin")}</Text>
              </Pressable>
            </ScrollView>
          </View>
        </View>
      </Modal>
    </>
  );
}

function AssistantScreen({
  assistantCity,
  assistantLoading,
  assistantMessages,
  onAsk,
  onChangeQuestion,
  question,
  t
}) {
  const scrollRef = useRef(null);

  useEffect(() => {
    const timeout = setTimeout(() => {
      scrollRef.current?.scrollToEnd({ animated: true });
    }, 80);
    return () => clearTimeout(timeout);
  }, [assistantMessages.length, assistantLoading]);

  return (
    <View style={styles.chatShell}>
      <View style={styles.chatTopBar}>
        <View style={styles.chatAvatar}>
          <Bot color={colors.surface} size={20} />
        </View>
        <View style={styles.chatTopCopy}>
          <Text style={styles.aiTitle}>WAYG AI</Text>
          <Text style={styles.aiMeta}>
            {assistantLoading ? t("assistantTyping") : isFirebaseConfigured ? t("assistantReady") : t("localDemoMode")}
          </Text>
        </View>
      </View>

      <ScrollView
        ref={scrollRef}
        contentContainerStyle={styles.chatMessages}
        showsVerticalScrollIndicator={false}
      >
        {assistantMessages.map((message) => (
          <ChatBubble key={message.id} message={message} />
        ))}
        {assistantLoading && <TypingBubble />}
      </ScrollView>

      <View style={styles.chatComposerWrap}>
        <TextInput
          multiline
          onChangeText={onChangeQuestion}
          placeholder={t("messagePlaceholder")}
          placeholderTextColor={colors.muted}
          style={styles.chatInput}
          value={question}
        />
        <Pressable
          disabled={assistantLoading || !question.trim()}
          onPress={onAsk}
          style={[
            styles.chatSendButton,
            (assistantLoading || !question.trim()) && styles.chatSendButtonDisabled
          ]}
        >
          <Send color={colors.surface} size={19} />
        </Pressable>
      </View>
    </View>
  );
}

function ChatBubble({ message }) {
  const isUser = message.role === "user";
  return (
    <View style={[styles.chatBubbleRow, isUser && styles.chatBubbleRowUser]}>
      {!isUser && (
        <View style={styles.chatBubbleAvatar}>
          <Bot color={colors.blue} size={15} />
        </View>
      )}
      <View style={[styles.chatBubble, isUser ? styles.chatBubbleUser : styles.chatBubbleAi]}>
        {!!message.city && isUser && <Text style={styles.chatBubbleCity}>{message.city}</Text>}
        <Text style={[styles.chatBubbleText, isUser && styles.chatBubbleTextUser]}>
          {message.text}
        </Text>
        <Text style={[styles.chatBubbleTime, isUser && styles.chatBubbleTimeUser]}>
          {formatMessageTime(message.createdAt)}
        </Text>
      </View>
    </View>
  );
}

function TypingBubble() {
  return (
    <View style={styles.chatBubbleRow}>
      <View style={styles.chatBubbleAvatar}>
        <Bot color={colors.blue} size={15} />
      </View>
      <View style={[styles.chatBubble, styles.chatBubbleAi, styles.typingBubble]}>
        <View style={styles.typingDot} />
        <View style={styles.typingDot} />
        <View style={styles.typingDot} />
      </View>
    </View>
  );
}

function formatMessageTime(value) {
  const date = value ? new Date(value) : new Date();
  if (Number.isNaN(date.getTime())) return "";
  return date.toLocaleTimeString("tr-TR", {
    hour: "2-digit",
    minute: "2-digit"
  });
}

function ProfileScreen({
  authEmail,
  authLoading,
  authMode,
  authPassword,
  currentUser,
  destinationRatings,
  exchangeRates,
  favoriteDestinations,
  onChangeAuthEmail,
  onChangeAuthMode,
  onChangeAuthPassword,
  onChangePassword,
  onOpenFavoriteDestination,
  onOpenPlans,
  onPlanFavoriteDestination,
  onRefreshRates,
  onRemoveFavoriteDestination,
  onSaveProfile,
  onSendPasswordReset,
  onUpdateSetting,
  onReviewsChanged,
  onSignOut,
  onSubmitAuth,
  ratesLoading,
  savedCount,
  settings,
  t,
  userProfile
}) {
  const isLoggedIn = Boolean(currentUser);
  const favoriteCount = favoriteDestinations.length;
  const isAdmin = userProfile?.role === "admin";
  const [profilePanel, setProfilePanel] = useState(null);
  const displayName = userProfile?.displayName || currentUser?.displayName || t("tab.profile");
  const photoURL = userProfile?.photoURL || currentUser?.photoURL || "";

  return (
    <>
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <LinearGradient colors={[colors.blueDark, colors.blue]} style={styles.profileHero}>
          <View style={styles.profileHeroTop}>
            <View style={styles.profileHeroAvatar}>
              {photoURL ? (
                <Image source={{ uri: photoURL }} style={styles.profileHeroAvatarImage} />
              ) : (
                <User color={colors.surface} size={24} />
              )}
            </View>
            <View style={styles.profileHeroCopy}>
              <Text style={styles.profileEyebrow}>{t("profileTitle")}</Text>
              <Text style={styles.profileName}>{isLoggedIn ? displayName : t("login")}</Text>
              <Text style={styles.profileMeta}>
                {currentUser?.email || t("profileBind")}
              </Text>
            </View>
          </View>
          <View style={styles.profileHeroStats}>
            <View style={styles.profileHeroStat}>
              <Text style={styles.profileHeroStatValue}>{savedCount}</Text>
              <Text style={styles.profileHeroStatLabel}>{t("plans")}</Text>
            </View>
            <View style={styles.profileHeroStat}>
              <Text style={styles.profileHeroStatValue}>{favoriteCount}</Text>
              <Text style={styles.profileHeroStatLabel}>{t("favorites")}</Text>
            </View>
            <View style={styles.profileHeroStat}>
              <Text style={styles.profileHeroStatValue}>{settings.currency}</Text>
              <Text style={styles.profileHeroStatLabel}>{t("accountCurrency")}</Text>
            </View>
          </View>
        </LinearGradient>

        {!isLoggedIn && (
          <AuthFormPanel
            authEmail={authEmail}
            authLoading={authLoading}
            authMode={authMode}
            authPassword={authPassword}
            onChangeAuthEmail={onChangeAuthEmail}
            onChangeAuthMode={onChangeAuthMode}
            onChangeAuthPassword={onChangeAuthPassword}
            onSubmitAuth={onSubmitAuth}
            t={t}
          />
        )}

        <View style={styles.profileShortcutGrid}>
          <ProfileShortcut
            Icon={Bookmark}
            label={t("plans")}
            meta={t("savedPlanMeta", { count: savedCount })}
            onPress={onOpenPlans}
            value={String(savedCount)}
          />
          <ProfileShortcut
            Icon={Heart}
            label={t("favorites")}
            meta={t("savedRoutes")}
            onPress={() => setProfilePanel("favorites")}
            value={String(favoriteCount)}
          />
        </View>

        <View style={styles.profileSection}>
          <Text style={styles.profileSectionTitle}>{t("accountPreferences")}</Text>
          <View style={styles.profileMenu}>
            <ProfileActionRow
              Icon={User}
              label={t("editProfile")}
              onPress={() => setProfilePanel("edit")}
              value={isLoggedIn ? t("profileInfo") : t("loginRequired")}
            />
            <ProfileActionRow
              Icon={Wallet}
              label={t("exchangeRates")}
              onPress={() => setProfilePanel("rates")}
              value="USD, EUR, GBP"
            />
            <ProfileActionRow
              Icon={KeyRound}
              label={t("passwordSecurity")}
              onPress={() => setProfilePanel("security")}
              value={isLoggedIn ? t("changePassword") : t("loginRequired")}
            />
            <ProfileActionRow
              Icon={Wallet}
              label={t("settings")}
              onPress={() => setProfilePanel("settings")}
              value={t("languageCurrency")}
            />
            <ProfileActionRow
              Icon={Sparkles}
              label={t("travelPreferences")}
              onPress={() => setProfilePanel("preferences")}
              value={t("travelPreferencesMeta")}
            />
            {isAdmin && (
              <ProfileActionRow
                Icon={ShieldCheck}
                label={t("adminPanel")}
                onPress={() => setProfilePanel("admin")}
                value={t("adminPanelMeta")}
              />
            )}
          </View>
        </View>

        {isLoggedIn && (
          <Pressable
            disabled={authLoading}
            onPress={onSignOut}
            style={[styles.profileLogoutButton, authLoading && styles.buttonDisabled]}
          >
            <LogOut color={colors.coral} size={18} />
            <Text style={styles.secondaryButtonText}>{t("logout")}</Text>
          </Pressable>
        )}
      </ScrollView>

      <ProfilePanelModal
        currentUser={currentUser}
        destinationRatings={destinationRatings}
        exchangeRates={exchangeRates}
        favoriteCount={favoriteCount}
        favoriteDestinations={favoriteDestinations}
        onClose={() => setProfilePanel(null)}
        onChangePassword={onChangePassword}
        onOpenFavoriteDestination={onOpenFavoriteDestination}
        onPlanFavoriteDestination={onPlanFavoriteDestination}
        onRefreshRates={onRefreshRates}
        onRemoveFavoriteDestination={onRemoveFavoriteDestination}
        onSaveProfile={onSaveProfile}
        onSendPasswordReset={onSendPasswordReset}
        onUpdateSetting={onUpdateSetting}
        onReviewsChanged={onReviewsChanged}
        ratesLoading={ratesLoading}
        settings={settings}
        t={t}
        userProfile={userProfile}
        visiblePanel={profilePanel}
      />
    </>
  );
}

function getAuthErrorMessage(error, t = createTranslator("tr")) {
  const code = error?.code || "";
  const messages = {
    tr: {
      invalid: "E-posta veya sifre hatali.",
      notFound: "Bu e-posta ile hesap bulunamadi.",
      inUse: "Bu e-posta zaten kullaniliyor.",
      invalidEmail: "Gecerli bir e-posta adresi gir.",
      unexpected: "Beklenmeyen bir hata olustu."
    },
    en: {
      invalid: "Email or password is incorrect.",
      notFound: "No account was found for this email.",
      inUse: "This email is already in use.",
      invalidEmail: "Enter a valid email address.",
      unexpected: "An unexpected error occurred."
    },
    de: {
      invalid: "E-Mail oder Passwort ist falsch.",
      notFound: "Fuer diese E-Mail wurde kein Konto gefunden.",
      inUse: "Diese E-Mail wird bereits verwendet.",
      invalidEmail: "Gib eine gueltige E-Mail-Adresse ein.",
      unexpected: "Ein unerwarteter Fehler ist aufgetreten."
    }
  }[getLanguage(t)] || {};
  if (code.includes("invalid-credential") || code.includes("wrong-password")) {
    return messages.invalid;
  }
  if (code.includes("user-not-found")) return messages.notFound;
  if (code.includes("email-already-in-use")) return messages.inUse;
  if (code.includes("invalid-email")) return messages.invalidEmail;
  if (code.includes("weak-password")) return t("passwordShortText");
  return error?.message || messages.unexpected;
}

function TabBar({ activeTab, isDarkMode, onChangeTab, t }) {
  return (
    <View style={[styles.tabBar, isDarkMode && styles.tabBarDark]}>
      {tabs.map(({ id, labelKey, Icon }) => {
        const isActive = activeTab === id;
        return (
          <Pressable
            key={id}
            onPress={() => onChangeTab(id)}
            style={[
              styles.tabItem,
              isActive && styles.tabItemActive,
              isActive && isDarkMode && styles.tabItemActiveDark
            ]}
          >
            <Icon
              color={isActive ? colors.blue : isDarkMode ? "#A8B4C5" : colors.muted}
              size={21}
            />
            <Text
              style={[
                styles.tabLabel,
                isDarkMode && styles.tabLabelDark,
                isActive && styles.tabLabelActive
              ]}
            >
              {t(labelKey)}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

function SegmentedControl({ activeValue, options, onChange }) {
  return (
    <View style={styles.segmented}>
      {options.map((option) => {
        const isActive = option.value === activeValue;
        return (
          <Pressable
            key={option.value}
            onPress={() => onChange(option.value)}
            style={[styles.segment, isActive && styles.segmentActive]}
          >
            <Text style={[styles.segmentText, isActive && styles.segmentTextActive]}>
              {option.label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

function IconButton({ disabled, Icon, onPress }) {
  return (
    <Pressable
      disabled={disabled}
      onPress={onPress}
      style={[styles.iconButton, disabled && styles.iconButtonDisabled]}
    >
      <Icon color={disabled ? colors.line : colors.ink} size={19} />
    </Pressable>
  );
}

function CostRow({ label, value }) {
  return (
    <View style={styles.costRow}>
      <Text style={styles.costLabel}>{label}</Text>
      <Text style={styles.costValue}>{value}</Text>
    </View>
  );
}

function BreakdownRow({ formatMoney = formatTry, label, maxValue, value }) {
  const width = `${Math.max(6, Math.round(((Number(value) || 0) / maxValue) * 100))}%`;
  return (
    <View style={styles.breakdownRow}>
      <View style={styles.breakdownTop}>
        <Text style={styles.breakdownLabel}>{label}</Text>
        <Text style={styles.breakdownValue}>{formatMoney(value)}</Text>
      </View>
      <View style={styles.breakdownTrack}>
        <View style={[styles.breakdownFill, { width }]} />
      </View>
    </View>
  );
}

function ProfileShortcut({ Icon, label, meta, onPress, value }) {
  return (
    <Pressable onPress={onPress} style={styles.profileShortcut}>
      <View style={styles.profileShortcutTop}>
        <View style={styles.profileShortcutIcon}>
          <Icon color={colors.blue} size={20} />
        </View>
        <ChevronRight color={colors.muted} size={18} />
      </View>
      <Text style={styles.profileShortcutValue}>{value}</Text>
      <Text style={styles.profileShortcutLabel}>{label}</Text>
      <Text style={styles.profileShortcutMeta}>{meta}</Text>
    </Pressable>
  );
}

function ProfileActionRow({ Icon, label, onPress, value }) {
  return (
    <Pressable onPress={onPress} style={styles.profileActionRow}>
      <View style={styles.profileActionIcon}>
        <Icon color={colors.blue} size={18} />
      </View>
      <View style={styles.profileActionCopy}>
        <Text style={styles.profileActionLabel}>{label}</Text>
        <Text style={styles.profileActionValue}>{value}</Text>
      </View>
      <ChevronRight color={colors.muted} size={18} />
    </Pressable>
  );
}

function ProfilePanelModal({
  currentUser,
  destinationRatings,
  exchangeRates,
  favoriteCount,
  favoriteDestinations,
  onClose,
  onChangePassword,
  onOpenFavoriteDestination,
  onPlanFavoriteDestination,
  onRefreshRates,
  onRemoveFavoriteDestination,
  onSaveProfile,
  onSendPasswordReset,
  onUpdateSetting,
  onReviewsChanged,
  ratesLoading,
  settings,
  t,
  userProfile,
  visiblePanel
}) {
  const isVisible = Boolean(visiblePanel);
  const title =
    visiblePanel === "favorites"
      ? t("favorites")
      : visiblePanel === "edit"
        ? t("editProfile")
        : visiblePanel === "rates"
          ? t("exchangeRates")
          : visiblePanel === "security"
            ? t("passwordSecurity")
            : visiblePanel === "admin"
              ? t("adminPanel")
              : visiblePanel === "preferences"
                ? t("travelPreferences")
                : t("settings");
  const [profileDraft, setProfileDraft] = useState({
    bio: "",
    displayName: "",
    homeCity: "",
    photoURL: ""
  });
  const [newPassword, setNewPassword] = useState("");
  const [favoriteQuery, setFavoriteQuery] = useState("");
  const [favoriteSort, setFavoriteSort] = useState("rating");
  const [adminReviews, setAdminReviews] = useState([]);
  const [adminReviewsLoading, setAdminReviewsLoading] = useState(false);
  const [converterAmount, setConverterAmount] = useState("100");
  const [converterFrom, setConverterFrom] = useState("USD");
  const [converterTo, setConverterTo] = useState(settings.currency || "TRY");

  const visibleFavoriteDestinations = useMemo(() => {
    const query = favoriteQuery.trim().toLowerCase();
    return [...favoriteDestinations]
      .filter((destination) => {
        if (!query) return true;
        return `${getDestinationLabel(destination, t)} ${getDestinationTags(destination, t).join(" ")}`
          .toLowerCase()
          .includes(query);
      })
      .sort((a, b) => {
        if (favoriteSort === "city") return a.city.localeCompare(b.city);
        return Number(destinationRatings[b.id]?.average || 0) - Number(destinationRatings[a.id]?.average || 0);
      });
  }, [destinationRatings, favoriteDestinations, favoriteQuery, favoriteSort, t]);

  useEffect(() => {
    if (!isVisible) return;
    setProfileDraft({
      bio: userProfile?.bio || "",
      displayName: userProfile?.displayName || currentUser?.displayName || "",
      homeCity: userProfile?.homeCity || "",
      photoURL: userProfile?.photoURL || currentUser?.photoURL || ""
    });
    setNewPassword("");
  }, [currentUser, isVisible, userProfile]);

  useEffect(() => {
    if (visiblePanel === "admin" && userProfile?.role === "admin") {
      refreshAdminReviews();
    }
  }, [userProfile?.role, visiblePanel]);

  useEffect(() => {
    if (visiblePanel === "rates") setConverterTo(settings.currency || "TRY");
  }, [settings.currency, visiblePanel]);

  const converterValue = useMemo(() => {
    const normalizedAmount = Number(String(converterAmount).replace(",", "."));
    return convertCurrencyAmount(
      Number.isFinite(normalizedAmount) ? normalizedAmount : 0,
      converterFrom,
      converterTo,
      exchangeRates
    );
  }, [converterAmount, converterFrom, converterTo, exchangeRates]);
  const rateSnapshotItems = ["USD", "EUR", "GBP", "AED", "JPY", "TRY"]
    .filter((code) => code !== settings.currency && (code === "TRY" || exchangeRates?.rates?.[code]));

  function swapConverterCurrencies() {
    setConverterFrom(converterTo);
    setConverterTo(converterFrom);
  }

  async function refreshAdminReviews() {
    setAdminReviewsLoading(true);
    try {
      setAdminReviews(await loadAdminReviews());
    } catch (error) {
      Alert.alert(t("adminReviews"), error.message || t("reviewsLoadFailed"));
    } finally {
      setAdminReviewsLoading(false);
    }
  }

  async function changeReviewStatus(reviewId, status) {
    try {
      await updateDestinationReviewStatus(reviewId, status);
      await refreshAdminReviews();
      onReviewsChanged?.();
      Alert.alert(t("adminReviews"), t("reviewUpdated"));
    } catch (error) {
      Alert.alert(t("adminReviews"), error.message || t("reviewUpdateFailed"));
    }
  }

  async function removeReview(reviewId) {
    try {
      await deleteDestinationReview(reviewId);
      await refreshAdminReviews();
      onReviewsChanged?.();
      Alert.alert(t("adminReviews"), t("reviewDeleted"));
    } catch (error) {
      Alert.alert(t("adminReviews"), error.message || t("reviewDeleteFailed"));
    }
  }

  async function pickProfilePhoto() {
    try {
      const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
      if (!permission.granted) {
        Alert.alert(t("permissionRequired"), t("photoPermissionText"));
        return;
      }
      const result = await ImagePicker.launchImageLibraryAsync({
        allowsEditing: true,
        aspect: [1, 1],
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        quality: 0.65
      });
      if (result.canceled || !result.assets?.[0]?.uri) return;
      const manipulated = await ImageManipulator.manipulateAsync(
        result.assets[0].uri,
        [{ resize: { width: 240, height: 240 } }],
        { base64: true, compress: 0.55, format: ImageManipulator.SaveFormat.JPEG }
      );
      if (!manipulated.base64) throw new Error(t("photoPrepareFailed"));
      setProfileDraft((current) => ({
        ...current,
        photoURL: `data:image/jpeg;base64,${manipulated.base64}`
      }));
    } catch (error) {
      Alert.alert(t("photoUploadFailed"), error.message || t("photoUploadRetry"));
    }
  }

  async function saveProfileDraft() {
    try {
      await onSaveProfile(profileDraft);
    } catch (error) {
      Alert.alert(t("profileSaveFailed"), error.message || t("retry"));
    }
  }

  async function changePassword() {
    try {
      await onChangePassword(newPassword);
      setNewPassword("");
    } catch (error) {
      Alert.alert(
        t("passwordChangeFailed"),
        error.code?.includes("requires-recent-login")
          ? t("recentLoginRequired")
          : error.message || t("retry")
      );
    }
  }

  return (
    <Modal animationType="slide" transparent visible={isVisible} onRequestClose={onClose}>
      <View style={styles.profileModalOverlay}>
        <Pressable style={styles.profileModalBackdrop} onPress={onClose} />
        <View style={styles.profileModalCard}>
          <View style={styles.profileModalHeader}>
            <Text style={styles.profileModalTitle}>{title}</Text>
            <Pressable onPress={onClose} style={styles.profileModalClose}>
              <Text style={styles.profileModalCloseText}>X</Text>
            </Pressable>
          </View>

          {visiblePanel === "favorites" && (
            <View style={styles.profileModalBody}>
              {!favoriteDestinations.length && (
                <>
                  <View style={styles.profileEmptyIcon}>
                    <Heart color={colors.blue} size={26} />
                  </View>
                  <Text style={styles.profileEmptyTitle}>{t("noFavoriteRoutes")}</Text>
                  <Text style={styles.profileEmptyText}>{t("favoriteHint")}</Text>
                </>
              )}
              {!!favoriteDestinations.length && (
                <>
                  <Text style={styles.profileEmptyTitle}>
                    {t("favoriteRouteCount", { count: favoriteCount })}
                  </Text>
                  <Text style={styles.profileEmptyText}>{t("favoriteHint")}</Text>
                  <TextInput
                    onChangeText={setFavoriteQuery}
                    placeholder={t("searchFavorites")}
                    placeholderTextColor={colors.muted}
                    style={styles.input}
                    value={favoriteQuery}
                  />
                  <SegmentedControl
                    activeValue={favoriteSort}
                    onChange={setFavoriteSort}
                    options={[
                      { value: "rating", label: t("sortByRating") },
                      { value: "city", label: t("sortByCity") }
                    ]}
                  />
                  {visibleFavoriteDestinations.map((destination) => (
                    <View
                      key={destination.id}
                      style={styles.favoriteRouteCard}
                    >
                      <Pressable
                        onPress={() => {
                          onClose();
                          onOpenFavoriteDestination(destination.id);
                        }}
                        style={styles.favoriteRouteMain}
                      >
                          <Image source={{ uri: destination.image }} style={styles.favoriteRouteImage} />
                        <View style={styles.favoriteRouteCopy}>
                          <Text style={styles.favoriteRouteTitle}>
                            {getDestinationLabel(destination, t)}
                          </Text>
                          <Text style={styles.favoriteRouteMeta}>
                            {getRatingText(destinationRatings[destination.id], t)} - {t("openRoute")}
                          </Text>
                        </View>
                        <ChevronRight color={colors.muted} size={18} />
                      </Pressable>
                      <View style={styles.favoriteActionRow}>
                        <Pressable
                          onPress={() => {
                            onClose();
                            onPlanFavoriteDestination(destination.id);
                          }}
                          style={styles.favoritePlanButton}
                        >
                          <Wallet color={colors.surface} size={15} />
                          <Text style={styles.favoritePlanButtonText}>{t("planRoute")}</Text>
                        </Pressable>
                        <Pressable
                          onPress={() => onRemoveFavoriteDestination(destination.id)}
                          style={styles.favoriteRemoveButton}
                        >
                          <Heart color={colors.coral} fill={colors.coral} size={15} />
                          <Text style={styles.favoriteRemoveButtonText}>{t("removeFavorite")}</Text>
                        </Pressable>
                      </View>
                    </View>
                  ))}
                </>
              )}
            </View>
          )}

          {visiblePanel === "admin" && (
            <View style={styles.profileModalBody}>
              <View style={styles.profileEmptyIcon}>
                <ShieldCheck color={colors.blue} size={28} />
              </View>
              <Text style={styles.profileEmptyTitle}>{t("adminActive")}</Text>
              <Text style={styles.profileEmptyText}>{t("adminInfo")}</Text>
              <View style={styles.settingsList}>
                <SettingsRow label={t("role")} value={userProfile?.role || "member"} />
                <SettingsRow label={t("destinationCount")} value={String(destinations.length)} />
                <SettingsRow label={t("reviewSummaryCount")} value={String(Object.keys(destinationRatings || {}).length)} />
              </View>
              <View style={styles.adminPanelHeader}>
                <View style={styles.profileActionCopy}>
                  <Text style={styles.profileSectionTitle}>{t("adminReviews")}</Text>
                  <Text style={styles.profileModalHint}>{t("adminReviewsHint")}</Text>
                </View>
                <Pressable onPress={refreshAdminReviews} style={styles.ratesRefreshButton}>
                  <RefreshCw color={colors.blue} size={16} />
                </Pressable>
              </View>
              {adminReviewsLoading && <Text style={styles.profileModalHint}>{t("loading")}</Text>}
              {!adminReviewsLoading && !adminReviews.length && (
                <Text style={styles.profileModalHint}>{t("noAdminReviews")}</Text>
              )}
              {adminReviews.map((review) => {
                const destination = destinations.find((item) => item.id === review.destinationId);
                return (
                  <View key={review.id} style={styles.adminReviewCard}>
                    <View style={styles.reviewTopRow}>
                      <Text style={styles.reviewAuthor}>
                        {destination ? getDestinationLabel(destination, t) : review.destinationId}
                      </Text>
                      <Text style={styles.reviewRating}>{Number(review.rating || 0)}/5</Text>
                    </View>
                    <Text style={styles.reviewText}>{review.text}</Text>
                    <Text style={styles.favoriteRouteMeta}>
                      {review.userName || t("traveler")} - {t("status")}: {review.status || "published"}
                    </Text>
                    <View style={styles.adminReviewActions}>
                      <Pressable
                        onPress={() => changeReviewStatus(review.id, "published")}
                        style={styles.adminReviewButton}
                      >
                        <Text style={styles.adminReviewButtonText}>{t("approveReview")}</Text>
                      </Pressable>
                      <Pressable
                        onPress={() => changeReviewStatus(review.id, "pending")}
                        style={styles.adminReviewButton}
                      >
                        <Text style={styles.adminReviewButtonText}>{t("hideReview")}</Text>
                      </Pressable>
                      <Pressable onPress={() => removeReview(review.id)} style={styles.adminDeleteButton}>
                        <Trash2 color={colors.coral} size={15} />
                        <Text style={styles.adminDeleteButtonText}>{t("deleteReview")}</Text>
                      </Pressable>
                    </View>
                  </View>
                );
              })}
            </View>
          )}

          {visiblePanel === "edit" && (
            <View style={styles.profileModalBody}>
              <View style={styles.profileEditAvatarRow}>
                <View style={styles.profileEditAvatar}>
                  {profileDraft.photoURL ? (
                    <Image source={{ uri: profileDraft.photoURL }} style={styles.profileEditAvatarImage} />
                  ) : (
                    <User color={colors.blue} size={28} />
                  )}
                </View>
                <Pressable disabled={!currentUser} onPress={pickProfilePhoto} style={[styles.secondaryButton, !currentUser && styles.buttonDisabled]}>
                  <Camera color={colors.coral} size={17} />
                  <Text style={styles.secondaryButtonText}>{t("choosePhoto")}</Text>
                </Pressable>
              </View>
              <Text style={styles.label}>Ad soyad</Text>
              <TextInput
                editable={Boolean(currentUser)}
                onChangeText={(value) => setProfileDraft((current) => ({ ...current, displayName: value }))}
                placeholder="Adin"
                placeholderTextColor={colors.muted}
                style={styles.input}
                value={profileDraft.displayName}
              />
              <Text style={styles.label}>Sehir</Text>
              <TextInput
                editable={Boolean(currentUser)}
                onChangeText={(value) => setProfileDraft((current) => ({ ...current, homeCity: value }))}
                placeholder="Istanbul"
                placeholderTextColor={colors.muted}
                style={styles.input}
                value={profileDraft.homeCity}
              />
              <Text style={styles.label}>{t("shortBio")}</Text>
              <TextInput
                editable={Boolean(currentUser)}
                multiline
                onChangeText={(value) => setProfileDraft((current) => ({ ...current, bio: value }))}
                placeholder={t("bioPlaceholder")}
                placeholderTextColor={colors.muted}
                style={[styles.input, styles.textArea]}
                value={profileDraft.bio}
              />
              <Pressable disabled={!currentUser} onPress={saveProfileDraft} style={[styles.primaryButton, !currentUser && styles.buttonDisabled]}>
                <Save color={colors.surface} size={18} />
                <Text style={styles.primaryButtonText}>{t("saveToFirebase")}</Text>
              </Pressable>
            </View>
          )}

          {visiblePanel === "security" && (
            <View style={styles.profileModalBody}>
              <View style={styles.settingsList}>
                <SettingsRow label={t("email")} value={currentUser?.email || t("notLoggedIn")} />
                <SettingsRow label={t("accountStatus")} value={currentUser ? t("active") : t("guest")} />
              </View>
              <Text style={styles.label}>{t("newPassword")}</Text>
              <TextInput
                editable={Boolean(currentUser)}
                onChangeText={setNewPassword}
                placeholder={t("passwordMinPlaceholder")}
                placeholderTextColor={colors.muted}
                secureTextEntry
                style={styles.input}
                value={newPassword}
              />
              <Pressable
                disabled={!currentUser || newPassword.length < 6}
                onPress={changePassword}
                style={[styles.primaryButton, (!currentUser || newPassword.length < 6) && styles.buttonDisabled]}
              >
                <KeyRound color={colors.surface} size={18} />
                <Text style={styles.primaryButtonText}>{t("changePasswordAction")}</Text>
              </Pressable>
              <Pressable onPress={onSendPasswordReset} style={styles.secondaryButton}>
                <Mail color={colors.coral} size={17} />
                <Text style={styles.secondaryButtonText}>{t("sendResetEmail")}</Text>
              </Pressable>
            </View>
          )}

          {visiblePanel === "rates" && (
            <ScrollView contentContainerStyle={styles.profileModalBody} showsVerticalScrollIndicator={false}>
              <View style={styles.converterPanel}>
                <View style={styles.converterHeader}>
                  <View style={styles.converterHeaderCopy}>
                    <Text style={styles.profileSectionTitle}>{t("currencyConverter")}</Text>
                    <Text style={styles.profileModalHint}>{t("converterHint")}</Text>
                  </View>
                  <Pressable onPress={onRefreshRates} style={styles.ratesRefreshButton}>
                    <RefreshCw color={colors.blue} size={16} />
                  </Pressable>
                </View>

                <Text style={styles.label}>{t("amount")}</Text>
                <View style={styles.converterAmountRow}>
                  <TextInput
                    keyboardType="decimal-pad"
                    onChangeText={setConverterAmount}
                    placeholder="100"
                    placeholderTextColor={colors.muted}
                    style={styles.converterAmountInput}
                    value={converterAmount}
                  />
                  <Text style={styles.converterAmountCurrency}>{converterFrom}</Text>
                </View>

                <View style={styles.quickAmountRow}>
                  <Text style={styles.quickAmountLabel}>{t("quickAmount")}</Text>
                  {[100, 500, 1000].map((amount) => (
                    <Pressable
                      key={amount}
                      onPress={() => setConverterAmount(String(amount))}
                      style={styles.quickAmountChip}
                    >
                      <Text style={styles.quickAmountChipText}>{amount}</Text>
                    </Pressable>
                  ))}
                </View>

                <View style={styles.converterResult}>
                  <Text style={styles.converterResultLabel}>{t("convertedAmount")}</Text>
                  <Text style={styles.converterResultValue}>
                    {formatConvertedCurrency(converterValue, converterTo, t)}
                  </Text>
                </View>

                <SettingOptionGroup
                  label={t("sourceCurrency")}
                  onChange={setConverterFrom}
                  options={exchangeCurrencyOptions}
                  t={t}
                  value={converterFrom}
                />
                <Pressable onPress={swapConverterCurrencies} style={styles.swapCurrencyButton}>
                  <RefreshCw color={colors.coral} size={15} />
                  <Text style={styles.swapCurrencyText}>{t("swapCurrencies")}</Text>
                </Pressable>
                <SettingOptionGroup
                  label={t("resultCurrency")}
                  onChange={setConverterTo}
                  options={exchangeCurrencyOptions}
                  t={t}
                  value={converterTo}
                />
              </View>
              <View style={styles.rateSnapshotPanel}>
                <View style={styles.rateSnapshotHeader}>
                  <Text style={styles.profileSectionTitle}>{t("ratesSnapshot")}</Text>
                  <Text style={styles.profileModalHint}>{ratesLoading ? t("refreshing") : settings.currency}</Text>
                </View>
                <View style={styles.rateSnapshotGrid}>
                  {rateSnapshotItems.map((code) => (
                    <View key={code} style={styles.rateSnapshotCard}>
                      <Text style={styles.rateSnapshotCode}>1 {code}</Text>
                      <Text style={styles.rateSnapshotValue}>
                        {formatRateForCurrency(1, code, settings.currency, exchangeRates, t)}
                      </Text>
                    </View>
                  ))}
                  {!exchangeRates?.rates && (
                    <View style={styles.rateSnapshotCard}>
                      <Text style={styles.rateSnapshotCode}>{t("exchangeRates")}</Text>
                      <Text style={styles.rateSnapshotValue}>{t("ratesUnavailable")}</Text>
                    </View>
                  )}
                </View>
              </View>
              <Text style={styles.profileModalHint}>
                {t("ratesBaseHint")}
              </Text>
            </ScrollView>
          )}

          {visiblePanel === "settings" && (
            <View style={styles.profileModalBody}>
              <SettingOptionGroup
                label={t("theme")}
                onChange={(value) => onUpdateSetting("theme", value)}
                options={themeOptions}
                t={t}
                value={settings.theme}
              />
              <SettingOptionGroup
                label={t("currency")}
                onChange={(value) => onUpdateSetting("currency", value)}
                options={currencyOptions}
                t={t}
                value={settings.currency}
              />
              <SettingOptionGroup
                label={t("language")}
                onChange={(value) => onUpdateSetting("language", value)}
                options={languageOptions}
                t={t}
                value={settings.language}
              />
              <View style={styles.settingsList}>
                <SettingsRow label={t("version")} value="1.0.0" />
              </View>
            </View>
          )}

          {visiblePanel === "preferences" && (
            <View style={styles.profileModalBody}>
              <Text style={styles.profileModalHint}>{t("travelPreferencesMeta")}</Text>
              <PreferenceChipGroup
                onChange={(value) => onUpdateSetting("preferences", value)}
                options={travelPreferenceOptions}
                t={t}
                value={settings.preferences || []}
              />
            </View>
          )}
        </View>
      </View>
    </Modal>
  );
}

function SettingOptionGroup({ label, onChange, options, t, value }) {
  return (
    <View style={styles.settingOptionGroup}>
      <Text style={styles.settingOptionLabel}>{label}</Text>
      <View style={styles.settingOptionRow}>
        {options.map((option) => {
          const isActive = option.value === value;
          return (
            <Pressable
              key={option.value}
              onPress={() => onChange(option.value)}
              style={[styles.settingOptionChip, isActive && styles.settingOptionChipActive]}
            >
              <Text style={[styles.settingOptionText, isActive && styles.settingOptionTextActive]}>
                {option.label || t(option.labelKey)}
              </Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

function PreferenceChipGroup({ onChange, options, t, value }) {
  const selected = Array.isArray(value) ? value : [];
  function togglePreference(preference) {
    const next = selected.includes(preference)
      ? selected.filter((item) => item !== preference)
      : [...selected, preference];
    onChange(next);
  }

  return (
    <View style={styles.settingOptionRow}>
      {options.map((option) => {
        const isActive = selected.includes(option.value);
        return (
          <Pressable
            key={option.value}
            onPress={() => togglePreference(option.value)}
            style={[styles.settingOptionChip, isActive && styles.settingOptionChipActive]}
          >
            <Text style={[styles.settingOptionText, isActive && styles.settingOptionTextActive]}>
              {t(option.labelKey)}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

function MetricCard({ label, value }) {
  return (
    <View style={styles.metricCard}>
      <Text style={styles.metricValue}>{value}</Text>
      <Text style={styles.metricLabel}>{label}</Text>
    </View>
  );
}

function SettingsRow({ label, value }) {
  return (
    <View style={styles.settingsRow}>
      <Text style={styles.settingsLabel}>{label}</Text>
      <Text style={styles.settingsValue}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  safeAreaProvider: {
    flex: 1
  },
  safeArea: {
    flex: 1,
    backgroundColor: colors.page
  },
  safeAreaDark: {
    backgroundColor: "#0B1220"
  },
  keyboard: {
    flex: 1
  },
  shell: {
    flex: 1,
    paddingTop: Platform.OS === "android" ? 28 : 0
  },
  header: {
    alignItems: "center",
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md
  },
  headerCopy: {
    flex: 1,
    paddingRight: spacing.sm
  },
  headerBrandRow: {
    alignItems: "center",
    flexDirection: "row",
    gap: spacing.xs
  },
  headerLogo: {
    borderRadius: 8,
    height: 24,
    width: 24
  },
  kicker: {
    color: colors.blue,
    fontSize: 12,
    fontWeight: "900",
    letterSpacing: 0
  },
  title: {
    color: colors.ink,
    fontSize: 22,
    fontWeight: "900",
    letterSpacing: 0
  },
  titleDark: {
    color: colors.surface
  },
  headerAssistantWrap: {
    alignItems: "center",
    height: 44,
    justifyContent: "center",
    position: "relative",
    width: 44
  },
  aiHintBubble: {
    backgroundColor: colors.ink,
    borderRadius: radii.sm,
    width: 96,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    position: "absolute",
    right: 52,
    top: 5,
    zIndex: 2
  },
  aiHintText: {
    color: colors.surface,
    fontSize: 11,
    fontWeight: "900",
    lineHeight: 14,
    textAlign: "center"
  },
  headerBadge: {
    alignItems: "center",
    backgroundColor: colors.surface,
    borderColor: colors.line,
    borderRadius: 22,
    borderWidth: 1,
    height: 44,
    justifyContent: "center",
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 1,
    shadowRadius: 16,
    width: 44
  },
  headerBadgeText: {
    color: colors.blue,
    fontSize: 9,
    fontWeight: "900",
    marginTop: -2
  },
  headerBadgeDark: {
    backgroundColor: "#111C2F",
    borderColor: "#25344D"
  },
  screen: {
    flex: 1
  },
  onboardingLanguageScreen: {
    flex: 1,
    gap: spacing.lg,
    justifyContent: "center",
    paddingBottom: spacing.xl,
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.xl
  },
  onboardingLanguageBrand: {
    alignItems: "center",
    flexDirection: "row",
    gap: spacing.md
  },
  onboardingLanguageLogo: {
    borderRadius: radii.md,
    height: 68,
    width: 68
  },
  onboardingLanguageBrandCopy: {
    flex: 1,
    gap: 2
  },
  onboardingLanguageKicker: {
    color: colors.teal,
    fontSize: 12,
    fontWeight: "900"
  },
  onboardingLanguageTitle: {
    color: colors.ink,
    fontSize: 28,
    fontWeight: "900",
    letterSpacing: 0,
    lineHeight: 34
  },
  onboardingLanguageText: {
    color: colors.muted,
    fontSize: 15,
    fontWeight: "700",
    lineHeight: 21
  },
  onboardingLanguageList: {
    gap: spacing.sm
  },
  onboardingLanguageOption: {
    alignItems: "center",
    backgroundColor: colors.surface,
    borderColor: colors.line,
    borderRadius: radii.sm,
    borderWidth: 1,
    flexDirection: "row",
    gap: spacing.sm,
    minHeight: 58,
    paddingHorizontal: spacing.md
  },
  onboardingLanguageOptionActive: {
    backgroundColor: colors.sky,
    borderColor: colors.blue
  },
  onboardingLanguageMark: {
    alignItems: "center",
    backgroundColor: colors.page,
    borderColor: colors.line,
    borderRadius: radii.sm,
    borderWidth: 1,
    height: 28,
    justifyContent: "center",
    width: 28
  },
  onboardingLanguageMarkActive: {
    backgroundColor: colors.blue,
    borderColor: colors.blue
  },
  onboardingLanguageOptionText: {
    color: colors.ink,
    flex: 1,
    fontSize: 16,
    fontWeight: "900"
  },
  onboardingLanguageOptionTextActive: {
    color: colors.blueDark
  },
  onboardingSplash: {
    alignItems: "center",
    flex: 1,
    justifyContent: "center",
    paddingHorizontal: spacing.xl
  },
  onboardingSplashLogoWrap: {
    alignItems: "center",
    backgroundColor: "rgba(255, 255, 255, 0.2)",
    borderColor: "rgba(255, 255, 255, 0.34)",
    borderRadius: radii.lg,
    borderWidth: 1,
    height: 136,
    justifyContent: "center",
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 18 },
    shadowOpacity: 1,
    shadowRadius: 30,
    width: 136
  },
  onboardingSplashLogo: {
    borderRadius: radii.md,
    height: 98,
    width: 98
  },
  onboardingSplashCopy: {
    alignItems: "center",
    gap: spacing.xs,
    marginTop: spacing.lg
  },
  onboardingSplashKicker: {
    color: "rgba(255, 255, 255, 0.72)",
    fontSize: 13,
    fontWeight: "900"
  },
  onboardingSplashTitle: {
    color: colors.surface,
    fontSize: 26,
    fontWeight: "900",
    letterSpacing: 0,
    lineHeight: 32,
    textAlign: "center"
  },
  onboardingSplashText: {
    color: "rgba(255, 255, 255, 0.82)",
    fontSize: 15,
    fontWeight: "700",
    lineHeight: 21,
    maxWidth: 290,
    textAlign: "center"
  },
  onboardingFrame: {
    flex: 1,
    gap: spacing.sm,
    paddingBottom: spacing.lg,
    paddingHorizontal: spacing.md,
    paddingTop: spacing.sm
  },
  onboardingTopBar: {
    alignItems: "center",
    backgroundColor: colors.surface,
    borderColor: colors.line,
    borderRadius: radii.sm,
    borderWidth: 1,
    flexDirection: "row",
    justifyContent: "space-between",
    minHeight: 46,
    paddingHorizontal: spacing.xs
  },
  onboardingTopButton: {
    alignItems: "center",
    justifyContent: "center",
    minHeight: 40,
    minWidth: 68,
    paddingHorizontal: spacing.sm
  },
  onboardingTopButtonText: {
    color: colors.blue,
    fontSize: 14,
    fontWeight: "900"
  },
  onboardingTopPlaceholder: {
    minWidth: 68
  },
  onboardingMiniBrand: {
    alignItems: "center",
    flexDirection: "row",
    gap: spacing.xs
  },
  onboardingMiniLogo: {
    borderRadius: radii.sm,
    height: 30,
    width: 30
  },
  onboardingMiniBrandText: {
    color: colors.ink,
    fontSize: 13,
    fontWeight: "900"
  },
  onboardingPage: {
    flex: 1,
    gap: spacing.md
  },
  onboardingIntroContent: {
    flexGrow: 1,
    gap: spacing.md,
    paddingBottom: spacing.md
  },
  onboardingProgressRow: {
    alignItems: "center",
    flexDirection: "row",
    gap: spacing.xs
  },
  onboardingProgressDot: {
    backgroundColor: colors.line,
    borderRadius: 999,
    height: 8,
    width: 22
  },
  onboardingProgressDotActive: {
    backgroundColor: colors.teal,
    width: 34
  },
  onboardingProgressText: {
    color: colors.muted,
    fontSize: 12,
    fontWeight: "900",
    marginLeft: "auto"
  },
  onboardingVisualCard: {
    borderRadius: radii.lg,
    minHeight: 214,
    overflow: "hidden",
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 1,
    shadowRadius: 24
  },
  onboardingVisualGradient: {
    flex: 1,
    gap: spacing.md,
    justifyContent: "space-between",
    minHeight: 214,
    padding: spacing.md
  },
  onboardingVisualHeader: {
    alignItems: "center",
    flexDirection: "row",
    justifyContent: "space-between"
  },
  onboardingVisualIcon: {
    alignItems: "center",
    backgroundColor: "rgba(255, 255, 255, 0.18)",
    borderColor: "rgba(255, 255, 255, 0.22)",
    borderRadius: radii.sm,
    borderWidth: 1,
    height: 48,
    justifyContent: "center",
    width: 48
  },
  onboardingVisualMetric: {
    alignItems: "flex-end"
  },
  onboardingVisualMetricLabel: {
    color: "rgba(255, 255, 255, 0.76)",
    fontSize: 11,
    fontWeight: "900"
  },
  onboardingVisualMetricValue: {
    color: colors.surface,
    fontSize: 18,
    fontWeight: "900",
    marginTop: 2
  },
  onboardingMockPanel: {
    backgroundColor: "rgba(255, 255, 255, 0.94)",
    borderColor: "rgba(255, 255, 255, 0.6)",
    borderRadius: radii.md,
    borderWidth: 1,
    gap: spacing.sm,
    padding: spacing.md
  },
  onboardingMockPanelHeader: {
    alignItems: "center",
    flexDirection: "row",
    gap: spacing.sm
  },
  onboardingMockLogo: {
    borderRadius: radii.sm,
    height: 38,
    width: 38
  },
  onboardingMockTitleBlock: {
    flex: 1
  },
  onboardingMockTitle: {
    color: colors.ink,
    fontSize: 15,
    fontWeight: "900"
  },
  onboardingMockMeta: {
    color: colors.muted,
    fontSize: 12,
    fontWeight: "800",
    marginTop: 2
  },
  onboardingMockRoute: {
    alignItems: "center",
    flexDirection: "row",
    gap: spacing.xs,
    minHeight: 20
  },
  onboardingMockDot: {
    backgroundColor: colors.teal,
    borderRadius: 999,
    height: 10,
    width: 10
  },
  onboardingMockLine: {
    backgroundColor: colors.line,
    flex: 1,
    height: 3
  },
  onboardingMockChips: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: spacing.xs
  },
  onboardingMockChip: {
    backgroundColor: colors.sky,
    borderRadius: radii.sm,
    minHeight: 28,
    justifyContent: "center",
    paddingHorizontal: spacing.sm
  },
  onboardingMockChipText: {
    color: colors.blue,
    fontSize: 11,
    fontWeight: "900"
  },
  onboardingVisualFooter: {
    flexDirection: "row",
    gap: spacing.xs
  },
  onboardingVisualBarWide: {
    backgroundColor: "rgba(255, 255, 255, 0.58)",
    borderRadius: 999,
    height: 6,
    width: 72
  },
  onboardingVisualBar: {
    backgroundColor: "rgba(255, 255, 255, 0.34)",
    borderRadius: 999,
    height: 6,
    width: 38
  },
  onboardingHero: {
    gap: spacing.xs
  },
  onboardingTitle: {
    color: colors.ink,
    fontSize: 27,
    fontWeight: "900",
    letterSpacing: 0,
    lineHeight: 33
  },
  onboardingText: {
    color: colors.muted,
    fontSize: 15,
    fontWeight: "700",
    lineHeight: 21
  },
  onboardingFeatureGrid: {
    gap: spacing.sm
  },
  onboardingFeatureCard: {
    alignItems: "center",
    backgroundColor: colors.surface,
    borderColor: colors.line,
    borderRadius: radii.sm,
    borderWidth: 1,
    flexDirection: "row",
    gap: spacing.sm,
    minHeight: 58,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm
  },
  onboardingFeatureIcon: {
    alignItems: "center",
    backgroundColor: colors.mint,
    borderRadius: radii.sm,
    height: 34,
    justifyContent: "center",
    width: 34
  },
  onboardingFeatureNumber: {
    color: colors.teal,
    fontSize: 13,
    fontWeight: "900"
  },
  onboardingFeatureCopy: {
    flex: 1
  },
  onboardingFeatureTitle: {
    color: colors.ink,
    fontSize: 15,
    fontWeight: "900",
    lineHeight: 20
  },
  onboardingNextButton: {
    alignItems: "center",
    backgroundColor: colors.blueDark,
    borderRadius: radii.sm,
    flexDirection: "row",
    gap: spacing.xs,
    justifyContent: "center",
    marginTop: "auto",
    minHeight: 50,
    paddingHorizontal: spacing.md
  },
  onboardingNextButtonText: {
    color: colors.surface,
    fontSize: 15,
    fontWeight: "900"
  },
  onboardingAuthContent: {
    gap: spacing.md,
    paddingBottom: spacing.lg
  },
  onboardingAuthHero: {
    borderRadius: radii.lg,
    gap: spacing.md,
    overflow: "hidden",
    padding: spacing.md
  },
  onboardingAuthLogoWrap: {
    alignItems: "center",
    backgroundColor: "rgba(255, 255, 255, 0.18)",
    borderColor: "rgba(255, 255, 255, 0.26)",
    borderRadius: radii.md,
    borderWidth: 1,
    height: 64,
    justifyContent: "center",
    width: 64
  },
  onboardingAuthLogo: {
    borderRadius: radii.sm,
    height: 46,
    width: 46
  },
  onboardingAuthHeroCopy: {
    gap: 2
  },
  onboardingAuthKicker: {
    color: "rgba(255, 255, 255, 0.72)",
    fontSize: 12,
    fontWeight: "900"
  },
  onboardingAuthHeroTitle: {
    color: colors.surface,
    fontSize: 24,
    fontWeight: "900",
    lineHeight: 30
  },
  onboardingAuthBadges: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: spacing.xs
  },
  onboardingAuthBadge: {
    alignItems: "center",
    backgroundColor: "rgba(255, 255, 255, 0.92)",
    borderRadius: radii.sm,
    flexDirection: "row",
    gap: spacing.xs,
    minHeight: 34,
    paddingHorizontal: spacing.sm
  },
  onboardingAuthBadgeText: {
    color: colors.ink,
    fontSize: 11,
    fontWeight: "900"
  },
  agreementPanel: {
    backgroundColor: colors.surface,
    borderColor: colors.line,
    borderRadius: radii.sm,
    borderWidth: 1,
    gap: spacing.sm,
    padding: spacing.md
  },
  agreementTitle: {
    color: colors.ink,
    fontSize: 16,
    fontWeight: "900"
  },
  agreementRow: {
    alignItems: "center",
    backgroundColor: colors.page,
    borderColor: colors.line,
    borderRadius: radii.sm,
    borderWidth: 1,
    flexDirection: "row",
    gap: spacing.sm,
    minHeight: 52,
    paddingHorizontal: spacing.sm
  },
  agreementCheck: {
    alignItems: "center",
    backgroundColor: colors.page,
    borderColor: colors.line,
    borderRadius: radii.sm,
    borderWidth: 1,
    height: 28,
    justifyContent: "center",
    width: 28
  },
  agreementCheckActive: {
    backgroundColor: colors.blue,
    borderColor: colors.blue
  },
  agreementLabel: {
    color: colors.ink,
    flex: 1,
    fontSize: 13,
    fontWeight: "800",
    lineHeight: 18
  },
  agreementHint: {
    color: colors.coral,
    fontSize: 12,
    fontWeight: "800",
    lineHeight: 17
  },
  guestEntryButton: {
    alignItems: "center",
    backgroundColor: colors.sky,
    borderColor: colors.line,
    borderRadius: radii.sm,
    borderWidth: 1,
    flexDirection: "row",
    gap: spacing.sm,
    justifyContent: "center",
    minHeight: 48,
    paddingHorizontal: spacing.md
  },
  guestEntryButtonText: {
    color: colors.blue,
    fontSize: 15,
    fontWeight: "900"
  },
  scrollContent: {
    gap: spacing.md,
    paddingBottom: 28,
    paddingHorizontal: spacing.lg
  },
  hero: {
    borderRadius: radii.lg,
    gap: spacing.lg,
    minHeight: 178,
    overflow: "hidden",
    padding: spacing.lg
  },
  heroCopy: {
    gap: spacing.xs
  },
  heroEyebrow: {
    color: colors.teal,
    fontSize: 13,
    fontWeight: "800"
  },
  heroTitle: {
    color: colors.ink,
    fontSize: 28,
    fontWeight: "900",
    letterSpacing: 0,
    lineHeight: 34,
    maxWidth: 280
  },
  heroText: {
    color: colors.muted,
    fontSize: 15,
    lineHeight: 21,
    maxWidth: 290
  },
  heroButton: {
    alignItems: "center",
    alignSelf: "flex-start",
    backgroundColor: colors.blue,
    borderRadius: radii.sm,
    flexDirection: "row",
    gap: spacing.sm,
    minHeight: 44,
    paddingHorizontal: spacing.md
  },
  heroButtonText: {
    color: colors.surface,
    fontSize: 15,
    fontWeight: "800"
  },
  discoverIntroCard: {
    alignItems: "center",
    backgroundColor: colors.mint,
    borderColor: "rgba(14, 165, 163, 0.28)",
    borderRadius: radii.md,
    borderWidth: 1,
    flexDirection: "row",
    gap: spacing.sm,
    padding: spacing.md
  },
  discoverIntroIcon: {
    alignItems: "center",
    backgroundColor: colors.surface,
    borderRadius: radii.sm,
    height: 46,
    justifyContent: "center",
    width: 46
  },
  discoverIntroCopy: {
    flex: 1
  },
  discoverIntroEyebrow: {
    color: colors.teal,
    fontSize: 11,
    fontWeight: "900",
    textTransform: "uppercase"
  },
  discoverIntroTitle: {
    color: colors.blueDark,
    fontSize: 18,
    fontWeight: "900"
  },
  discoverIntroText: {
    color: colors.ink,
    fontSize: 12,
    fontWeight: "700",
    lineHeight: 17,
    marginTop: 2
  },
  discoverIntroButton: {
    alignItems: "center",
    backgroundColor: colors.teal,
    borderRadius: radii.sm,
    height: 44,
    justifyContent: "center",
    width: 44
  },
  mapHero: {
    borderRadius: radii.lg,
    justifyContent: "center",
    minHeight: 150,
    padding: spacing.lg
  },
  mapHeroCopy: {
    gap: spacing.xs
  },
  mapHeroTitle: {
    color: colors.surface,
    fontSize: 25,
    fontWeight: "900",
    lineHeight: 31
  },
  mapHeroHint: {
    color: "rgba(255, 255, 255, 0.78)",
    fontSize: 13,
    fontWeight: "700",
    lineHeight: 18
  },
  mapPanel: {
    backgroundColor: colors.surface,
    borderColor: colors.line,
    borderRadius: radii.md,
    borderWidth: 1,
    gap: spacing.md,
    padding: spacing.md
  },
  worldMap: {
    aspectRatio: 1.6,
    backgroundColor: colors.sky,
    borderRadius: radii.md,
    overflow: "hidden",
    position: "relative"
  },
  mapGuideLine: {
    backgroundColor: "rgba(27, 112, 176, 0.16)",
    borderRadius: 999,
    height: 120,
    position: "absolute",
    transform: [{ rotate: "-12deg" }],
    width: "110%"
  },
  mapGuideLineOne: {
    left: "-10%",
    top: "15%"
  },
  mapGuideLineTwo: {
    left: "4%",
    top: "52%",
    transform: [{ rotate: "9deg" }]
  },
  mapPin: {
    alignItems: "center",
    backgroundColor: colors.surface,
    borderColor: colors.blue,
    borderRadius: 999,
    borderWidth: 1,
    height: 30,
    justifyContent: "center",
    marginLeft: -15,
    marginTop: -15,
    position: "absolute",
    width: 30
  },
  mapPinActive: {
    backgroundColor: colors.blue,
    transform: [{ scale: 1.16 }]
  },
  mapPinFavorite: {
    borderColor: colors.coral,
    borderWidth: 2
  },
  mapFocusCard: {
    alignItems: "center",
    backgroundColor: colors.page,
    borderRadius: radii.sm,
    flexDirection: "row",
    gap: spacing.sm,
    padding: spacing.sm
  },
  mapFocusImage: {
    borderRadius: radii.sm,
    height: 70,
    width: 70
  },
  mapFocusCopy: {
    flex: 1
  },
  mapFocusTitle: {
    color: colors.ink,
    fontSize: 17,
    fontWeight: "900"
  },
  mapFocusMeta: {
    color: colors.blue,
    fontSize: 13,
    fontWeight: "900",
    marginTop: 3
  },
  mapFocusHint: {
    color: colors.muted,
    fontSize: 11,
    fontWeight: "700",
    lineHeight: 16,
    marginTop: 4
  },
  mapActionRow: {
    flexDirection: "row",
    gap: spacing.sm
  },
  comparePanel: {
    backgroundColor: colors.surface,
    borderColor: colors.line,
    borderRadius: radii.md,
    borderWidth: 1,
    gap: spacing.md,
    padding: spacing.md
  },
  filterPanel: {
    backgroundColor: colors.surface,
    borderColor: colors.line,
    borderRadius: radii.md,
    borderWidth: 1,
    gap: spacing.sm,
    padding: spacing.md
  },
  filterHeader: {
    alignItems: "center",
    flexDirection: "row",
    justifyContent: "space-between"
  },
  filterTitle: {
    color: colors.ink,
    fontSize: 17,
    fontWeight: "900"
  },
  filterMeta: {
    color: colors.muted,
    fontSize: 12,
    fontWeight: "800",
    marginTop: 2
  },
  filterHeaderIcon: {
    alignItems: "center",
    backgroundColor: colors.sky,
    borderRadius: 999,
    height: 38,
    justifyContent: "center",
    width: 38
  },
  filterDropdownStack: {
    gap: spacing.sm
  },
  filterDropdown: {
    alignItems: "center",
    backgroundColor: colors.page,
    borderColor: colors.line,
    borderRadius: radii.sm,
    borderWidth: 1,
    flexDirection: "row",
    gap: spacing.sm,
    justifyContent: "space-between",
    minHeight: 54,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm
  },
  filterDropdownLeading: {
    flex: 1,
    gap: 3
  },
  filterDropdownLabel: {
    color: colors.muted,
    fontSize: 10,
    fontWeight: "900",
    textTransform: "uppercase"
  },
  filterDropdownValueRow: {
    alignItems: "center",
    flexDirection: "row",
    gap: spacing.xs
  },
  filterDropdownIcon: {
    alignItems: "center",
    backgroundColor: colors.surface,
    borderRadius: 999,
    height: 24,
    justifyContent: "center",
    width: 24
  },
  filterDropdownValue: {
    color: colors.ink,
    flex: 1,
    fontSize: 15,
    fontWeight: "900"
  },
  filterGroupLabel: {
    color: colors.muted,
    fontSize: 11,
    fontWeight: "900",
    marginTop: spacing.xs,
    textTransform: "uppercase"
  },
  filterChipWrap: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: spacing.xs
  },
  filterChip: {
    alignItems: "center",
    backgroundColor: colors.page,
    borderColor: colors.line,
    borderRadius: radii.sm,
    borderWidth: 1,
    flexDirection: "row",
    gap: spacing.xs,
    justifyContent: "center",
    minHeight: 38,
    paddingHorizontal: spacing.sm
  },
  filterChipActive: {
    backgroundColor: colors.sky,
    borderColor: colors.blue
  },
  filterChipIcon: {
    alignItems: "center",
    backgroundColor: colors.surface,
    borderRadius: 999,
    height: 22,
    justifyContent: "center",
    width: 22
  },
  filterChipIconActive: {
    backgroundColor: colors.surface
  },
  filterChipText: {
    color: colors.ink,
    fontSize: 12,
    fontWeight: "900"
  },
  filterChipTextActive: {
    color: colors.blue
  },
  clearCompareButton: {
    backgroundColor: colors.blush,
    borderRadius: 999,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs
  },
  clearCompareText: {
    color: colors.coral,
    fontSize: 12,
    fontWeight: "900"
  },
  compareHint: {
    color: colors.muted,
    fontSize: 12,
    fontWeight: "700",
    lineHeight: 17,
    marginTop: 2,
    maxWidth: 230
  },
  compareChipRow: {
    gap: spacing.xs,
    paddingRight: spacing.lg
  },
  compareChip: {
    backgroundColor: colors.page,
    borderColor: colors.line,
    borderRadius: 999,
    borderWidth: 1,
    justifyContent: "center",
    minHeight: 38,
    paddingHorizontal: spacing.md
  },
  compareChipActive: {
    backgroundColor: colors.blue,
    borderColor: colors.blue
  },
  compareChipText: {
    color: colors.ink,
    fontSize: 13,
    fontWeight: "900"
  },
  compareChipTextActive: {
    color: colors.surface
  },
  compareCard: {
    backgroundColor: colors.page,
    borderRadius: radii.sm,
    gap: spacing.sm,
    padding: spacing.md
  },
  compareCardTop: {
    alignItems: "center",
    flexDirection: "row",
    justifyContent: "space-between"
  },
  compareCity: {
    color: colors.ink,
    fontSize: 18,
    fontWeight: "900"
  },
  compareCountry: {
    color: colors.muted,
    fontSize: 12,
    fontWeight: "800",
    marginTop: 2
  },
  compareRating: {
    color: colors.blue,
    fontSize: 15,
    fontWeight: "900"
  },
  compareMetricGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: spacing.xs
  },
  miniMetric: {
    backgroundColor: colors.surface,
    borderColor: colors.line,
    borderRadius: radii.sm,
    borderWidth: 1,
    flexBasis: "48%",
    flexGrow: 1,
    gap: 2,
    minHeight: 58,
    padding: spacing.sm
  },
  miniMetricLabel: {
    color: colors.muted,
    fontSize: 10,
    fontWeight: "900"
  },
  miniMetricValue: {
    color: colors.ink,
    fontSize: 12,
    fontWeight: "900",
    lineHeight: 16
  },
  ratesTicker: {
    alignItems: "center",
    backgroundColor: colors.ink,
    borderRadius: radii.sm,
    flexDirection: "row",
    gap: spacing.sm,
    minHeight: 40,
    overflow: "hidden",
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs
  },
  ratesTickerHeader: {
    alignItems: "center",
    flexDirection: "row",
    justifyContent: "space-between"
  },
  ratesTickerTitleWrap: {
    alignItems: "center",
    flexDirection: "row",
    flexShrink: 0,
    gap: 4,
    maxWidth: 92
  },
  ratesTickerTitle: {
    color: colors.surface,
    fontSize: 11,
    fontWeight: "900"
  },
  ratesTickerRefreshButton: {
    alignItems: "center",
    backgroundColor: "rgba(255, 255, 255, 0.16)",
    borderRadius: 999,
    height: 28,
    justifyContent: "center",
    width: 28
  },
  ratesRefreshButton: {
    alignItems: "center",
    backgroundColor: colors.sky,
    borderRadius: 999,
    height: 34,
    justifyContent: "center",
    width: 34
  },
  ratesTickerTrack: {
    alignSelf: "flex-start",
    flexDirection: "row"
  },
  ratesTickerViewport: {
    flex: 1,
    height: 24,
    justifyContent: "center",
    overflow: "hidden"
  },
  ratesTickerGroup: {
    alignItems: "center",
    flexDirection: "row",
    gap: spacing.xs,
    paddingRight: spacing.xs
  },
  ratesTickerItem: {
    alignItems: "center",
    backgroundColor: "rgba(255, 255, 255, 0.13)",
    borderColor: "rgba(255, 255, 255, 0.12)",
    borderRadius: 999,
    borderWidth: 1,
    flexDirection: "row",
    gap: 4,
    height: 24,
    paddingHorizontal: spacing.sm
  },
  ratesTickerCode: {
    color: "rgba(255, 255, 255, 0.68)",
    fontSize: 10,
    fontWeight: "900"
  },
  ratesTickerValue: {
    color: colors.surface,
    fontSize: 11,
    fontWeight: "900"
  },
  ratesTickerText: {
    color: colors.surface,
    fontSize: 13,
    fontWeight: "900"
  },
  rateChip: {
    backgroundColor: colors.page,
    borderColor: colors.line,
    borderRadius: radii.sm,
    borderWidth: 1,
    minWidth: 92,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm
  },
  rateCode: {
    color: colors.muted,
    fontSize: 12,
    fontWeight: "900"
  },
  rateValue: {
    color: colors.ink,
    fontSize: 16,
    fontWeight: "900",
    marginTop: 2
  },
  sectionHeader: {
    alignItems: "center",
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: spacing.xs
  },
  sectionTitle: {
    color: colors.ink,
    fontSize: 20,
    fontWeight: "900"
  },
  sectionMeta: {
    color: colors.muted,
    fontSize: 13,
    fontWeight: "700"
  },
  destinationCard: {
    backgroundColor: colors.surface,
    borderColor: colors.line,
    borderRadius: radii.md,
    borderWidth: 1,
    overflow: "hidden"
  },
  destinationCardSelected: {
    borderColor: colors.blue
  },
  destinationMedia: {
    height: 168,
    justifyContent: "space-between",
    padding: spacing.md
  },
  destinationImage: {
    resizeMode: "cover"
  },
  mediaShade: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(8, 20, 38, 0.2)"
  },
  destinationTopRow: {
    alignItems: "center",
    flexDirection: "row",
    justifyContent: "space-between"
  },
  destinationPill: {
    alignItems: "center",
    backgroundColor: "rgba(255, 255, 255, 0.92)",
    borderRadius: 999,
    flexDirection: "row",
    gap: spacing.xs,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs
  },
  destinationPillText: {
    color: colors.blueDark,
    fontSize: 12,
    fontWeight: "800"
  },
  destinationTopActions: {
    alignItems: "center",
    flexDirection: "row",
    gap: spacing.xs
  },
  ratingBadge: {
    alignItems: "center",
    backgroundColor: "rgba(255, 255, 255, 0.92)",
    borderRadius: 999,
    flexDirection: "row",
    gap: 4,
    minHeight: 30,
    paddingHorizontal: spacing.sm
  },
  ratingBadgeText: {
    color: colors.blueDark,
    fontSize: 12,
    fontWeight: "900"
  },
  favoriteButton: {
    alignItems: "center",
    backgroundColor: "rgba(8, 20, 38, 0.28)",
    borderRadius: 999,
    height: 34,
    justifyContent: "center",
    width: 34
  },
  destinationCaption: {
    gap: spacing.xs,
    paddingHorizontal: spacing.md,
    paddingTop: spacing.md
  },
  destinationName: {
    color: colors.ink,
    fontSize: 20,
    fontWeight: "900",
    lineHeight: 25
  },
  destinationSummary: {
    color: colors.muted,
    fontSize: 14,
    lineHeight: 20
  },
  tagRow: {
    alignItems: "center",
    flexDirection: "row",
    gap: spacing.xs,
    justifyContent: "space-between",
    padding: spacing.md
  },
  tagList: {
    flex: 1,
    flexDirection: "row",
    flexWrap: "wrap",
    gap: spacing.xs
  },
  tag: {
    backgroundColor: colors.sky,
    borderRadius: 999,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs
  },
  tagText: {
    color: colors.blueDark,
    fontSize: 12,
    fontWeight: "800"
  },
  tagRatingBadge: {
    alignItems: "center",
    backgroundColor: colors.page,
    borderColor: colors.line,
    borderRadius: 999,
    borderWidth: 1,
    flexDirection: "row",
    gap: 4,
    minHeight: 30,
    paddingHorizontal: spacing.sm
  },
  tagRatingText: {
    color: colors.blueDark,
    fontSize: 12,
    fontWeight: "900"
  },
  travelInfoRow: {
    flexDirection: "row",
    gap: spacing.xs,
    paddingHorizontal: spacing.md,
    paddingBottom: spacing.sm
  },
  travelInfoChip: {
    backgroundColor: colors.page,
    borderColor: colors.line,
    borderRadius: radii.sm,
    borderWidth: 1,
    flex: 1,
    minHeight: 46,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs
  },
  travelInfoLabelRow: {
    alignItems: "center",
    flexDirection: "row",
    gap: 3
  },
  travelInfoLabel: {
    color: colors.muted,
    fontSize: 10,
    fontWeight: "900"
  },
  travelInfoValue: {
    color: colors.ink,
    fontSize: 12,
    fontWeight: "900",
    marginTop: 2
  },
  destinationActions: {
    alignItems: "center",
    borderTopColor: colors.line,
    borderTopWidth: 1,
    flexDirection: "row",
    gap: spacing.sm,
    padding: spacing.md,
    paddingTop: spacing.sm
  },
  detailButton: {
    alignItems: "center",
    backgroundColor: colors.sky,
    borderRadius: radii.sm,
    flex: 1,
    flexDirection: "row",
    gap: spacing.xs,
    justifyContent: "center",
    minHeight: 42,
    paddingHorizontal: spacing.md
  },
  detailButtonText: {
    color: colors.blue,
    fontSize: 14,
    fontWeight: "900"
  },
  compareSmallButton: {
    alignItems: "center",
    backgroundColor: colors.page,
    borderColor: colors.line,
    borderRadius: radii.sm,
    borderWidth: 1,
    flex: 0.9,
    justifyContent: "center",
    minHeight: 42,
    paddingHorizontal: spacing.xs
  },
  compareSmallButtonActive: {
    backgroundColor: colors.mint,
    borderColor: colors.teal
  },
  compareSmallButtonText: {
    color: colors.ink,
    fontSize: 12,
    fontWeight: "900"
  },
  compareSmallButtonTextActive: {
    color: colors.teal
  },
  planButtonSmall: {
    alignItems: "center",
    backgroundColor: colors.blue,
    borderRadius: radii.sm,
    flex: 1,
    flexDirection: "row",
    gap: spacing.xs,
    justifyContent: "center",
    minHeight: 42,
    paddingHorizontal: spacing.md
  },
  planButtonSmallText: {
    color: colors.surface,
    fontSize: 14,
    fontWeight: "900"
  },
  detailScrollContent: {
    gap: spacing.md,
    paddingBottom: 28,
    paddingHorizontal: spacing.lg
  },
  detailHero: {
    borderRadius: radii.lg,
    overflow: "hidden"
  },
  detailHeroMedia: {
    height: 300,
    justifyContent: "flex-end",
    padding: spacing.md
  },
  detailHeroImage: {
    resizeMode: "cover"
  },
  detailHeroShade: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(5, 14, 28, 0.42)"
  },
  detailTopBar: {
    alignItems: "center",
    flexDirection: "row",
    gap: spacing.sm,
    minHeight: 42
  },
  detailBackButton: {
    alignItems: "center",
    backgroundColor: colors.surface,
    borderColor: colors.line,
    borderRadius: 999,
    borderWidth: 1,
    flexDirection: "row",
    gap: spacing.xs,
    minHeight: 36,
    paddingLeft: spacing.sm,
    paddingRight: spacing.md
  },
  detailBackIcon: {
    transform: [{ rotate: "180deg" }]
  },
  detailBackText: {
    color: colors.blue,
    fontSize: 13,
    fontWeight: "900"
  },
  detailTopBarTitle: {
    color: colors.ink,
    flex: 1,
    fontSize: 16,
    fontWeight: "900"
  },
  detailHeroCopy: {
    gap: spacing.xs
  },
  detailEyebrow: {
    alignSelf: "flex-start",
    backgroundColor: "rgba(255, 255, 255, 0.92)",
    borderRadius: 999,
    color: colors.blueDark,
    fontSize: 12,
    fontWeight: "900",
    overflow: "hidden",
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs
  },
  detailTitle: {
    color: colors.surface,
    fontSize: 31,
    fontWeight: "900",
    letterSpacing: 0,
    lineHeight: 37
  },
  detailSummary: {
    color: "rgba(255, 255, 255, 0.92)",
    fontSize: 15,
    lineHeight: 22
  },
  detailMetricGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: spacing.sm
  },
  detailMetricCard: {
    backgroundColor: colors.surface,
    borderColor: colors.line,
    borderRadius: radii.md,
    borderWidth: 1,
    flexBasis: "48%",
    flexGrow: 1,
    gap: spacing.xs,
    minHeight: 108,
    padding: spacing.md
  },
  detailMetricLabel: {
    color: colors.muted,
    fontSize: 12,
    fontWeight: "800"
  },
  detailMetricValue: {
    color: colors.ink,
    fontSize: 16,
    fontWeight: "900",
    lineHeight: 21
  },
  travelNotice: {
    backgroundColor: colors.mint,
    borderRadius: radii.md,
    gap: spacing.xs,
    padding: spacing.md
  },
  travelNoticeTitle: {
    color: colors.teal,
    fontSize: 14,
    fontWeight: "900"
  },
  travelNoticeText: {
    color: colors.ink,
    fontSize: 13,
    fontWeight: "700",
    lineHeight: 19
  },
  detailPanel: {
    backgroundColor: colors.surface,
    borderColor: colors.line,
    borderRadius: radii.md,
    borderWidth: 1,
    gap: spacing.sm,
    padding: spacing.md
  },
  detailSectionTitle: {
    color: colors.ink,
    fontSize: 18,
    fontWeight: "900",
    marginBottom: spacing.xs
  },
  detailBulletRow: {
    alignItems: "flex-start",
    flexDirection: "row",
    gap: spacing.sm
  },
  detailBulletDot: {
    backgroundColor: colors.teal,
    borderRadius: 5,
    height: 10,
    marginTop: 5,
    width: 10
  },
  detailBulletText: {
    color: colors.muted,
    flex: 1,
    fontSize: 14,
    lineHeight: 20
  },
  detailPlanRow: {
    alignItems: "flex-start",
    flexDirection: "row",
    gap: spacing.sm
  },
  detailPlanIcon: {
    alignItems: "center",
    backgroundColor: colors.sky,
    borderRadius: radii.sm,
    height: 36,
    justifyContent: "center",
    width: 36
  },
  detailPlanCopy: {
    flex: 1,
    gap: 2
  },
  detailPlanLabel: {
    color: colors.ink,
    fontSize: 14,
    fontWeight: "900"
  },
  detailPlanText: {
    color: colors.muted,
    fontSize: 14,
    lineHeight: 20
  },
  reviewHeader: {
    alignItems: "center",
    flexDirection: "row",
    justifyContent: "space-between"
  },
  ratingRow: {
    flexDirection: "row",
    gap: spacing.xs
  },
  ratingPill: {
    alignItems: "center",
    backgroundColor: colors.page,
    borderColor: colors.line,
    borderRadius: 999,
    borderWidth: 1,
    height: 36,
    justifyContent: "center",
    width: 36
  },
  ratingPillActive: {
    backgroundColor: colors.blue,
    borderColor: colors.blue
  },
  ratingPillText: {
    color: colors.ink,
    fontSize: 13,
    fontWeight: "900"
  },
  ratingPillTextActive: {
    color: colors.surface
  },
  reviewCard: {
    backgroundColor: colors.page,
    borderRadius: radii.sm,
    gap: spacing.xs,
    padding: spacing.md
  },
  reviewTopRow: {
    alignItems: "center",
    flexDirection: "row",
    justifyContent: "space-between"
  },
  reviewAuthor: {
    color: colors.ink,
    fontSize: 13,
    fontWeight: "900"
  },
  reviewRating: {
    color: colors.blue,
    fontSize: 13,
    fontWeight: "900"
  },
  reviewText: {
    color: colors.muted,
    fontSize: 14,
    fontWeight: "700",
    lineHeight: 20
  },
  detailTagRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: spacing.xs
  },
  detailPrimaryButton: {
    alignItems: "center",
    backgroundColor: colors.blue,
    borderRadius: radii.sm,
    flexDirection: "row",
    gap: spacing.sm,
    justifyContent: "center",
    minHeight: 50,
    paddingHorizontal: spacing.md
  },
  chipScroller: {
    marginHorizontal: -spacing.lg,
    paddingHorizontal: spacing.lg
  },
  cityChip: {
    backgroundColor: colors.surface,
    borderColor: colors.line,
    borderRadius: 999,
    borderWidth: 1,
    marginRight: spacing.sm,
    minHeight: 42,
    paddingHorizontal: spacing.md,
    justifyContent: "center"
  },
  cityChipActive: {
    backgroundColor: colors.blue,
    borderColor: colors.blue
  },
  cityChipText: {
    color: colors.ink,
    fontSize: 14,
    fontWeight: "800"
  },
  cityChipTextActive: {
    color: colors.surface
  },
  toolPanel: {
    backgroundColor: colors.surface,
    borderColor: colors.line,
    borderRadius: radii.md,
    borderWidth: 1,
    gap: spacing.md,
    padding: spacing.md
  },
  routeInputs: {
    flexDirection: "row",
    gap: spacing.sm
  },
  fieldGroup: {
    flex: 1
  },
  readOnlyField: {
    backgroundColor: colors.page,
    borderColor: colors.line,
    borderRadius: radii.sm,
    borderWidth: 1,
    justifyContent: "center",
    minHeight: 46,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm
  },
  readOnlyFieldText: {
    color: colors.ink,
    fontSize: 15,
    fontWeight: "800"
  },
  selectField: {
    alignItems: "center",
    backgroundColor: colors.page,
    borderColor: colors.line,
    borderRadius: radii.sm,
    borderWidth: 1,
    flexDirection: "row",
    gap: spacing.sm,
    justifyContent: "space-between",
    minHeight: 48,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm
  },
  selectFieldText: {
    color: colors.ink,
    flex: 1,
    fontSize: 15,
    fontWeight: "900"
  },
  routeTextInput: {
    backgroundColor: colors.page,
    borderColor: colors.line,
    borderRadius: radii.sm,
    borderWidth: 1,
    color: colors.ink,
    fontSize: 15,
    fontWeight: "900",
    minHeight: 48,
    paddingHorizontal: spacing.md,
    paddingVertical: Platform.OS === "ios" ? spacing.sm : 7
  },
  durationBand: {
    alignItems: "center",
    backgroundColor: colors.mint,
    borderRadius: radii.sm,
    flexDirection: "row",
    gap: spacing.sm,
    padding: spacing.md
  },
  durationLabel: {
    color: colors.teal,
    fontSize: 12,
    fontWeight: "900"
  },
  durationValue: {
    color: colors.ink,
    fontSize: 15,
    fontWeight: "900",
    lineHeight: 20,
    marginTop: 2
  },
  aiPlannerPanel: {
    backgroundColor: colors.surface,
    borderColor: colors.line,
    borderRadius: radii.md,
    borderWidth: 1,
    gap: spacing.md,
    padding: spacing.md
  },
  aiPlannerHeader: {
    alignItems: "center",
    flexDirection: "row",
    gap: spacing.sm
  },
  aiPlannerIcon: {
    alignItems: "center",
    backgroundColor: colors.blue,
    borderRadius: radii.sm,
    height: 42,
    justifyContent: "center",
    width: 42
  },
  aiPlannerCopy: {
    flex: 1
  },
  aiPlannerTitle: {
    color: colors.ink,
    fontSize: 18,
    fontWeight: "900"
  },
  aiPlannerText: {
    color: colors.muted,
    fontSize: 13,
    fontWeight: "700",
    lineHeight: 18,
    marginTop: 2
  },
  aiPlanResult: {
    gap: spacing.sm
  },
  aiPlanSummary: {
    color: colors.blue,
    fontSize: 14,
    fontWeight: "900",
    lineHeight: 20
  },
  aiDayCard: {
    backgroundColor: colors.page,
    borderRadius: radii.sm,
    gap: spacing.xs,
    padding: spacing.md
  },
  aiDayTitle: {
    color: colors.ink,
    fontSize: 15,
    fontWeight: "900"
  },
  aiDayMetaRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: spacing.xs
  },
  aiDayMetaPill: {
    backgroundColor: colors.surface,
    borderColor: colors.line,
    borderRadius: 999,
    borderWidth: 1,
    color: colors.blue,
    fontSize: 11,
    fontWeight: "900",
    overflow: "hidden",
    paddingHorizontal: spacing.sm,
    paddingVertical: 4
  },
  aiDayText: {
    color: colors.muted,
    fontSize: 13,
    fontWeight: "700",
    lineHeight: 19
  },
  aiPlanTip: {
    color: colors.teal,
    fontSize: 12,
    fontWeight: "800",
    lineHeight: 18
  },
  modalBackdrop: {
    backgroundColor: "rgba(16, 32, 50, 0.36)",
    flex: 1,
    justifyContent: "flex-end",
    padding: spacing.md
  },
  sheet: {
    backgroundColor: colors.surface,
    borderRadius: radii.md,
    gap: spacing.xs,
    maxHeight: "78%",
    padding: spacing.md
  },
  calendarSheet: {
    backgroundColor: colors.surface,
    borderRadius: radii.md,
    gap: spacing.md,
    padding: spacing.md
  },
  sheetTitle: {
    color: colors.ink,
    fontSize: 19,
    fontWeight: "900",
    marginBottom: spacing.xs
  },
  optionScroll: {
    maxHeight: 460
  },
  optionRow: {
    borderColor: colors.line,
    borderRadius: radii.sm,
    borderWidth: 1,
    minHeight: 48,
    justifyContent: "center",
    marginBottom: spacing.xs,
    paddingHorizontal: spacing.md
  },
  optionRowActive: {
    backgroundColor: colors.sky,
    borderColor: colors.blue
  },
  optionText: {
    color: colors.ink,
    fontSize: 15,
    fontWeight: "800"
  },
  optionTextActive: {
    color: colors.blue
  },
  calendarHeader: {
    alignItems: "center",
    flexDirection: "row",
    justifyContent: "space-between"
  },
  calendarMonth: {
    color: colors.ink,
    fontSize: 17,
    fontWeight: "900"
  },
  weekRow: {
    flexDirection: "row"
  },
  weekDay: {
    color: colors.muted,
    flex: 1,
    fontSize: 12,
    fontWeight: "900",
    textAlign: "center"
  },
  calendarGrid: {
    flexDirection: "row",
    flexWrap: "wrap"
  },
  calendarDay: {
    alignItems: "center",
    aspectRatio: 1,
    justifyContent: "center",
    width: "14.285%"
  },
  calendarDayActive: {
    backgroundColor: colors.blue,
    borderRadius: 999
  },
  calendarDayDisabled: {
    opacity: 0.28
  },
  calendarDayText: {
    color: colors.ink,
    fontSize: 14,
    fontWeight: "900"
  },
  calendarDayTextActive: {
    color: colors.surface
  },
  calendarDayTextDisabled: {
    color: colors.muted
  },
  dateControl: {
    alignItems: "flex-end",
    flexDirection: "row",
    gap: spacing.sm
  },
  dateInputGroup: {
    flex: 1
  },
  counterRow: {
    alignItems: "center",
    flexDirection: "row",
    justifyContent: "space-between"
  },
  label: {
    color: colors.muted,
    fontSize: 13,
    fontWeight: "800",
    marginBottom: spacing.xs
  },
  counterValue: {
    color: colors.ink,
    fontSize: 24,
    fontWeight: "900"
  },
  stepper: {
    flexDirection: "row",
    gap: spacing.sm
  },
  iconButton: {
    alignItems: "center",
    backgroundColor: colors.page,
    borderColor: colors.line,
    borderRadius: radii.sm,
    borderWidth: 1,
    height: 42,
    justifyContent: "center",
    width: 42
  },
  iconButtonDisabled: {
    opacity: 0.55
  },
  segmented: {
    backgroundColor: colors.page,
    borderRadius: radii.sm,
    flexDirection: "row",
    gap: spacing.xs,
    padding: spacing.xs
  },
  segment: {
    alignItems: "center",
    borderRadius: radii.sm,
    flex: 1,
    minHeight: 40,
    justifyContent: "center",
    paddingHorizontal: spacing.xs
  },
  segmentActive: {
    backgroundColor: colors.surface,
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 1,
    shadowRadius: 10
  },
  segmentText: {
    color: colors.muted,
    fontSize: 13,
    fontWeight: "800",
    textAlign: "center"
  },
  segmentTextActive: {
    color: colors.ink
  },
  estimatePanel: {
    backgroundColor: colors.surface,
    borderColor: colors.line,
    borderRadius: radii.md,
    borderWidth: 1,
    gap: spacing.md,
    padding: spacing.md
  },
  estimateHeader: {
    alignItems: "center",
    flexDirection: "row",
    justifyContent: "space-between"
  },
  estimateCity: {
    color: colors.ink,
    fontSize: 20,
    fontWeight: "900"
  },
  estimateSubtitle: {
    color: colors.muted,
    fontSize: 13,
    fontWeight: "700",
    marginTop: 2
  },
  totalBand: {
    backgroundColor: colors.blush,
    borderRadius: radii.sm,
    padding: spacing.md
  },
  totalLabel: {
    color: colors.coral,
    fontSize: 13,
    fontWeight: "800"
  },
  totalValue: {
    color: colors.ink,
    fontSize: 32,
    fontWeight: "900",
    letterSpacing: 0,
    marginTop: spacing.xs
  },
  emptyEstimateBand: {
    alignItems: "center",
    backgroundColor: colors.sky,
    borderRadius: radii.sm,
    gap: spacing.xs,
    padding: spacing.lg
  },
  emptyEstimateTitle: {
    color: colors.ink,
    fontSize: 18,
    fontWeight: "900",
    textAlign: "center"
  },
  emptyEstimateText: {
    color: colors.muted,
    fontSize: 14,
    fontWeight: "700",
    lineHeight: 20,
    textAlign: "center"
  },
  totalHint: {
    color: colors.muted,
    fontSize: 13,
    fontWeight: "700",
    lineHeight: 18,
    marginTop: spacing.xs
  },
  costRow: {
    alignItems: "center",
    borderBottomColor: colors.line,
    borderBottomWidth: 1,
    flexDirection: "row",
    gap: spacing.md,
    justifyContent: "space-between",
    paddingBottom: spacing.sm
  },
  costLabel: {
    color: colors.muted,
    flex: 0.8,
    fontSize: 14,
    fontWeight: "700"
  },
  costValue: {
    color: colors.ink,
    flex: 1.2,
    fontSize: 15,
    fontWeight: "900",
    lineHeight: 20,
    textAlign: "right"
  },
  calcDots: {
    alignItems: "center",
    flexDirection: "row",
    gap: 4,
    height: 18,
    justifyContent: "center",
    width: 28
  },
  calcDot: {
    borderRadius: 999,
    height: 6,
    width: 6
  },
  calcPanel: {
    alignItems: "center",
    backgroundColor: colors.sky,
    borderRadius: radii.sm,
    gap: spacing.md,
    padding: spacing.lg
  },
  calcOrbWrap: {
    alignItems: "center",
    height: 74,
    justifyContent: "center",
    width: 74
  },
  calcRing: {
    borderColor: colors.blue,
    borderLeftColor: "transparent",
    borderRadius: 999,
    borderWidth: 3,
    height: 72,
    position: "absolute",
    width: 72
  },
  calcOrb: {
    alignItems: "center",
    backgroundColor: colors.surface,
    borderRadius: 999,
    height: 52,
    justifyContent: "center",
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 1,
    shadowRadius: 14,
    width: 52
  },
  calcCopy: {
    alignItems: "center",
    gap: spacing.xs
  },
  calcTitle: {
    color: colors.ink,
    fontSize: 18,
    fontWeight: "900",
    textAlign: "center"
  },
  calcText: {
    color: colors.muted,
    fontSize: 14,
    fontWeight: "700",
    lineHeight: 20,
    textAlign: "center"
  },
  calcStepRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: spacing.xs,
    justifyContent: "center"
  },
  calcStep: {
    backgroundColor: colors.surface,
    borderColor: colors.line,
    borderRadius: 999,
    borderWidth: 1,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs
  },
  calcStepText: {
    color: colors.blue,
    fontSize: 12,
    fontWeight: "900"
  },
  breakdownPanel: {
    backgroundColor: colors.page,
    borderRadius: radii.sm,
    gap: spacing.sm,
    padding: spacing.md
  },
  breakdownRow: {
    gap: spacing.xs
  },
  breakdownTop: {
    alignItems: "center",
    flexDirection: "row",
    justifyContent: "space-between"
  },
  breakdownLabel: {
    color: colors.muted,
    fontSize: 13,
    fontWeight: "800"
  },
  breakdownValue: {
    color: colors.ink,
    fontSize: 13,
    fontWeight: "900"
  },
  breakdownTrack: {
    backgroundColor: colors.line,
    borderRadius: 999,
    height: 8,
    overflow: "hidden"
  },
  breakdownFill: {
    backgroundColor: colors.blue,
    borderRadius: 999,
    height: 8
  },
  sourcePanel: {
    borderColor: colors.line,
    borderRadius: radii.sm,
    borderWidth: 1,
    gap: spacing.xs,
    padding: spacing.md
  },
  sourceRow: {
    alignItems: "center",
    flexDirection: "row",
    gap: spacing.sm
  },
  sourceDot: {
    borderRadius: 999,
    height: 8,
    width: 8
  },
  sourceDotLive: {
    backgroundColor: colors.teal
  },
  sourceDotFallback: {
    backgroundColor: colors.amber
  },
  sourceText: {
    color: colors.muted,
    flex: 1,
    fontSize: 12,
    fontWeight: "800",
    lineHeight: 17
  },
  primaryButton: {
    alignItems: "center",
    backgroundColor: colors.blue,
    borderRadius: radii.sm,
    flexDirection: "row",
    gap: spacing.sm,
    justifyContent: "center",
    minHeight: 48,
    paddingHorizontal: spacing.md
  },
  primaryButtonText: {
    color: colors.surface,
    fontSize: 15,
    fontWeight: "900"
  },
  buttonDisabled: {
    opacity: 0.65
  },
  emptyState: {
    alignItems: "center",
    flex: 1,
    gap: spacing.sm,
    justifyContent: "center",
    paddingHorizontal: spacing.xl
  },
  emptyTitle: {
    color: colors.ink,
    fontSize: 22,
    fontWeight: "900"
  },
  emptyText: {
    color: colors.muted,
    fontSize: 15,
    lineHeight: 21,
    textAlign: "center"
  },
  emptyStateCompact: {
    backgroundColor: colors.surface,
    borderColor: colors.line,
    borderRadius: radii.md,
    borderWidth: 1,
    padding: spacing.lg
  },
  savedCard: {
    backgroundColor: colors.surface,
    borderColor: colors.line,
    borderRadius: radii.md,
    borderWidth: 1,
    gap: spacing.md,
    padding: spacing.md
  },
  savedHeader: {
    alignItems: "center",
    flexDirection: "row",
    gap: spacing.sm,
    justifyContent: "space-between"
  },
  savedHeaderCopy: {
    flex: 1
  },
  savedTitle: {
    color: colors.ink,
    fontSize: 19,
    fontWeight: "900"
  },
  savedMeta: {
    color: colors.muted,
    fontSize: 13,
    fontWeight: "700",
    marginTop: 2
  },
  deleteButton: {
    alignItems: "center",
    backgroundColor: colors.blush,
    borderRadius: radii.sm,
    height: 42,
    justifyContent: "center",
    width: 42
  },
  savedFacts: {
    gap: spacing.xs
  },
  savedFact: {
    alignItems: "center",
    backgroundColor: colors.page,
    borderRadius: radii.sm,
    flexDirection: "row",
    gap: spacing.sm,
    minHeight: 40,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs
  },
  savedFactText: {
    color: colors.ink,
    flex: 1,
    fontSize: 14,
    fontWeight: "800",
    lineHeight: 19
  },
  savedTimeline: {
    backgroundColor: colors.page,
    borderRadius: radii.sm,
    gap: spacing.xs,
    padding: spacing.md
  },
  savedTimelineTitle: {
    color: colors.ink,
    fontSize: 14,
    fontWeight: "900",
    marginBottom: spacing.xs
  },
  savedTimelineRow: {
    alignItems: "center",
    flexDirection: "row",
    gap: spacing.sm
  },
  savedTimelineIcon: {
    alignItems: "center",
    backgroundColor: colors.surface,
    borderRadius: 999,
    height: 28,
    justifyContent: "center",
    width: 28
  },
  savedTimelineCopy: {
    flex: 1
  },
  savedTimelineLabel: {
    color: colors.muted,
    fontSize: 11,
    fontWeight: "900"
  },
  savedTimelineValue: {
    color: colors.ink,
    fontSize: 13,
    fontWeight: "900"
  },
  savedTotal: {
    alignItems: "center",
    backgroundColor: colors.mint,
    borderRadius: radii.sm,
    flexDirection: "row",
    gap: spacing.sm,
    padding: spacing.md
  },
  savedTotalText: {
    color: colors.ink,
    fontSize: 21,
    fontWeight: "900"
  },
  chatShell: {
    flex: 1,
    paddingHorizontal: spacing.lg
  },
  chatTopBar: {
    alignItems: "center",
    backgroundColor: colors.surface,
    borderColor: colors.line,
    borderRadius: radii.md,
    borderWidth: 1,
    flexDirection: "row",
    gap: spacing.sm,
    marginBottom: spacing.sm,
    padding: spacing.md
  },
  chatAvatar: {
    alignItems: "center",
    backgroundColor: colors.blue,
    borderRadius: 999,
    height: 42,
    justifyContent: "center",
    width: 42
  },
  chatTopCopy: {
    flex: 1
  },
  chatMessages: {
    gap: spacing.sm,
    paddingBottom: spacing.md,
    paddingTop: spacing.xs
  },
  chatBubbleRow: {
    alignItems: "flex-end",
    flexDirection: "row",
    gap: spacing.xs,
    maxWidth: "92%"
  },
  chatBubbleRowUser: {
    alignSelf: "flex-end",
    justifyContent: "flex-end"
  },
  chatBubbleAvatar: {
    alignItems: "center",
    backgroundColor: colors.sky,
    borderRadius: 999,
    height: 26,
    justifyContent: "center",
    width: 26
  },
  chatBubble: {
    borderRadius: 18,
    maxWidth: "100%",
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm
  },
  chatBubbleAi: {
    backgroundColor: colors.surface,
    borderBottomLeftRadius: 6,
    borderColor: colors.line,
    borderWidth: 1
  },
  chatBubbleUser: {
    backgroundColor: colors.blue,
    borderBottomRightRadius: 6
  },
  chatBubbleCity: {
    color: "rgba(255, 255, 255, 0.72)",
    fontSize: 11,
    fontWeight: "900",
    marginBottom: 3
  },
  chatBubbleText: {
    color: colors.ink,
    fontSize: 15,
    lineHeight: 21
  },
  chatBubbleTextUser: {
    color: colors.surface
  },
  chatBubbleTime: {
    alignSelf: "flex-end",
    color: colors.muted,
    fontSize: 10,
    fontWeight: "800",
    marginTop: 5
  },
  chatBubbleTimeUser: {
    color: "rgba(255, 255, 255, 0.72)"
  },
  typingBubble: {
    alignItems: "center",
    flexDirection: "row",
    gap: 5,
    minHeight: 38,
    minWidth: 58
  },
  typingDot: {
    backgroundColor: colors.muted,
    borderRadius: 999,
    height: 6,
    opacity: 0.7,
    width: 6
  },
  chatComposerWrap: {
    alignItems: "flex-end",
    backgroundColor: colors.surface,
    borderColor: colors.line,
    borderRadius: radii.md,
    borderWidth: 1,
    flexDirection: "row",
    gap: spacing.sm,
    marginBottom: spacing.sm,
    padding: spacing.sm
  },
  chatInput: {
    color: colors.ink,
    flex: 1,
    fontSize: 15,
    maxHeight: 112,
    minHeight: 42,
    paddingHorizontal: spacing.sm,
    paddingVertical: Platform.OS === "ios" ? spacing.sm : 7,
    textAlignVertical: "center"
  },
  chatSendButton: {
    alignItems: "center",
    backgroundColor: colors.blue,
    borderRadius: radii.sm,
    height: 42,
    justifyContent: "center",
    width: 42
  },
  chatSendButtonDisabled: {
    backgroundColor: colors.line
  },
  aiPanel: {
    backgroundColor: colors.surface,
    borderColor: colors.line,
    borderRadius: radii.md,
    borderWidth: 1,
    gap: spacing.md,
    padding: spacing.md
  },
  aiHeader: {
    alignItems: "center",
    flexDirection: "row",
    gap: spacing.sm
  },
  aiTitle: {
    color: colors.ink,
    fontSize: 21,
    fontWeight: "900"
  },
  aiMeta: {
    color: colors.muted,
    fontSize: 13,
    fontWeight: "700"
  },
  input: {
    backgroundColor: colors.page,
    borderColor: colors.line,
    borderRadius: radii.sm,
    borderWidth: 1,
    color: colors.ink,
    fontSize: 15,
    minHeight: 46,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm
  },
  textArea: {
    minHeight: 118,
    textAlignVertical: "top"
  },
  replyPanel: {
    backgroundColor: colors.ink,
    borderRadius: radii.md,
    gap: spacing.xs,
    padding: spacing.md
  },
  replyTitle: {
    color: colors.amber,
    fontSize: 13,
    fontWeight: "900"
  },
  replyText: {
    color: colors.surface,
    fontSize: 15,
    lineHeight: 22
  },
  profileHero: {
    borderRadius: radii.lg,
    gap: spacing.lg,
    padding: spacing.lg
  },
  profileHeroTop: {
    alignItems: "center",
    flexDirection: "row",
    gap: spacing.md
  },
  profileHeroAvatar: {
    alignItems: "center",
    backgroundColor: "rgba(255, 255, 255, 0.16)",
    borderColor: "rgba(255, 255, 255, 0.24)",
    borderRadius: radii.md,
    borderWidth: 1,
    height: 56,
    justifyContent: "center",
    overflow: "hidden",
    width: 56
  },
  profileHeroAvatarImage: {
    height: "100%",
    width: "100%"
  },
  profileHeroCopy: {
    flex: 1
  },
  profileEyebrow: {
    color: "rgba(255, 255, 255, 0.72)",
    fontSize: 13,
    fontWeight: "800"
  },
  profileName: {
    color: colors.surface,
    fontSize: 28,
    fontWeight: "900",
    lineHeight: 34
  },
  profileMeta: {
    color: "rgba(255, 255, 255, 0.82)",
    fontSize: 14,
    fontWeight: "700"
  },
  profileHeroStats: {
    backgroundColor: "rgba(255, 255, 255, 0.13)",
    borderColor: "rgba(255, 255, 255, 0.2)",
    borderRadius: radii.md,
    borderWidth: 1,
    flexDirection: "row",
    padding: spacing.sm
  },
  profileHeroStat: {
    alignItems: "center",
    flex: 1,
    gap: 2
  },
  profileHeroStatValue: {
    color: colors.surface,
    fontSize: 17,
    fontWeight: "900"
  },
  profileHeroStatLabel: {
    color: "rgba(255, 255, 255, 0.72)",
    fontSize: 12,
    fontWeight: "800"
  },
  profileGrid: {
    flexDirection: "row",
    gap: spacing.md
  },
  profileShortcutGrid: {
    flexDirection: "row",
    gap: spacing.md
  },
  profileShortcut: {
    backgroundColor: colors.surface,
    borderColor: colors.line,
    borderRadius: radii.md,
    borderWidth: 1,
    flex: 1,
    minHeight: 144,
    padding: spacing.md
  },
  profileShortcutTop: {
    alignItems: "center",
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: spacing.md
  },
  profileShortcutIcon: {
    alignItems: "center",
    backgroundColor: colors.sky,
    borderRadius: radii.sm,
    height: 40,
    justifyContent: "center",
    width: 40
  },
  profileShortcutValue: {
    color: colors.ink,
    fontSize: 25,
    fontWeight: "900"
  },
  profileShortcutLabel: {
    color: colors.ink,
    fontSize: 15,
    fontWeight: "900",
    marginTop: 2
  },
  profileShortcutMeta: {
    color: colors.muted,
    fontSize: 12,
    fontWeight: "700",
    lineHeight: 17,
    marginTop: spacing.xs
  },
  profileSection: {
    gap: spacing.sm
  },
  profileSectionTitle: {
    color: colors.ink,
    fontSize: 18,
    fontWeight: "900"
  },
  profileMenu: {
    backgroundColor: colors.surface,
    borderColor: colors.line,
    borderRadius: radii.md,
    borderWidth: 1,
    overflow: "hidden"
  },
  profileActionRow: {
    alignItems: "center",
    borderBottomColor: colors.line,
    borderBottomWidth: 1,
    flexDirection: "row",
    gap: spacing.sm,
    minHeight: 68,
    paddingHorizontal: spacing.md
  },
  profileActionIcon: {
    alignItems: "center",
    backgroundColor: colors.sky,
    borderRadius: radii.sm,
    height: 40,
    justifyContent: "center",
    width: 40
  },
  profileActionCopy: {
    flex: 1
  },
  profileActionLabel: {
    color: colors.ink,
    fontSize: 15,
    fontWeight: "900"
  },
  profileActionValue: {
    color: colors.muted,
    fontSize: 12,
    fontWeight: "700",
    marginTop: 2
  },
  profileLogoutButton: {
    alignItems: "center",
    backgroundColor: colors.blush,
    borderRadius: radii.md,
    flexDirection: "row",
    gap: spacing.sm,
    justifyContent: "center",
    marginTop: spacing.sm,
    minHeight: 52,
    paddingHorizontal: spacing.md
  },
  profileModalOverlay: {
    backgroundColor: "rgba(16, 32, 50, 0.36)",
    flex: 1,
    justifyContent: "flex-end"
  },
  profileModalBackdrop: {
    flex: 1
  },
  profileModalCard: {
    backgroundColor: colors.surface,
    borderTopLeftRadius: radii.lg,
    borderTopRightRadius: radii.lg,
    gap: spacing.md,
    maxHeight: "72%",
    padding: spacing.lg
  },
  profileModalHeader: {
    alignItems: "center",
    flexDirection: "row",
    justifyContent: "space-between"
  },
  profileModalTitle: {
    color: colors.ink,
    fontSize: 22,
    fontWeight: "900"
  },
  profileModalClose: {
    alignItems: "center",
    backgroundColor: colors.page,
    borderRadius: 18,
    height: 36,
    justifyContent: "center",
    width: 36
  },
  profileModalCloseText: {
    color: colors.muted,
    fontSize: 14,
    fontWeight: "900"
  },
  profileModalBody: {
    gap: spacing.md
  },
  profileEditAvatarRow: {
    alignItems: "center",
    flexDirection: "row",
    gap: spacing.md
  },
  profileEditAvatar: {
    alignItems: "center",
    backgroundColor: colors.sky,
    borderColor: colors.line,
    borderRadius: 28,
    borderWidth: 1,
    height: 56,
    justifyContent: "center",
    overflow: "hidden",
    width: 56
  },
  profileEditAvatarImage: {
    height: "100%",
    width: "100%"
  },
  profileEmptyIcon: {
    alignItems: "center",
    alignSelf: "center",
    backgroundColor: colors.sky,
    borderRadius: radii.md,
    height: 62,
    justifyContent: "center",
    width: 62
  },
  profileEmptyTitle: {
    color: colors.ink,
    fontSize: 20,
    fontWeight: "900",
    textAlign: "center"
  },
  profileEmptyText: {
    color: colors.muted,
    fontSize: 14,
    fontWeight: "700",
    lineHeight: 20,
    textAlign: "center"
  },
  favoriteRouteCard: {
    backgroundColor: colors.page,
    borderRadius: radii.sm,
    gap: spacing.sm,
    padding: spacing.sm
  },
  favoriteRouteMain: {
    alignItems: "center",
    flexDirection: "row",
    gap: spacing.sm
  },
  favoriteRouteImage: {
    borderRadius: radii.sm,
    height: 58,
    width: 58
  },
  favoriteRouteCopy: {
    flex: 1
  },
  favoriteRouteTitle: {
    color: colors.ink,
    fontSize: 15,
    fontWeight: "900"
  },
  favoriteRouteMeta: {
    color: colors.muted,
    fontSize: 12,
    fontWeight: "800",
    marginTop: 3
  },
  favoriteActionRow: {
    flexDirection: "row",
    gap: spacing.xs
  },
  favoritePlanButton: {
    alignItems: "center",
    backgroundColor: colors.blue,
    borderRadius: radii.sm,
    flex: 1,
    flexDirection: "row",
    gap: spacing.xs,
    justifyContent: "center",
    minHeight: 38,
    paddingHorizontal: spacing.sm
  },
  favoritePlanButtonText: {
    color: colors.surface,
    fontSize: 12,
    fontWeight: "900"
  },
  favoriteRemoveButton: {
    alignItems: "center",
    backgroundColor: colors.blush,
    borderRadius: radii.sm,
    flex: 1,
    flexDirection: "row",
    gap: spacing.xs,
    justifyContent: "center",
    minHeight: 38,
    paddingHorizontal: spacing.sm
  },
  favoriteRemoveButtonText: {
    color: colors.coral,
    fontSize: 12,
    fontWeight: "900"
  },
  adminPanelHeader: {
    alignItems: "center",
    flexDirection: "row",
    gap: spacing.sm,
    justifyContent: "space-between"
  },
  adminReviewCard: {
    backgroundColor: colors.page,
    borderRadius: radii.sm,
    gap: spacing.xs,
    padding: spacing.md
  },
  adminReviewActions: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: spacing.xs,
    marginTop: spacing.xs
  },
  adminReviewButton: {
    backgroundColor: colors.sky,
    borderRadius: radii.sm,
    minHeight: 34,
    paddingHorizontal: spacing.sm,
    justifyContent: "center"
  },
  adminReviewButtonText: {
    color: colors.blue,
    fontSize: 12,
    fontWeight: "900"
  },
  adminDeleteButton: {
    alignItems: "center",
    backgroundColor: colors.blush,
    borderRadius: radii.sm,
    flexDirection: "row",
    gap: spacing.xs,
    minHeight: 34,
    paddingHorizontal: spacing.sm
  },
  adminDeleteButtonText: {
    color: colors.coral,
    fontSize: 12,
    fontWeight: "900"
  },
  profileModalHint: {
    color: colors.muted,
    fontSize: 13,
    fontWeight: "700",
    lineHeight: 19
  },
  converterPanel: {
    backgroundColor: colors.page,
    borderColor: colors.line,
    borderRadius: radii.md,
    borderWidth: 1,
    gap: spacing.md,
    padding: spacing.md
  },
  converterHeader: {
    alignItems: "center",
    flexDirection: "row",
    gap: spacing.sm,
    justifyContent: "space-between"
  },
  converterHeaderCopy: {
    flex: 1
  },
  converterAmountRow: {
    alignItems: "center",
    backgroundColor: colors.surface,
    borderColor: colors.line,
    borderRadius: radii.sm,
    borderWidth: 1,
    flexDirection: "row",
    minHeight: 54,
    paddingHorizontal: spacing.md
  },
  converterAmountInput: {
    color: colors.ink,
    flex: 1,
    fontSize: 24,
    fontWeight: "900",
    minHeight: 52
  },
  converterAmountCurrency: {
    color: colors.blue,
    fontSize: 15,
    fontWeight: "900"
  },
  quickAmountRow: {
    alignItems: "center",
    flexDirection: "row",
    flexWrap: "wrap",
    gap: spacing.xs
  },
  quickAmountLabel: {
    color: colors.muted,
    fontSize: 12,
    fontWeight: "900",
    marginRight: spacing.xs
  },
  quickAmountChip: {
    backgroundColor: colors.surface,
    borderColor: colors.line,
    borderRadius: 999,
    borderWidth: 1,
    minHeight: 32,
    paddingHorizontal: spacing.sm,
    justifyContent: "center"
  },
  quickAmountChipText: {
    color: colors.ink,
    fontSize: 12,
    fontWeight: "900"
  },
  swapCurrencyButton: {
    alignItems: "center",
    alignSelf: "flex-start",
    backgroundColor: colors.blush,
    borderRadius: 999,
    flexDirection: "row",
    gap: spacing.xs,
    minHeight: 34,
    paddingHorizontal: spacing.sm
  },
  swapCurrencyText: {
    color: colors.coral,
    fontSize: 12,
    fontWeight: "900"
  },
  converterResult: {
    backgroundColor: colors.mint,
    borderRadius: radii.sm,
    padding: spacing.md
  },
  converterResultLabel: {
    color: colors.teal,
    fontSize: 12,
    fontWeight: "900"
  },
  converterResultValue: {
    color: colors.ink,
    fontSize: 24,
    fontWeight: "900",
    marginTop: 2
  },
  rateSnapshotPanel: {
    backgroundColor: colors.surface,
    borderColor: colors.line,
    borderRadius: radii.md,
    borderWidth: 1,
    gap: spacing.sm,
    padding: spacing.md
  },
  rateSnapshotHeader: {
    alignItems: "center",
    flexDirection: "row",
    justifyContent: "space-between"
  },
  rateSnapshotGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: spacing.xs
  },
  rateSnapshotCard: {
    backgroundColor: colors.page,
    borderColor: colors.line,
    borderRadius: radii.sm,
    borderWidth: 1,
    flexBasis: "48%",
    flexGrow: 1,
    minHeight: 62,
    padding: spacing.sm
  },
  rateSnapshotCode: {
    color: colors.muted,
    fontSize: 11,
    fontWeight: "900"
  },
  rateSnapshotValue: {
    color: colors.ink,
    fontSize: 14,
    fontWeight: "900",
    marginTop: 3
  },
  settingOptionGroup: {
    gap: spacing.sm
  },
  settingOptionLabel: {
    color: colors.ink,
    fontSize: 15,
    fontWeight: "900"
  },
  settingOptionRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: spacing.xs
  },
  settingOptionChip: {
    alignItems: "center",
    backgroundColor: colors.page,
    borderColor: colors.line,
    borderRadius: radii.sm,
    borderWidth: 1,
    minHeight: 40,
    minWidth: 82,
    paddingHorizontal: spacing.md,
    justifyContent: "center"
  },
  settingOptionChipActive: {
    backgroundColor: colors.blue,
    borderColor: colors.blue
  },
  settingOptionText: {
    color: colors.ink,
    fontSize: 13,
    fontWeight: "900"
  },
  settingOptionTextActive: {
    color: colors.surface
  },
  authPanel: {
    backgroundColor: colors.surface,
    borderColor: colors.line,
    borderRadius: radii.md,
    borderWidth: 1,
    gap: spacing.md,
    padding: spacing.md
  },
  authIntroCopy: {
    gap: spacing.xs
  },
  authIntroTitle: {
    color: colors.ink,
    fontSize: 19,
    fontWeight: "900",
    lineHeight: 24
  },
  authIntroText: {
    color: colors.muted,
    fontSize: 13,
    fontWeight: "700",
    lineHeight: 19
  },
  authModeRow: {
    backgroundColor: colors.page,
    borderRadius: radii.sm,
    flexDirection: "row",
    gap: spacing.xs,
    padding: spacing.xs
  },
  authModeButton: {
    alignItems: "center",
    borderRadius: radii.sm,
    flex: 1,
    flexDirection: "row",
    gap: spacing.xs,
    justifyContent: "center",
    minHeight: 42
  },
  authModeButtonActive: {
    backgroundColor: colors.blue
  },
  authModeText: {
    color: colors.blue,
    fontSize: 14,
    fontWeight: "900"
  },
  authModeTextActive: {
    color: colors.surface
  },
  inputWithIcon: {
    alignItems: "center",
    backgroundColor: colors.page,
    borderColor: colors.line,
    borderRadius: radii.sm,
    borderWidth: 1,
    flexDirection: "row",
    gap: spacing.sm,
    minHeight: 48,
    paddingHorizontal: spacing.md
  },
  iconInput: {
    color: colors.ink,
    flex: 1,
    fontSize: 15,
    minHeight: 46
  },
  authHint: {
    color: colors.coral,
    fontSize: 13,
    fontWeight: "700",
    lineHeight: 18
  },
  accountRow: {
    alignItems: "center",
    flexDirection: "row",
    gap: spacing.md
  },
  accountIcon: {
    alignItems: "center",
    backgroundColor: colors.sky,
    borderRadius: radii.sm,
    height: 46,
    justifyContent: "center",
    width: 46
  },
  accountCopy: {
    flex: 1
  },
  accountTitle: {
    color: colors.ink,
    fontSize: 16,
    fontWeight: "900"
  },
  accountMeta: {
    color: colors.muted,
    fontSize: 13,
    fontWeight: "700",
    marginTop: 2
  },
  secondaryButton: {
    alignItems: "center",
    backgroundColor: colors.blush,
    borderRadius: radii.sm,
    flexDirection: "row",
    gap: spacing.sm,
    justifyContent: "center",
    minHeight: 46,
    paddingHorizontal: spacing.md
  },
  secondaryButtonText: {
    color: colors.coral,
    fontSize: 15,
    fontWeight: "900"
  },
  metricCard: {
    backgroundColor: colors.surface,
    borderColor: colors.line,
    borderRadius: radii.md,
    borderWidth: 1,
    flex: 1,
    padding: spacing.md
  },
  metricValue: {
    color: colors.ink,
    fontSize: 24,
    fontWeight: "900"
  },
  metricLabel: {
    color: colors.muted,
    fontSize: 13,
    fontWeight: "800",
    marginTop: spacing.xs
  },
  settingsList: {
    backgroundColor: colors.surface,
    borderColor: colors.line,
    borderRadius: radii.md,
    borderWidth: 1,
    overflow: "hidden"
  },
  settingsRow: {
    alignItems: "center",
    borderBottomColor: colors.line,
    borderBottomWidth: 1,
    flexDirection: "row",
    justifyContent: "space-between",
    minHeight: 54,
    paddingHorizontal: spacing.md
  },
  settingsLabel: {
    color: colors.ink,
    fontSize: 15,
    fontWeight: "800"
  },
  settingsValue: {
    color: colors.muted,
    fontSize: 14,
    fontWeight: "800"
  },
  communityHero: {
    borderRadius: radii.lg,
    gap: spacing.sm,
    padding: spacing.lg
  },
  communityHeroIcon: {
    alignItems: "center",
    backgroundColor: "rgba(255, 255, 255, 0.16)",
    borderRadius: radii.md,
    height: 46,
    justifyContent: "center",
    width: 46
  },
  communityHeroTitle: {
    color: colors.surface,
    fontSize: 26,
    fontWeight: "900"
  },
  communityHeroText: {
    color: "rgba(255, 255, 255, 0.82)",
    fontSize: 14,
    fontWeight: "700",
    lineHeight: 20
  },
  communityCategoryRow: {
    gap: spacing.xs,
    paddingRight: spacing.lg
  },
  communityCategoryChip: {
    backgroundColor: colors.surface,
    borderColor: colors.line,
    borderRadius: 999,
    borderWidth: 1,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm
  },
  communityCategoryChipActive: {
    backgroundColor: colors.blue,
    borderColor: colors.blue
  },
  communityCategoryText: {
    color: colors.ink,
    fontSize: 13,
    fontWeight: "900"
  },
  communityCategoryTextActive: {
    color: colors.surface
  },
  communityComposer: {
    backgroundColor: colors.surface,
    borderColor: colors.line,
    borderRadius: radii.md,
    borderWidth: 1,
    gap: spacing.sm,
    padding: spacing.md
  },
  topicCard: {
    backgroundColor: colors.surface,
    borderColor: colors.line,
    borderRadius: radii.md,
    borderWidth: 1,
    gap: spacing.sm,
    padding: spacing.md
  },
  topicTopRow: {
    alignItems: "center",
    flexDirection: "row",
    justifyContent: "space-between"
  },
  topicBadge: {
    backgroundColor: colors.sky,
    borderRadius: 999,
    color: colors.blue,
    fontSize: 12,
    fontWeight: "900",
    overflow: "hidden",
    paddingHorizontal: spacing.sm,
    paddingVertical: 4
  },
  topicMeta: {
    color: colors.muted,
    fontSize: 12,
    fontWeight: "800"
  },
  topicTitle: {
    color: colors.ink,
    fontSize: 18,
    fontWeight: "900",
    lineHeight: 23
  },
  topicBody: {
    color: colors.muted,
    fontSize: 14,
    fontWeight: "700",
    lineHeight: 20
  },
  topicAuthor: {
    color: colors.blue,
    fontSize: 12,
    fontWeight: "900"
  },
  replyCard: {
    backgroundColor: colors.page,
    borderRadius: radii.sm,
    gap: spacing.xs,
    padding: spacing.md
  },
  tabBar: {
    alignItems: "center",
    backgroundColor: colors.surface,
    borderTopColor: colors.line,
    borderTopWidth: 1,
    flexDirection: "row",
    minHeight: 72,
    paddingBottom: Platform.OS === "ios" ? 8 : 4,
    paddingHorizontal: spacing.sm,
    paddingTop: spacing.xs
  },
  tabBarDark: {
    backgroundColor: "#0F172A",
    borderTopColor: "#25344D"
  },
  tabItem: {
    alignItems: "center",
    borderRadius: radii.sm,
    flex: 1,
    gap: 3,
    justifyContent: "center",
    minHeight: 54
  },
  tabItemActive: {
    backgroundColor: colors.sky
  },
  tabItemActiveDark: {
    backgroundColor: "#172A46"
  },
  tabLabel: {
    color: colors.muted,
    fontSize: 11,
    fontWeight: "800"
  },
  tabLabelDark: {
    color: "#A8B4C5"
  },
  tabLabelActive: {
    color: colors.blue
  }
});
