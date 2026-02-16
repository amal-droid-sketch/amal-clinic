"use client"

import { createContext, useContext, useState, type ReactNode } from "react"

type LanguageContextType = {
  language: string
  setLanguage: (lang: string) => void
  translate: (text: string) => string
}

const LanguageContext = createContext<LanguageContextType>({
  language: "en",
  setLanguage: () => {},
  translate: (text) => text,
})

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState("en")

  // Expanded translation dictionary
  const translations: Record<string, Record<string, string>> = {
    ar: {
      "Clinic Dates": "مواعيد العيادة",
      Services: "الخدمات",
      Mission: "مهمتنا",
      Contact: "اتصل بنا",
      Leadership: "فريق القيادة",
      "Call for Appointment": "اتصل لتحديد موعد",
      "Clinica Esperanza/Hope Clinic serves as the home of Amal Clinic. Through this partnership, we provide free healthcare services to uninsured patients throughout Rhode Island.":
        "عيادة إسبيرانزا/كلينيك الأمل هي موطن عيادة أمل. من خلال هذه الشراكة، نقدم خدمات رعاية صحية مجانية للمرضى غير المؤمن عليهم في جميع أنحاء رود آيلاند.",
      "For appointments, call": "للمواعيد، اتصل",
      "All rights reserved": "جميع الحقوق محفوظة",
      "Primary Care": "الرعاية الأولية",
      Dermatology: "طب الجلدية",
      "OB/GYN": "أمراض النساء والتوليد",
      "Available on all clinic days": "متاح في جميع أيام العيادة",
      "Available on specialty clinic days": "متاح في أيام العيادة المتخصصة",
      "Upcoming Clinic Dates": "مواعيد العيادة القادمة",
      "Our Services": "خدماتنا",
      "Our Mission": "مهمتنا",
      "Contact Us": "اتصل بنا",
      "Meet Our Team": "تعرف على فريقنا",
      "Back to Home": "العودة إلى الصفحة الرئيسية",
      "Our Leadership Team": "فريق القيادة لدينا",
      "Meet the dedicated professionals who make Amal Clinic possible.":
        "تعرف على المهنيين المتفانين الذين يجعلون عيادة أمل ممكنة.",
      "Medical Director": "المدير الطبي",
      "Clinical Coordinator": "منسق العيادة",
      "Outreach Director": "مدير التوعية",
      "Specialty Services Director": "مدير الخدمات المتخصصة",
      "Operations Manager": "مدير العمليات",
      "Volunteer Coordinator": "منسق المتطوعين",
      "General health check-ups, preventive care, and management of chronic conditions.":
        "فحوصات صحية عامة، رعاية وقائية، وإدارة الحالات المزمنة.",
      "Skin examinations, treatment for skin conditions, and dermatological consultations.":
        "فحوصات الجلد، علاج حالات الجلد، واستشارات الأمراض الجلدية.",
      "Women's health services, prenatal care, and gynecological examinations.":
        "خدمات صحة المرأة، رعاية ما قبل الولادة، وفحوصات أمراض النساء.",
      "Our clinic operates on specific dates. Please check our schedule and call to make an appointment.":
        "تعمل عيادتنا في تواريخ محددة. يرجى التحقق من جدولنا والاتصال لتحديد موعد.",
      "We provide primary care services every clinic day, with specialty services on specific dates.":
        "نقدم خدمات الرعاية الأولية كل يوم عيادة، مع خدمات متخصصة في تواريخ محددة.",
      "Translation services available:": "خدمات الترجمة متاحة:",
      "Arabic translators are always present, with other languages available upon request.":
        "المترجمون العرب موجودون دائمًا، مع توفر لغات أخرى عند الطلب.",
      "For appointments or inquiries, please call us or visit during clinic hours.":
        "للمواعيد أو الاستفسارات، يرجى الاتصال بنا أو زيارتنا خلال ساعات العيادة.",
      Phone: "الهاتف",
      Hours: "الساعات",
      Translation: "الترجمة",
      "Call to schedule an appointment": "اتصل لتحديد موعد",
      "On clinic days only": "في أيام العيادة فقط",
      "Arabic translation always available": "الترجمة العربية متاحة دائمًا",
      "Other languages upon request": "لغات أخرى عند الطلب",
      "5:30 PM - 8:30 PM": "٥:٣٠ مساءً - ٨:٣٠ مساءً",
      "Services:": "الخدمات:",
      Tuesday: "الثلاثاء",
      Wednesday: "الأربعاء",
      "Dermatology consultations available": "استشارات الأمراض الجلدية متاحة",
      "Amal Clinic is dedicated to providing quality healthcare to underserved populations in Rhode Island who are underinsured or uninsured, with a special focus on immigrant communities.": "عيادة أمل مكرسة لتقديم رعاية صحية عالية الجودة للسكان المحرومين في رود آيلاند الذين يعانون من نقص التأمين أو عدم وجوده، مع التركيز بشكل خاص على مجتمعات المهاجرين.",
      "We strive to create a welcoming environment where patients from all backgrounds can receive compassionate care regardless of their ability to pay.": "نسعى جاهدين لخلق بيئة ترحيبية حيث يمكن للمرضى من جميع الخلفيات الحصول على رعاية رحيمة بغض النظر عن قدرتهم على الدفع.",
      "Our team includes Arabic-speaking staff among others to ensure clear communication with our patients.": "يضم فريقنا موظفين يتحدثون العربية من بين آخرين لضمان التواصل الواضح مع مرضانا.",
      "Healthcare professionals caring for patients": "مهنيو الرعاية الصحية يعتنون بالمرضى",
      "CANCELLED": "ملغاة",
      "In partnership with": "بالشراكة مع",
      "Email Us": "راسلنا",
      "Email": "البريد الإلكتروني",
      "Send us an email": "أرسل لنا رسالة إلكترونية",
      "Or email": "أو راسلنا على",
      "Call or Email for Appointment": "اتصل أو راسلنا لتحديد موعد",
      "Arabic": "العربية",
      "Urdu": "الأردية",
      "Pashto/Dari": "الباشتو/الداري",
      "French": "الفرنسية",
      "Languages available": "اللغات المتاحة"
    },
    es: {
      "Clinic Dates": "Fechas de la Clínica",
      Services: "Servicios",
      Mission: "Misión",
      Contact: "Contacto",
      Leadership: "Liderazgo",
      "Call for Appointment": "Llamar para Cita",
      "Clinica Esperanza/Hope Clinic serves as the home of Amal Clinic. Through this partnership, we provide free healthcare services to uninsured patients throughout Rhode Island.":
        "Clinica Esperanza/Hope Clinic es el hogar de Amal Clinic. A través de esta asociación, proporcionamos servicios de atención médica gratuita a pacientes no asegurados en todo Rhode Island.",
      "For appointments, call": "Para citas, llame",
      "All rights reserved": "Todos los derechos reservados",
      "Primary Care": "Atención Primaria",
      Dermatology: "Dermatología",
      "OB/GYN": "Ginecología y Obstetricia",
      "Available on all clinic days": "Disponible todos los días de clínica",
      "Available on specialty clinic days": "Disponible en días de clínica especializada",
      "Upcoming Clinic Dates": "Próximas Fechas de Clínica",
      "Our Services": "Nuestros Servicios",
      "Our Mission": "Nuestra Misión",
      "Contact Us": "Contáctenos",
      "Meet Our Team": "Conozca a Nuestro Equipo",
      "Back to Home": "Volver al Inicio",
      "Our Leadership Team": "Nuestro Equipo de Liderazgo",
      "Meet the dedicated professionals who make Amal Clinic possible.":
        "Conozca a los profesionales dedicados que hacen posible la Clínica Amal.",
      "Medical Director": "Director Médico",
      "Clinical Coordinator": "Coordinador Clínico",
      "Outreach Director": "Director de Alcance Comunitario",
      "Specialty Services Director": "Director de Servicios Especializados",
      "Operations Manager": "Gerente de Operaciones",
      "Volunteer Coordinator": "Coordinador de Voluntarios",
      "General health check-ups, preventive care, and management of chronic conditions.":
        "Chequeos generales de salud, atención preventiva y manejo de condiciones crónicas.",
      "Skin examinations, treatment for skin conditions, and dermatological consultations.":
        "Exámenes de piel, tratamiento para condiciones de la piel y consultas dermatológicas.",
      "Women's health services, prenatal care, and gynecological examinations.":
        "Servicios de salud para mujeres, atención prenatal y exámenes ginecológicos.",
      "Our clinic operates on specific dates. Please check our schedule and call to make an appointment.":
        "Nuestra clínica opera en fechas específicas. Por favor revise nuestro horario y llame para hacer una cita.",
      "We provide primary care services every clinic day, with specialty services on specific dates.":
        "Proporcionamos servicios de atención primaria todos los días de clínica, con servicios especializados en fechas específicas.",
      "Translation services available:": "Servicios de traducción disponibles:",
      "Arabic translators are always present, with other languages available upon request.":
        "Los traductores de árabe siempre están presentes, con otros idiomas disponibles a petición.",
      "For appointments or inquiries, please call us or visit during clinic hours.":
        "Para citas o consultas, por favor llámenos o visítenos durante las horas de clínica.",
      Phone: "Teléfono",
      Hours: "Horario",
      Translation: "Traducción",
      "Call to schedule an appointment": "Llame para programar una cita",
      "On clinic days only": "Solo en días de clínica",
      "Arabic translation always available": "Traducción al árabe siempre disponible",
      "Other languages upon request": "Otros idiomas bajo petición",
      "5:30 PM - 8:30 PM": "5:30 PM - 8:30 PM",
      "Services:": "Servicios:",
      Tuesday: "Martes",
      Wednesday: "Miércoles",
      "Dermatology consultations available": "Consultas dermatológicas disponibles",
      "Amal Clinic is dedicated to providing quality healthcare to underserved populations in Rhode Island who are underinsured or uninsured, with a special focus on immigrant communities.": "La Clínica Amal se dedica a proporcionar atención médica de calidad a las poblaciones desatendidas en Rhode Island que no tienen seguro o tienen un seguro insuficiente, con un enfoque especial en las comunidades de inmigrantes.",
      "We strive to create a welcoming environment where patients from all backgrounds can receive compassionate care regardless of their ability to pay.": "Nos esforzamos por crear un ambiente acogedor donde los pacientes de todos los orígenes puedan recibir una atención compasiva independientemente de su capacidad de pago.",
      "Our team includes Arabic-speaking staff among others to ensure clear communication with our patients.": "Nuestro equipo incluye personal que habla árabe, entre otros, para garantizar una comunicación clara con nuestros pacientes.",
      "Healthcare professionals caring for patients": "Profesionales de la salud atendiendo a los pacientes",
      "CANCELLED": "CANCELADO",
      "In partnership with": "En asociación con",
      "Email Us": "Envíanos un Email",
      "Email": "Email",
      "Send us an email": "Envíanos un email",
      "Or email": "O envía un email",
      "Call or Email for Appointment": "Llame o Envíe Email para Cita",
      "Arabic": "Árabe",
      "Urdu": "Urdu",
      "Pashto/Dari": "Pashto/Dari",
      "French": "Francés",
      "Languages available": "Idiomas disponibles"
    },
    hi: {
      "Clinic Dates": "क्लिनिक तिथियां",
      Services: "सेवाएं",
      Mission: "मिशन",
      Contact: "संपर्क",
      Leadership: "नेतृत्व",
      "Call for Appointment": "अपॉइंटमेंट के लिए कॉल करें",
      "Clinica Esperanza/Hope Clinic serves as the home of Amal Clinic. Through this partnership, we provide free healthcare services to uninsured patients throughout Rhode Island.":
        "क्लिनिका एस्पेरांज़ा/होप क्लिनिक अमल क्लिनिक का घर है। इस साझेदारी के माध्यम से, हम पूरे रोड आइलैंड में बिना बीमा वाले मरीजों को मुफ्त स्वास्थ्य सेवाएं प्रदान करते हैं।",
      "For appointments, call": "अपॉइंटमेंट के लिए, कॉल करें",
      "All rights reserved": "सर्वाधिकार सुरक्षित",
      "Primary Care": "प्राथमिक देखभाल",
      Dermatology: "त्वचा विज्ञान",
      "OB/GYN": "प्रसूति एवं स्त्री रोग",
      "Available on all clinic days": "सभी क्लिनिक दिनों पर उपलब्ध",
      "Available on specialty clinic days": "विशेषता क्लिनिक दिनों पर उपलब्ध",
      "Upcoming Clinic Dates": "आगामी क्लिनिक तिथियां",
      "Our Services": "हमारी सेवाएं",
      "Our Mission": "हमारा मिशन",
      "Contact Us": "हमसे संपर्क करें",
      "Meet Our Team": "हमारी टीम से मिलें",
      "Back to Home": "होम पेज पर वापस जाएं",
      "Our Leadership Team": "हमारी नेतृत्व टीम",
      "Meet the dedicated professionals who make Amal Clinic possible.":
        "उन समर्पित पेशेवरों से मिलें जो अमल क्लिनिक को संभव बनाते हैं।",
      "Medical Director": "चिकित्सा निदेशक",
      "Clinical Coordinator": "क्लिनिकल समन्वयक",
      "Outreach Director": "आउटरीच निदेशक",
      "Specialty Services Director": "विशेष सेवा निदेशक",
      "Operations Manager": "संचालन प्रबंधक",
      "Volunteer Coordinator": "स्वयंसेवक समन्वयक",
      "General health check-ups, preventive care, and management of chronic conditions.":
        "सामान्य स्वास्थ्य जांच, निवारक देखभाल, और पुरानी बीमारियों का प्रबंधन।",
      "Skin examinations, treatment for skin conditions, and dermatological consultations.":
        "त्वचा परीक्षण, त्वचा की स्थितियों के लिए उपचार, और त्वचा विज्ञान परामर्श।",
      "Women's health services, prenatal care, and gynecological examinations.":
        "महिलाओं की स्वास्थ्य सेवाएं, प्रसव पूर्व देखभाल, और स्त्री रोग परीक्षण।",
      "Our clinic operates on specific dates. Please check our schedule and call to make an appointment.":
        "हमारा क्लिनिक विशिष्ट तिथियों पर संचालित होता है। कृपया हमारे शेड्यूल की जांच करें और अपॉइंटमेंट लेने के लिए कॉल करें।",
      "We provide primary care services every clinic day, with specialty services on specific dates.":
        "हम हर क्लिनिक दिन प्राथमिक देखभाल सेवाएं प्रदान करते हैं, विशिष्ट तिथियों पर विशेष सेवाओं के साथ।",
      "Translation services available:": "अनुवाद सेवाएं उपलब्ध हैं:",
      "Arabic translators are always present, with other languages available upon request.":
        "अरबी अनुवादक हमेशा मौजूद होते हैं, अन्य भाषाएं अनुरोध पर उपलब्ध हैं।",
      "For appointments or inquiries, please call us or visit during clinic hours.":
        "अपॉइंटमेंट या पूछताछ के लिए, कृपया हमें कॉल करें या क्लिनिक के समय के दौरान हमसे मिलें।",
      Phone: "फोन",
      Hours: "समय",
      Translation: "अनुवाद",
      "Call to schedule an appointment": "अपॉइंटमेंट शेड्यूल करने के लिए कॉल करें",
      "On clinic days only": "केवल क्लिनिक के दिनों पर",
      "Arabic translation always available": "अरबी अनुवाद हमेशा उपलब्ध",
      "Other languages upon request": "अनुरोध पर अन्य भाषाएं",
      "5:30 PM - 8:30 PM": "शाम 5:30 - रात 8:30",
      "Services:": "सेवाएं:",
      Tuesday: "मंगलवार",
      Wednesday: "बुधवार",
      "Dermatology consultations available": "त्वचाविज्ञान परामर्श उपलब्ध है",
      "Amal Clinic is dedicated to providing quality healthcare to underserved populations in Rhode Island who are underinsured or uninsured, with a special focus on immigrant communities.": "अमल क्लिनिक रोड आइलैंड में उन वंचित आबादी को गुणवत्तापूर्ण स्वास्थ्य सेवा प्रदान करने के लिए समर्पित है जो कम बीमित हैं या बिना बीमा के हैं, जिसमें अप्रवासी समुदायों पर विशेष ध्यान दिया गया है।",
      "We strive to create a welcoming environment where patients from all backgrounds can receive compassionate care regardless of their ability to pay.": "हम एक स्वागत योग्य वातावरण बनाने का प्रयास करते हैं जहाँ सभी पृष्ठभूमि के रोगी भुगतान करने की अपनी क्षमता की परवाह किए बिना दयालु देखभाल प्राप्त कर सकें।",
      "Our team includes Arabic-speaking staff among others to ensure clear communication with our patients.": "हमारी टीम में हमारे रोगियों के साथ स्पष्ट संचार सुनिश्चित करने के लिए अन्य लोगों के अलावा अरबी भाषी कर्मचारी भी शामिल हैं।",
      "Healthcare professionals caring for patients": "स्वास्थ्यकर्मी मरीजों की देखभाल कर रहे हैं",
      "CANCELLED": "रद्द",
      "In partnership with": "के साथ साझेदारी में",
      "Email Us": "हमें ईमेल करें",
      "Email": "ईमेल",
      "Send us an email": "हमें एक ईमेल भेजें",
      "Or email": "या ईमेल करें",
      "Call or Email for Appointment": "अपॉइंटमेंट के लिए कॉल या ईमेल करें",
      "Arabic": "अरबी",
      "Urdu": "उर्दू",
      "Pashto/Dari": "पश्तो/दारी",
      "French": "फ्रेंच",
      "Languages available": "उपलब्ध भाषाएं"
    },
    ur: {
      "Clinic Dates": "کلینک کی تاریخیں",
      Services: "خدمات",
      Mission: "مشن",
      Contact: "رابطہ",
      Leadership: "قیادت",
      "Call for Appointment": "اپائنٹمنٹ کے لیے کال کریں",
      "Clinica Esperanza/Hope Clinic serves as the home of Amal Clinic. Through this partnership, we provide free healthcare services to uninsured patients throughout Rhode Island.":
        "کلینکا ایسپیرانزا/ہوپ کلینک امل کلینک کا گھر ہے۔ اس شراکت کے ذریعے، ہم پورے رہوڈ آئی لینڈ میں انشورنس سے محروم مریضوں کو مفت صحت کی دیکھ بھال کی خدمات فراہم کرتے ہیں۔",
      "For appointments, call": "اپائنٹمنٹس کے لیے، کال کریں",
      "All rights reserved": "جملہ حقوق محفوظ ہیں",
      "Primary Care": "بنیادی دیکھ بھال",
      Dermatology: "جلد کے امراض",
      "OB/GYN": "امراض نسواں اور زچگی",
      "Available on all clinic days": "تمام کلینک کے دنوں پر دستیاب",
      "Available on specialty clinic days": "خصوصی کلینک کے دنوں پر دستیاب",
      "Upcoming Clinic Dates": "آنے والی کلینک کی تاریخیں",
      "Our Services": "ہماری خدمات",
      "Our Mission": "ہمارا مشن",
      "Contact Us": "ہم سے رابطہ کریں",
      "Meet Our Team": "ہماری ٹیم سے ملیں",
      "Back to Home": "ہوم پیج پر واپس جائیں",
      "Our Leadership Team": "ہماری قیادتی ٹیم",
      "Meet the dedicated professionals who make Amal Clinic possible.":
        "ان وقف شدہ پیشہ ور افراد سے ملیں جو امل کلینک کو ممکن بناتے ہیں۔",
      "Medical Director": "میڈیکل ڈائریکٹر",
      "Clinical Coordinator": "کلینیکل کوآرڈینیٹر",
      "Outreach Director": "آؤٹ ریچ ڈائریکٹر",
      "Specialty Services Director": "خصوصی خدمات کے ڈائریکٹر",
      "Operations Manager": "آپریشنز مینیجر",
      "Volunteer Coordinator": "رضاکار کوآرڈینیٹر",
      "General health check-ups, preventive care, and management of chronic conditions.":
        "عمومی صحت کی جانچ، حفاظتی دیکھ بھال، اور دائمی حالات کا انتظام۔",
      "Skin examinations, treatment for skin conditions, and dermatological consultations.":
        "جلد کی معائنہ، جلد کی حالات کا علاج، اور جلدی مشاورت۔",
      "Women's health services, prenatal care, and gynecological examinations.":
        "خواتین کی صحت کی خدمات، قبل از پیدائش دیکھ بھال، اور نسائی معائنہ۔",
      "Our clinic operates on specific dates. Please check our schedule and call to make an appointment.":
        "ہمارا کلینک مخصوص تاریخوں پر کام کرتا ہے۔ براہ کرم ہمارا شیڈول چیک کریں اور اپائنٹمنٹ لینے کے لیے کال کریں۔",
      "We provide primary care services every clinic day, with specialty services on specific dates.":
        "ہم ہر کلینک کے دن بنیادی دیکھ بھال کی خدمات فراہم کرتے ہیں، مخصوص تاریخوں پر خصوصی خدمات کے ساتھ۔",
      "Translation services available:": "ترجمہ کی خدمات دستیاب ہیں:",
      "Arabic translators are always present, with other languages available upon request.":
        "عربی مترجمین ہمیشہ موجود ہوتے ہیں، دیگر زبانیں درخواست پر دستیاب ہیں۔",
      "For appointments or inquiries, please call us or visit during clinic hours.":
        "اپائنٹمنٹس یا استفسارات کے لیے، براہ کرم ہمیں کال کریں یا کلینک کے اوقات کے دوران تشریف لائیں۔",
      Phone: "فون",
      Hours: "اوقات",
      Translation: "ترجمہ",
      "Call to schedule an appointment": "اپائنٹمنٹ شیڈول کرنے کے لیے کال کریں",
      "On clinic days only": "صرف کلینک کے دنوں پر",
      "Arabic translation always available": "عربی ترجمہ ہمیشہ دستیاب ہے",
      "Other languages upon request": "دیگر زبانیں درخواست پر",
      "5:30 PM - 8:30 PM": "شام 5:30 - رات 8:30",
      "Services:": "خدمات:",
      Tuesday: "منگل",
      Wednesday: "بدھ",
      "Dermatology consultations available": "ڈرمیٹولوجی مشاورت دستیاب ہے۔",
      "Amal Clinic is dedicated to providing quality healthcare to underserved populations in Rhode Island who are underinsured or uninsured, with a special focus on immigrant communities.": "امل کلینک رہوڈ آئی لینڈ میں ان کم خدمت شدہ آبادیوں کو معیاری صحت کی دیکھ بھال فراہم کرنے کے لیے وقف ہے جو کم بیمہ شدہ ہیں یا غیر بیمہ شدہ ہیں، جس میں تارکین وطن برادریوں پر خصوصی توجہ دی گئی ہے۔",
      "We strive to create a welcoming environment where patients from all backgrounds can receive compassionate care regardless of their ability to pay.": "ہم ایک خوش آئند ماحول بنانے کی کوشش کرتے ہیں جہاں تمام پس منظر کے مریض اپنی ادائیگی کی اہلیت سے قطع نظر ہمدردانہ دیکھ بھال حاصل کر سکیں۔",
      "Our team includes Arabic-speaking staff among others to ensure clear communication with our patients.": "ہماری ٹیم میں ہمارے مریضوں کے ساتھ واضح مواصلت کو یقینی بنانے کے لیے دیگر کے علاوہ عربی بولنے والا عملہ بھی شامل ہے۔",
      "Healthcare professionals caring for patients": "صحت کی دیکھ بھال کرنے والے پیشہ ور مریضوں کی دیکھ بھال کرتے ہیں۔",
      "CANCELLED": "منسوخ",
      "In partnership with": "کے ساتھ شراکت میں",
      "Email Us": "ہمیں ای میل کریں",
      "Email": "ای میل",
      "Send us an email": "ہمیں ای میل بھیجیں",
      "Or email": "یا ای میل کریں",
      "Call or Email for Appointment": "اپائنٹمنٹ کے لیے کال یا ای میل کریں",
      "Arabic": "عربی",
      "Urdu": "اردو",
      "Pashto/Dari": "پشتو/داری",
      "French": "فرانسیسی",
      "Languages available": "دستیاب زبانیں"
    },
  }

  const translate = (text: string): string => {
    if (language === "en") return text
    return translations[language]?.[text] || text
  }

  return <LanguageContext.Provider value={{ language, setLanguage, translate }}>{children}</LanguageContext.Provider>
}

export const useLanguage = () => useContext(LanguageContext)
