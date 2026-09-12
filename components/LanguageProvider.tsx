"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";

export type Lang = "en" | "mr" | "hi";

const translations = {
  en: {
    home: "Home", products: "Products", services: "Services", locations: "Areas We Serve",
    contact: "Contact", shop: "Shop / Enquire", heroKicker: "Water solutions • Parts • Service",
    heroTitle: "Your local RO & water solutions store — from parts to service.",
    heroText: "Aqua A2Z serves homes, shops and businesses across Aurangabad and Marathwada with RO systems, spare parts, PP filters, water jars and professional service.",
    explore: "Explore Products", service: "Book a Service", why: "Why Aqua A2Z?",
    local: "Local store. Regional service. Online convenience.",
    localText: "Visit us in Aurangabad or enquire online. We combine a physical retail store with service support across Marathwada.",
    categories: "What we sell",
    categoriesText: "Everything you need for domestic and commercial water purification.",
    servicesTitle: "RO service when you need it",
    serviceText: "From a filter change to commercial RO troubleshooting, get practical service from a local team.",
    areas: "Serving Aurangabad & Marathwada",
    areasText: "Our primary service area is Aurangabad / Chhatrapati Sambhajinagar, with regional coverage across Marathwada.",
    ctaTitle: "Need an RO part or service?",
    ctaText: "Tell us what you need. We’ll help you find the right part, product or service.",
    whatsapp: "WhatsApp Us", call: "Call Now",
    footer: "RO systems • RO spare parts • PP filters • water jars • bottles • service",
  },
  mr: {
    home: "मुख्यपृष्ठ", products: "उत्पादने", services: "सेवा", locations: "सेवा क्षेत्र",
    contact: "संपर्क", shop: "खरेदी / चौकशी", heroKicker: "पाणी समाधान • पार्ट्स • सेवा",
    heroTitle: "RO आणि वॉटर सोल्यूशन्ससाठी तुमचे स्थानिक दुकान.",
    heroText: "Aqua A2Z औरंगाबाद आणि मराठवाड्यातील घरांसाठी, दुकाने व व्यवसायांसाठी RO सिस्टम, स्पेअर पार्ट्स, PP फिल्टर, वॉटर जार आणि सेवा उपलब्ध करून देते.",
    explore: "उत्पादने पहा", service: "सेवा बुक करा", why: "Aqua A2Z का?",
    local: "स्थानिक दुकान. प्रादेशिक सेवा. ऑनलाइन सुविधा.",
    localText: "औरंगाबादमधील आमच्या दुकानाला भेट द्या किंवा ऑनलाइन चौकशी करा. आम्ही रिटेल दुकानासोबत मराठवाड्यात सेवा देतो.",
    categories: "आम्ही काय विकतो",
    categoriesText: "घरगुती आणि कमर्शियल वॉटर प्युरिफिकेशनसाठी आवश्यक उत्पादने.",
    servicesTitle: "गरजेनुसार RO सेवा",
    serviceText: "फिल्टर बदलण्यापासून कमर्शियल RO ट्रबलशूटिंगपर्यंत स्थानिक टीमकडून सेवा.",
    areas: "औरंगाबाद आणि मराठवाड्यात सेवा",
    areasText: "आमचे मुख्य सेवा क्षेत्र औरंगाबाद / छत्रपती संभाजीनगर आहे. मराठवाड्यातील इतर भागांमध्येही सेवा उपलब्धतेनुसार दिली जाते.",
    ctaTitle: "RO पार्ट किंवा सेवा हवी आहे?",
    ctaText: "तुमची गरज सांगा. योग्य पार्ट, उत्पादन किंवा सेवा शोधण्यात आम्ही मदत करू.",
    whatsapp: "WhatsApp करा", call: "आत्ता कॉल करा",
    footer: "RO सिस्टम • RO स्पेअर पार्ट्स • PP फिल्टर • वॉटर जार • बाटल्या • सेवा",
  },
  hi: {
    home: "होम", products: "प्रोडक्ट्स", services: "सर्विस", locations: "सेवा क्षेत्र",
    contact: "संपर्क", shop: "खरीदें / पूछें", heroKicker: "वॉटर सॉल्यूशंस • पार्ट्स • सर्विस",
    heroTitle: "RO और वॉटर सॉल्यूशंस के लिए आपका लोकल स्टोर.",
    heroText: "Aqua A2Z औरंगाबाद और मराठवाड़ा में घरों, दुकानों और व्यवसायों के लिए RO सिस्टम, स्पेयर पार्ट्स, PP फिल्टर, वॉटर जार और सर्विस देता है.",
    explore: "प्रोडक्ट्स देखें", service: "सर्विस बुक करें", why: "Aqua A2Z क्यों?",
    local: "लोकल स्टोर. रीजनल सर्विस. ऑनलाइन सुविधा.",
    localText: "औरंगाबाद में हमारे स्टोर पर आएं या ऑनलाइन पूछताछ करें. हम रिटेल स्टोर के साथ मराठवाड़ा में सर्विस सपोर्ट देते हैं.",
    categories: "हम क्या बेचते हैं",
    categoriesText: "घरेलू और कमर्शियल वॉटर प्यूरिफिकेशन के लिए जरूरी प्रोडक्ट्स.",
    servicesTitle: "जब जरूरत हो RO सर्विस",
    serviceText: "फिल्टर बदलने से लेकर कमर्शियल RO ट्रबलशूटिंग तक लोकल टीम से सर्विस.",
    areas: "औरंगाबाद और मराठवाड़ा में सेवा",
    areasText: "हमारा मुख्य सेवा क्षेत्र औरंगाबाद / छत्रपति संभाजीनगर है. मराठवाड़ा के अन्य क्षेत्रों में उपलब्धता के अनुसार सेवा दी जाती है.",
    ctaTitle: "RO पार्ट या सर्विस चाहिए?",
    ctaText: "हमें अपनी जरूरत बताएं. सही पार्ट, प्रोडक्ट या सर्विस चुनने में हम मदद करेंगे.",
    whatsapp: "WhatsApp करें", call: "अभी कॉल करें",
    footer: "RO सिस्टम • RO स्पेयर पार्ट्स • PP फिल्टर • वॉटर जार • बोतलें • सर्विस",
  }
};

type TranslationKey = keyof typeof translations.en;
const Context = createContext<{lang: Lang; setLang: (l: Lang) => void; t: (k: TranslationKey) => string}>({
  lang: "en", setLang: () => {}, t: (k) => translations.en[k]
});

function detectLanguage(): Lang {
  if (typeof navigator === "undefined") return "en";
  const l = navigator.language.toLowerCase();
  if (l.startsWith("mr")) return "mr";
  if (l.startsWith("hi")) return "hi";
  return "en";
}

export function LanguageProvider({children}: {children: React.ReactNode}) {
  const [lang, setLangState] = useState<Lang>("en");

  useEffect(() => {
    const saved = localStorage.getItem("aqua-a2z-lang") as Lang | null;
    setLangState(saved || detectLanguage());
  }, []);

  const setLang = (l: Lang) => {
    setLangState(l);
    localStorage.setItem("aqua-a2z-lang", l);
  };

  const value = useMemo(() => ({
    lang, setLang, t: (k: TranslationKey) => translations[lang][k]
  }), [lang]);

  return <Context.Provider value={value}>{children}</Context.Provider>;
}

export const useLanguage = () => useContext(Context);