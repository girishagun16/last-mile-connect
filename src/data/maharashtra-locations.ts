import { PickupDropPoint, AppLanguage, CropType, PackagingType, VehicleType, TimeSlot } from '../types';

export interface LocalizedString {
  en: string;
  hi: string;
  mr: string;
  ta: string;
  te: string;
  bn: string;
  gu: string;
  kn: string;
  pa: string;
  ur: string;
  es: string;
  fr: string;
}

export interface TalukaItem {
  id: string;
  name: string; // fallback English name
  names: LocalizedString;
}

export interface DistrictData {
  id: string;
  name: string; // English name
  names: LocalizedString;
  lat: number;
  lng: number;
  talukas: string[]; // English array for backwards compatibility
  talukaItems: TalukaItem[];
}

export const MAHARASHTRA_DISTRICTS: DistrictData[] = [
  {
    id: 'pune',
    name: 'Pune',
    names: {
      en: 'Pune',
      hi: 'पुणे',
      mr: 'पुणे',
      ta: 'புனே',
      te: 'పుణె',
      bn: 'পুনে',
      gu: 'પુણે',
      kn: 'ಪುಣೆ',
      pa: 'ਪੁਣੇ',
      ur: 'پونے',
      es: 'Pune',
      fr: 'Pune'
    },
    lat: 18.5204,
    lng: 73.8567,
    talukas: ['Baramati', 'Indapur', 'Haveli', 'Shirur', 'Khed', 'Junnar', 'Daund', 'Maval', 'Purandar'],
    talukaItems: [
      {
        id: 'baramati',
        name: 'Baramati',
        names: {
          en: 'Baramati', hi: 'बारामती', mr: 'बारामती', ta: 'பராமதி', te: 'బారామతి',
          bn: 'বারামতী', gu: 'બારામતી', kn: 'ಬಾರಾಮತಿ', pa: 'ਬਾਰਾਮਤੀ', ur: 'بارامتی',
          es: 'Baramati', fr: 'Baramati'
        }
      },
      {
        id: 'indapur',
        name: 'Indapur',
        names: {
          en: 'Indapur', hi: 'इंदापूर', mr: 'इंदापूर', ta: 'இந்தாபூர்', te: 'ఇందాపుర్',
          bn: 'ইন্দাপুর', gu: 'ઇંદાપુર', kn: 'ಇಂದಾಪುರ', pa: 'ਇੰਦਾਪੁਰ', ur: 'اندپور',
          es: 'Indapur', fr: 'Indapur'
        }
      },
      {
        id: 'haveli',
        name: 'Haveli',
        names: {
          en: 'Haveli', hi: 'हवेली', mr: 'हवेली', ta: 'ஹவேலி', te: 'హవేలి',
          bn: 'হাভেলি', gu: 'હવેલી', kn: 'ಹವೇಲಿ', pa: 'ਹਵੇਲੀ', ur: 'حویلی',
          es: 'Haveli', fr: 'Haveli'
        }
      },
      {
        id: 'shirur',
        name: 'Shirur',
        names: {
          en: 'Shirur', hi: 'शिरूर', mr: 'शिरूर', ta: 'ஷிரூர்', te: 'శిరూర్',
          bn: 'শিরুর', gu: 'શિરુર', kn: 'ಶಿರೂರ', pa: 'ਸ਼ਿਰੂਰ', ur: 'شرور',
          es: 'Shirur', fr: 'Shirur'
        }
      },
      {
        id: 'khed',
        name: 'Khed',
        names: {
          en: 'Khed', hi: 'खेड', mr: 'खेड', ta: 'கேட்', te: 'ఖేడ్',
          bn: 'খেড', gu: 'ખેડ', kn: 'ಖೇಡ್', pa: 'ਖੇਡ', ur: 'کھیڈ',
          es: 'Khed', fr: 'Khed'
        }
      },
      {
        id: 'junnar',
        name: 'Junnar',
        names: {
          en: 'Junnar', hi: 'जुन्नर', mr: 'जुन्नर', ta: 'ஜுன்னார்', te: 'జున్నార్',
          bn: 'জুন্নার', gu: 'જુન્નર', kn: 'ಜುನ್ನಾರ್', pa: 'ਜੁੰਨਾਰ', ur: 'جنار',
          es: 'Junnar', fr: 'Junnar'
        }
      },
      {
        id: 'daund',
        name: 'Daund',
        names: {
          en: 'Daund', hi: 'दौंड', mr: 'दौंड', ta: 'தவுண்ட்', te: 'దౌండ్',
          bn: 'দৌণ্ড', gu: 'દૌંડ', kn: 'ದೌಂಡ್', pa: 'ਦੌਂਡ', ur: 'ڈاؤنڈ',
          es: 'Daund', fr: 'Daund'
        }
      },
      {
        id: 'maval',
        name: 'Maval',
        names: {
          en: 'Maval', hi: 'मावल', mr: 'मावळ', ta: 'மாவல்', te: 'మావల్',
          bn: 'মাভাল', gu: 'માવલ', kn: 'ಮಾವಲ್', pa: 'ਮਾਵਲ', ur: 'ماول',
          es: 'Maval', fr: 'Maval'
        }
      },
      {
        id: 'purandar',
        name: 'Purandar',
        names: {
          en: 'Purandar', hi: 'पुरंदर', mr: 'पुरंदर', ta: 'புரந்தர்', te: 'పురందర్',
          bn: 'পুরন্দর', gu: 'પુરંદર', kn: 'ಪುರಂದರ', pa: 'ਪੁਰੰਦਰ', ur: 'پورندر',
          es: 'Purandar', fr: 'Purandar'
        }
      }
    ]
  },
  {
    id: 'satara',
    name: 'Satara',
    names: {
      en: 'Satara',
      hi: 'सातारा',
      mr: 'सातारा',
      ta: 'சத்தாரா',
      te: 'సతారా',
      bn: 'সাতারা',
      gu: 'સાતારા',
      kn: 'ಸಾತಾರಾ',
      pa: 'ਸਤਾਰਾ',
      ur: 'ستارا',
      es: 'Satara',
      fr: 'Satara'
    },
    lat: 17.6805,
    lng: 74.0183,
    talukas: ['Karad', 'Phaltan', 'Wai', 'Koregaon', 'Patan', 'Mahabaleshwar', 'Khandala', 'Man'],
    talukaItems: [
      {
        id: 'karad',
        name: 'Karad',
        names: {
          en: 'Karad', hi: 'कराड', mr: 'कराड', ta: 'கராட்', te: 'కరాడ్',
          bn: 'করাড', gu: 'કરાડ', kn: 'ಕರಾಡ್', pa: 'ਕਰਾਡ', ur: 'کراڈ',
          es: 'Karad', fr: 'Karad'
        }
      },
      {
        id: 'phaltan',
        name: 'Phaltan',
        names: {
          en: 'Phaltan', hi: 'फलटण', mr: 'फलटण', ta: 'பல்டன்', te: 'ఫల్టన్',
          bn: 'ফলটন', gu: 'ફળટણ', kn: 'ಫಲ್ಟನ್', pa: 'ਫਲਟਨ', ur: 'پھلٹن',
          es: 'Phaltan', fr: 'Phaltan'
        }
      },
      {
        id: 'wai',
        name: 'Wai',
        names: {
          en: 'Wai', hi: 'वाई', mr: 'वाई', ta: 'வாய்', te: 'వాయి',
          bn: 'ওয়াই', gu: 'વાઈ', kn: 'ವಾಯಿ', pa: 'ਵਾਈ', ur: 'وائی',
          es: 'Wai', fr: 'Wai'
        }
      },
      {
        id: 'koregaon',
        name: 'Koregaon',
        names: {
          en: 'Koregaon', hi: 'कोरेगांव', mr: 'कोरेगाव', ta: 'கோரேகான்', te: 'కోరేగావ్',
          bn: 'কোরেগাঁও', gu: 'કોરેગાંવ', kn: 'ಕೋರೆಗಾಂವ್', pa: 'ਕੋਰੇਗਾਂਵ', ur: 'کوریگاؤں',
          es: 'Koregaon', fr: 'Koregaon'
        }
      },
      {
        id: 'patan',
        name: 'Patan',
        names: {
          en: 'Patan', hi: 'पाटन', mr: 'पाटण', ta: 'படன்', te: 'పాటన్',
          bn: 'পাটন', gu: 'પાટણ', kn: 'ಪಾಟನ್', pa: 'ਪਾਟਨ', ur: 'پاٹن',
          es: 'Patan', fr: 'Patan'
        }
      },
      {
        id: 'mahabaleshwar',
        name: 'Mahabaleshwar',
        names: {
          en: 'Mahabaleshwar', hi: 'महाबलेश्वर', mr: 'महाबळेश्वर', ta: 'மகாபலேஷ்வர்', te: 'మహాబలేశ్వర్',
          bn: 'মহাবালেশ্বর', gu: 'મહાબળેશ્વર', kn: 'ಮಹಾಬಲೇಶ್ವರ', pa: 'ਮਹਾਬਲੇਸ਼ਵਰ', ur: 'مہابلیشور',
          es: 'Mahabaleshwar', fr: 'Mahabaleshwar'
        }
      },
      {
        id: 'khandala',
        name: 'Khandala',
        names: {
          en: 'Khandala', hi: 'खंडाला', mr: 'खंडाळा', ta: 'கண்டாலா', te: 'ఖండాలా',
          bn: 'খণ্ডালা', gu: 'ખંડાળા', kn: 'ಖಂಡಾಲಾ', pa: 'ਖੰਡਾਲਾ', ur: 'کھنڈالہ',
          es: 'Khandala', fr: 'Khandala'
        }
      },
      {
        id: 'man',
        name: 'Man',
        names: {
          en: 'Man', hi: 'माण', mr: 'माण', ta: 'மான்', te: 'మాన్',
          bn: 'মান', gu: 'માણ', kn: 'ಮಾನ್', pa: 'ਮਾਨ', ur: 'مان',
          es: 'Man', fr: 'Man'
        }
      }
    ]
  },
  {
    id: 'kolhapur',
    name: 'Kolhapur',
    names: {
      en: 'Kolhapur',
      hi: 'कोल्हापुर',
      mr: 'कोल्हापूर',
      ta: 'கோலாப்பூர்',
      te: 'కొల్హాపూర్',
      bn: 'কোলহাপুর',
      gu: 'કોલ્હાપુર',
      kn: 'ಕೊಲ್ಹಾಪುರ',
      pa: 'ਕੋਲਹਾਪੁਰ',
      ur: 'کولہاپور',
      es: 'Kolhapur',
      fr: 'Kolhapur'
    },
    lat: 16.7050,
    lng: 74.2433,
    talukas: ['Karvir', 'Hatkanangle', 'Shirol', 'Panhala', 'Radhanagari', 'Kagal', 'Gadhinglaj'],
    talukaItems: [
      {
        id: 'karvir',
        name: 'Karvir',
        names: {
          en: 'Karvir', hi: 'करवीर', mr: 'करवीर', ta: 'கர்வீர்', te: 'కర్వీర్',
          bn: 'করবীর', gu: 'કરવીર', kn: 'ಕರವೀರ', pa: 'ਕਰਵੀਰ', ur: 'کرویر',
          es: 'Karvir', fr: 'Karvir'
        }
      },
      {
        id: 'hatkanangle',
        name: 'Hatkanangle',
        names: {
          en: 'Hatkanangle', hi: 'हातकणंगले', mr: 'हातकणंगले', ta: 'ஹாத்கணங்லே', te: 'హత్కణంగలే',
          bn: 'হাতকণঙ্গলে', gu: 'હાતકણંગલે', kn: 'ಹಾತಕಣಂಗಲೆ', pa: 'ਹਾਤਕਣੰਗਲੇ', ur: 'ہاتکنگلے',
          es: 'Hatkanangle', fr: 'Hatkanangle'
        }
      },
      {
        id: 'shirol',
        name: 'Shirol',
        names: {
          en: 'Shirol', hi: 'शिरोळ', mr: 'शिरोळ', ta: 'ஷிரோல்', te: 'శిరోల్',
          bn: 'শিরোল', gu: 'શિરોળ', kn: 'ಶಿರೋಳ', pa: 'ਸ਼ਿਰੋਲ', ur: 'شیرول',
          es: 'Shirol', fr: 'Shirol'
        }
      },
      {
        id: 'panhala',
        name: 'Panhala',
        names: {
          en: 'Panhala', hi: 'पन्हाळा', mr: 'पन्हाळा', ta: 'பன்ஹாலா', te: 'పన్హాలా',
          bn: 'পানহালা', gu: 'પન્હાલા', kn: 'ಪನ್ಹಾಲಾ', pa: 'ਪਨਹਾਲਾ', ur: 'پنہالا',
          es: 'Panhala', fr: 'Panhala'
        }
      },
      {
        id: 'radhanagari',
        name: 'Radhanagari',
        names: {
          en: 'Radhanagari', hi: 'राधानगरी', mr: 'राधानगरी', ta: 'ராதாநகரி', te: 'రాధానగరి',
          bn: 'রাধানগরী', gu: 'રાધાનગરી', kn: 'ರಾಧಾನಗರಿ', pa: 'ਰਾਧਾਨਗਰੀ', ur: 'رادھانگری',
          es: 'Radhanagari', fr: 'Radhanagari'
        }
      },
      {
        id: 'kagal',
        name: 'Kagal',
        names: {
          en: 'Kagal', hi: 'कागल', mr: 'कागल', ta: 'காகல்', te: 'కాగల్',
          bn: 'কাগল', gu: 'કાગલ', kn: 'ಕಾಗಲ್', pa: 'ਕਾਗਲ', ur: 'کاگل',
          es: 'Kagal', fr: 'Kagal'
        }
      },
      {
        id: 'gadhinglaj',
        name: 'Gadhinglaj',
        names: {
          en: 'Gadhinglaj', hi: 'गडहिंग्लज', mr: 'गडहिंग्लज', ta: 'கடிங்லஜ்', te: 'గడ్హింగ్లజ్',
          bn: 'গডহিংলজ', gu: 'ગડહિંગ્લજ', kn: 'ಗಢಿಂಗ್ಲಜ್', pa: 'ਗਡਹਿੰਗਲਜ', ur: 'گڈہنگلج',
          es: 'Gadhinglaj', fr: 'Gadhinglaj'
        }
      }
    ]
  },
  {
    id: 'solapur',
    name: 'Solapur',
    names: {
      en: 'Solapur',
      hi: 'सोलापुर',
      mr: 'सोलापूर',
      ta: 'சோலாப்பூர்',
      te: 'సోలాపూర్',
      bn: 'সোলাপুর',
      gu: 'સોલાપુર',
      kn: 'ಸೊಲ್ಲಾಪುರ',
      pa: 'ਸੋਲਾਪੁਰ',
      ur: 'سولاپور',
      es: 'Solapur',
      fr: 'Solapur'
    },
    lat: 17.6599,
    lng: 75.9064,
    talukas: ['Pandharpur', 'Barshi', 'Sangola', 'Madha', 'Karmala', 'Mohol', 'Akkalkot'],
    talukaItems: [
      {
        id: 'pandharpur',
        name: 'Pandharpur',
        names: {
          en: 'Pandharpur', hi: 'पंढरपुर', mr: 'पंढरपूर', ta: 'பண்டரிபுரம்', te: 'పంఢర్‌పూర్',
          bn: 'পন্ধরপুর', gu: 'પંઢરપુર', kn: 'ಪಂಢರಪುರ', pa: 'ਪੰਢਰਪੁਰ', ur: 'پندھرپور',
          es: 'Pandharpur', fr: 'Pandharpur'
        }
      },
      {
        id: 'barshi',
        name: 'Barshi',
        names: {
          en: 'Barshi', hi: 'बार्शी', mr: 'बार्शी', ta: 'பார்ஷி', te: 'బార్శి',
          bn: 'বার্শী', gu: 'બાર્શી', kn: 'ಬಾರ್ಶಿ', pa: 'ਬਾਰਸ਼ੀ', ur: 'بارشی',
          es: 'Barshi', fr: 'Barshi'
        }
      },
      {
        id: 'sangola',
        name: 'Sangola',
        names: {
          en: 'Sangola', hi: 'सांगोला', mr: 'सांगोला', ta: 'சாங்கோலா', te: 'సాంగోలా',
          bn: 'সাঙ্গোলা', gu: 'સાંગોલા', kn: 'ಸಾಂಗೋಲಾ', pa: 'ਸਾਂਗੋਲਾ', ur: 'سانگولا',
          es: 'Sangola', fr: 'Sangola'
        }
      },
      {
        id: 'madha',
        name: 'Madha',
        names: {
          en: 'Madha', hi: 'माढा', mr: 'माढा', ta: 'மாதா', te: 'మాధా',
          bn: 'মাধা', gu: 'માઢા', kn: 'ಮಾಧಾ', pa: 'ਮਾਢਾ', ur: 'مادھا',
          es: 'Madha', fr: 'Madha'
        }
      },
      {
        id: 'karmala',
        name: 'Karmala',
        names: {
          en: 'Karmala', hi: 'करमाळा', mr: 'करमाळा', ta: 'கர்மாலா', te: 'కర్మాలా',
          bn: 'করমালা', gu: 'કરમાળા', kn: 'ಕರ್ಮಾಲಾ', pa: 'ਕਰਮਾਲਾ', ur: 'کرمالا',
          es: 'Karmala', fr: 'Karmala'
        }
      },
      {
        id: 'mohol',
        name: 'Mohol',
        names: {
          en: 'Mohol', hi: 'मोहोळ', mr: 'मोहोळ', ta: 'மோஹோல்', te: 'మోహోల్',
          bn: 'মোহোল', gu: 'મોહોળ', kn: 'ಮೋಹೋಲ್', pa: 'ਮੋਹੋਲ', ur: 'موہول',
          es: 'Mohol', fr: 'Mohol'
        }
      },
      {
        id: 'akkalkot',
        name: 'Akkalkot',
        names: {
          en: 'Akkalkot', hi: 'अक्कलकोट', mr: 'अक्कलकोट', ta: 'அக்கல்கோட்', te: 'అక్కల్కోట్',
          bn: 'আক্কেলকোট', gu: 'અક્કલકોટ', kn: 'ಅಕ್ಕಲಕೋಟೆ', pa: 'ਅੱਕਲਕੋਟ', ur: 'اکل کوٹ',
          es: 'Akkalkot', fr: 'Akkalkot'
        }
      }
    ]
  },
  {
    id: 'sangli',
    name: 'Sangli',
    names: {
      en: 'Sangli',
      hi: 'सांगली',
      mr: 'सांगली',
      ta: 'சாங்லி',
      te: 'సాంగ్లీ',
      bn: 'সাংলি',
      gu: 'સાંગલી',
      kn: 'ಸಾಂಗ್ಲಿ',
      pa: 'ਸਾਂਗਲੀ',
      ur: 'سانگلی',
      es: 'Sangli',
      fr: 'Sangli'
    },
    lat: 16.8524,
    lng: 74.5815,
    talukas: ['Miraj', 'Tasgaon', 'Walwa (Islampur)', 'Shirala', 'Khanapur', 'Atpadi', 'Jat'],
    talukaItems: [
      {
        id: 'miraj',
        name: 'Miraj',
        names: {
          en: 'Miraj', hi: 'मिरज', mr: 'मिरज', ta: 'மிராஜ்', te: 'మిరాజ్',
          bn: 'মিরাজ', gu: 'મિરજ', kn: 'ಮಿರಜ್', pa: 'ਮਿਰਜ', ur: 'میراج',
          es: 'Miraj', fr: 'Miraj'
        }
      },
      {
        id: 'tasgaon',
        name: 'Tasgaon',
        names: {
          en: 'Tasgaon', hi: 'तासगाव', mr: 'तासगाव', ta: 'தாஸ்கான்', te: 'తాస్‌గావ్',
          bn: 'তাসগাঁও', gu: 'તાસગાંવ', kn: 'ತಾಸ್‌ಗಾಂವ್', pa: 'ਤਾਸਗਾਂਵ', ur: 'تاسگاؤں',
          es: 'Tasgaon', fr: 'Tasgaon'
        }
      },
      {
        id: 'walwa',
        name: 'Walwa (Islampur)',
        names: {
          en: 'Walwa (Islampur)', hi: 'वाळवा (इस्लामपुर)', mr: 'वाळवा (इस्लामपूर)',
          ta: 'வால்வா (இஸ்லாம்பூர்)', te: 'వాల్వా (ఇస్లాంపూర్)', bn: 'ওয়ালওয়া (ইসলামপুর)',
          gu: 'વાળવા (ઇસ્લામપુર)', kn: 'ವಾಲ್ವಾ (ಇಸ್ಲಾಂಪುರ)', pa: 'ਵਾਲਵਾ (ਇਸਲਾਮਪੁਰ)',
          ur: 'والوا (اسلام پور)', es: 'Walwa (Islampur)', fr: 'Walwa (Islampur)'
        }
      },
      {
        id: 'shirala',
        name: 'Shirala',
        names: {
          en: 'Shirala', hi: 'शिराळा', mr: 'शिराळा', ta: 'ஷிராலா', te: 'శిరాలా',
          bn: 'শিরালা', gu: 'શિરાળા', kn: 'ಶಿರಾಳಾ', pa: 'ਸ਼ਿਰਾਲਾ', ur: 'شیرالا',
          es: 'Shirala', fr: 'Shirala'
        }
      },
      {
        id: 'khanapur',
        name: 'Khanapur',
        names: {
          en: 'Khanapur', hi: 'खानापुर', mr: 'खानापूर', ta: 'கானாபூர்', te: 'ఖానాపూర్',
          bn: 'খানাপুর', gu: 'ખાનાપુર', kn: 'ಖಾನಾಪುರ', pa: 'ਖਾਨਾਪੁਰ', ur: 'خاناپور',
          es: 'Khanapur', fr: 'Khanapur'
        }
      },
      {
        id: 'atpadi',
        name: 'Atpadi',
        names: {
          en: 'Atpadi', hi: 'आटपाडी', mr: 'आटपाडी', ta: 'ஆட்பாடி', te: 'ఆట్పాడి',
          bn: 'আটপাডি', gu: 'આટપાડી', kn: 'ಆಟಪಾಡಿ', pa: 'ਆਟਪਾਡੀ', ur: 'آٹپاڈی',
          es: 'Atpadi', fr: 'Atpadi'
        }
      },
      {
        id: 'jat',
        name: 'Jat',
        names: {
          en: 'Jat', hi: 'जत', mr: 'जत', ta: 'ஜத்', te: 'జత్',
          bn: 'জত', gu: 'જત', kn: 'ಜತ್', pa: 'ਜਤ', ur: 'جت',
          es: 'Jat', fr: 'Jat'
        }
      }
    ]
  },
  {
    id: 'nashik',
    name: 'Nashik',
    names: {
      en: 'Nashik',
      hi: 'नासिक',
      mr: 'नाशिक',
      ta: 'நாசிக்',
      te: 'నాసిక్',
      bn: 'নাসিক',
      gu: 'નાસિક',
      kn: 'ನಾಸಿಕ್',
      pa: 'ਨਾਸਿਕ',
      ur: 'ناسک',
      es: 'Nashik',
      fr: 'Nashik'
    },
    lat: 19.9975,
    lng: 73.7898,
    talukas: ['Niphad', 'Malegaon', 'Sinnar', 'Yeola', 'Dindori', 'Kalwan', 'Baglan', 'Trimbak'],
    talukaItems: [
      {
        id: 'niphad',
        name: 'Niphad',
        names: {
          en: 'Niphad', hi: 'निफाड', mr: 'निफाड', ta: 'நிபாத்', te: 'నిఫాడ్',
          bn: 'নিফাড়', gu: 'નિફાડ', kn: 'ನಿಫಾಡ್', pa: 'ਨਿਫਾੜ', ur: 'نپھاڑ',
          es: 'Niphad', fr: 'Niphad'
        }
      },
      {
        id: 'malegaon',
        name: 'Malegaon',
        names: {
          en: 'Malegaon', hi: 'मालेगांव', mr: 'मालेगाव', ta: 'மலேகான்', te: 'మాలేగావ్',
          bn: 'মালেগাঁও', gu: 'માલેગાંવ', kn: 'ಮಾಲೆಗಾಂವ್', pa: 'ਮਾਲੇਗਾਂਵ', ur: 'مالیگاؤں',
          es: 'Malegaon', fr: 'Malegaon'
        }
      },
      {
        id: 'sinnar',
        name: 'Sinnar',
        names: {
          en: 'Sinnar', hi: 'सिन्नर', mr: 'सिन्नर', ta: 'சின்னார்', te: 'సిన్నార్',
          bn: 'সিন্নার', gu: 'સિન્નર', kn: 'ಸಿನ್ನಾರ್', pa: 'ਸਿੰਨਰ', ur: 'سنر',
          es: 'Sinnar', fr: 'Sinnar'
        }
      },
      {
        id: 'yeola',
        name: 'Yeola',
        names: {
          en: 'Yeola', hi: 'येवला', mr: 'येवला', ta: 'யேவ்லா', te: 'యేవోలా',
          bn: 'ইয়েওলা', gu: 'યેવલા', kn: 'ಯೇವೊಲಾ', pa: 'ਯੇਵਲਾ', ur: 'یولا',
          es: 'Yeola', fr: 'Yeola'
        }
      },
      {
        id: 'dindori',
        name: 'Dindori',
        names: {
          en: 'Dindori', hi: 'दिंडोरी', mr: 'दिंडोरी', ta: 'திண்டோரி', te: 'దిండోరి',
          bn: 'দিন্ডোরি', gu: 'દિંડોરી', kn: 'ದಿಂಡೋರಿ', pa: 'ਦਿੰਡੋਰੀ', ur: 'ڈنڈوری',
          es: 'Dindori', fr: 'Dindori'
        }
      },
      {
        id: 'kalwan',
        name: 'Kalwan',
        names: {
          en: 'Kalwan', hi: 'कळवण', mr: 'कळवण', ta: 'கல்வான்', te: 'కల్వాన్',
          bn: 'কালওয়ান', gu: 'કળવણ', kn: 'ಕಲ್ವಾನ್', pa: 'ਕਲਵਾਨ', ur: 'کلوَن',
          es: 'Kalwan', fr: 'Kalwan'
        }
      },
      {
        id: 'baglan',
        name: 'Baglan',
        names: {
          en: 'Baglan', hi: 'बागलाण', mr: 'बागलाण', ta: 'பாக்லான்', te: 'బాగ్లాన్',
          bn: 'বাগলান', gu: 'બાગલાણ', kn: 'ಬಾಗ್ಲಾನ್', pa: 'ਬਾਗਲਾਨ', ur: 'باگلان',
          es: 'Baglan', fr: 'Baglan'
        }
      },
      {
        id: 'trimbak',
        name: 'Trimbak',
        names: {
          en: 'Trimbak', hi: 'त्र्यंबकेश्वर', mr: 'त्र्यंबकेश्वर', ta: 'திரிம்பக்', te: 'త్రింబక్',
          bn: 'ত্র্যম্বক', gu: 'ત્ર્યંબકેશ્વર', kn: 'ತ್ರ್ಯಂಬಕ್', pa: 'ਤ੍ਰਿਅੰਬਕ', ur: 'ترمبک',
          es: 'Trimbak', fr: 'Trimbak'
        }
      }
    ]
  },
  {
    id: 'ahmednagar',
    name: 'Ahmednagar',
    names: {
      en: 'Ahmednagar',
      hi: 'अहमदनगर',
      mr: 'अहमदनगर',
      ta: 'அகமத்நகர்',
      te: 'అహ్మద్ నగర్',
      bn: 'আহমেদনগর',
      gu: 'અહમદનગર',
      kn: 'ಅಹ್ಮದ್‌ನಗರ',
      pa: 'ਅਹਿਮਦਨਗਰ',
      ur: 'احمد نگر',
      es: 'Ahmednagar',
      fr: 'Ahmednagar'
    },
    lat: 19.0952,
    lng: 74.7496,
    talukas: ['Rahata (Shirdi)', 'Sangamner', 'Shrirampur', 'Kopargaon', 'Newasa', 'Parner', 'Shevgaon'],
    talukaItems: [
      {
        id: 'rahata',
        name: 'Rahata (Shirdi)',
        names: {
          en: 'Rahata (Shirdi)', hi: 'राहाता (शिर्डी)', mr: 'राहाता (शिर्डी)',
          ta: 'ராஹாதா (ஷீரடி)', te: 'రాహతా (షిర్డీ)', bn: 'রাহাতা (শিরডি)',
          gu: 'રાહાતા (શિરડી)', kn: 'ರಾಹತಾ (ಶಿರಡಿ)', pa: 'ਰਾਹਾਤਾ (ਸ਼ਿਰਡੀ)',
          ur: 'راہتا (شردی)', es: 'Rahata (Shirdi)', fr: 'Rahata (Shirdi)'
        }
      },
      {
        id: 'sangamner',
        name: 'Sangamner',
        names: {
          en: 'Sangamner', hi: 'संगमनेर', mr: 'संगमनेर', ta: 'சங்கமனேர்', te: 'సంగమ్నేర్',
          bn: 'সঙ্গমনেড়', gu: 'સંગમનેર', kn: 'ಸಂಗಮ್ನೇರ್', pa: 'ਸੰਗਮਨੇਰ', ur: 'سنگمنیر',
          es: 'Sangamner', fr: 'Sangamner'
        }
      },
      {
        id: 'shrirampur',
        name: 'Shrirampur',
        names: {
          en: 'Shrirampur', hi: 'श्रीरामपुर', mr: 'श्रीरामपूर', ta: 'ஸ்ரீராம்பூர்', te: 'శ్రీరాంపూర్',
          bn: 'শ্রীরামপুর', gu: 'શ્રીરામપુર', kn: 'ಶ್ರೀರಾಮ್‌ಪುರ', pa: 'ਸ਼੍ਰੀਰਾਮਪੁਰ', ur: 'شری رام پور',
          es: 'Shrirampur', fr: 'Shrirampur'
        }
      },
      {
        id: 'kopargaon',
        name: 'Kopargaon',
        names: {
          en: 'Kopargaon', hi: 'कोपरगांव', mr: 'कोपरगाव', ta: 'கோபர்கான்', te: 'కోపర్‌గావ్',
          bn: 'কোপারগাঁও', gu: 'કોપરગાંવ', kn: 'ಕೋಪರ್‌ಗಾಂವ್', pa: 'ਕੋਪਰਗਾਂਵ', ur: 'کوپرگاؤں',
          es: 'Kopargaon', fr: 'Kopargaon'
        }
      },
      {
        id: 'newasa',
        name: 'Newasa',
        names: {
          en: 'Newasa', hi: 'नेवासा', mr: 'नेवासा', ta: 'நேவாசா', te: 'నేవాసా',
          bn: 'নেওয়াসা', gu: 'નેવાસા', kn: 'ನೇವಾಸ', pa: 'ਨੇਵਾਸਾ', ur: 'نیواسا',
          es: 'Newasa', fr: 'Newasa'
        }
      },
      {
        id: 'parner',
        name: 'Parner',
        names: {
          en: 'Parner', hi: 'पारनेर', mr: 'पारनेर', ta: 'பார்னர்', te: 'పార్నెర్',
          bn: 'পার্নের', gu: 'પારનેર', kn: 'ಪಾರ್ನೆರ್', pa: 'ਪਾਰਨੇਰ', ur: 'پارنیر',
          es: 'Parner', fr: 'Parner'
        }
      },
      {
        id: 'shevgaon',
        name: 'Shevgaon',
        names: {
          en: 'Shevgaon', hi: 'शेवगांव', mr: 'शेवगाव', ta: 'ஷேவ்கான்', te: 'షెవ్‌గావ్',
          bn: 'শেভগাঁও', gu: 'શેવગાંવ', kn: 'ಶೇವ್‌ಗಾಂವ್', pa: 'ਸ਼ੇਵਗਾਂਵ', ur: 'شیوگاؤں',
          es: 'Shevgaon', fr: 'Shevgaon'
        }
      }
    ]
  },
  {
    id: 'chhatrapati_sambhaji_nagar',
    name: 'Chhatrapati Sambhaji Nagar',
    names: {
      en: 'Chhatrapati Sambhaji Nagar',
      hi: 'छत्रपति संभाजी नगर',
      mr: 'छत्रपती संभाजीनगर',
      ta: 'சத்ரபதி சம்பாஜி நகர்',
      te: 'ఛత్రపతి సంభాజీ నగర్',
      bn: 'ছত্রপতি সম্ভাজিনগর',
      gu: 'છત્રપતિ સંભાજી નગર',
      kn: 'ಛತ್ರಪತಿ ಸಂಭಾಜಿ ನಗರ',
      pa: 'ਛੱਤਰਪਤੀ ਸੰਭਾਜੀ ਨਗਰ',
      ur: 'چھترپتی سمبھاجی نگر',
      es: 'Chhatrapati Sambhaji Nagar',
      fr: 'Chhatrapati Sambhaji Nagar'
    },
    lat: 19.8762,
    lng: 75.3433,
    talukas: ['Paithan', 'Gangapur', 'Vaijapur', 'Kannad', 'Sillod', 'Khuldabad'],
    talukaItems: [
      {
        id: 'paithan',
        name: 'Paithan',
        names: {
          en: 'Paithan', hi: 'पैठण', mr: 'पैठण', ta: 'பைத்தான்', te: 'పైథాన్',
          bn: 'পৈঠন', gu: 'પૈઠણ', kn: 'ಪೈಠಾನ್', pa: 'ਪੈਠਣ', ur: 'پیٹھن',
          es: 'Paithan', fr: 'Paithan'
        }
      },
      {
        id: 'gangapur',
        name: 'Gangapur',
        names: {
          en: 'Gangapur', hi: 'गंगापुर', mr: 'गंगापूर', ta: 'கங்காபூர்', te: 'గంగాపూర్',
          bn: 'গঙ্গাপুর', gu: 'ગંગાપુર', kn: 'ಗಂಗಾಪುರ', pa: 'ਗੰਗਾਪੁਰ', ur: 'گنگاپور',
          es: 'Gangapur', fr: 'Gangapur'
        }
      },
      {
        id: 'vaijapur',
        name: 'Vaijapur',
        names: {
          en: 'Vaijapur', hi: 'वैजापुर', mr: 'वैजापूर', ta: 'வைஜாபூர்', te: 'వైజాపూర్',
          bn: 'বৈজাপুর', gu: 'વૈજાપુર', kn: 'ವೈಜಾಪುರ', pa: 'ਵੈਜਾਪੁਰ', ur: 'ویجاپور',
          es: 'Vaijapur', fr: 'Vaijapur'
        }
      },
      {
        id: 'kannad',
        name: 'Kannad',
        names: {
          en: 'Kannad', hi: 'कन्नड', mr: 'कन्नड', ta: 'கன்னட்', te: 'కన్నడ్',
          bn: 'কন্নড়', gu: 'કન્નડ', kn: 'ಕನ್ನಡ್', pa: 'ਕੰਨੜ', ur: 'کنڑ',
          es: 'Kannad', fr: 'Kannad'
        }
      },
      {
        id: 'sillod',
        name: 'Sillod',
        names: {
          en: 'Sillod', hi: 'सिल्लोड', mr: 'सिल्लोड', ta: 'சில்லோட்', te: 'సిల్లోడ్',
          bn: 'সিলোদ', gu: 'સિલ્લોડ', kn: 'ಸಿಲ್ಲೋಡ್', pa: 'ਸਿੱਲੋਡ', ur: 'سلوڈ',
          es: 'Sillod', fr: 'Sillod'
        }
      },
      {
        id: 'khuldabad',
        name: 'Khuldabad',
        names: {
          en: 'Khuldabad', hi: 'खुलदाबाद', mr: 'खुलदाबाद', ta: 'குல்தாபாத்', te: 'ఖుల్దాబాద్',
          bn: 'খুলদাবাদ', gu: 'ખુલદાબાદ', kn: 'ಖುಲ್ದಾಬಾದ್', pa: 'ਖੁਲਦਾਬਾਦ', ur: 'خلدآباد',
          es: 'Khuldabad', fr: 'Khuldabad'
        }
      }
    ]
  },
  {
    id: 'ratnagiri',
    name: 'Ratnagiri',
    names: {
      en: 'Ratnagiri',
      hi: 'रत्नागिरी',
      mr: 'रत्नागिरी',
      ta: 'ரத்னகிரி',
      te: 'రత్నగిరి',
      bn: 'রত্নগিরি',
      gu: 'રત્નાગિરી',
      kn: 'ರತ್ನಗಿರಿ',
      pa: 'ਰਤਨਾਗਿਰੀ',
      ur: 'رتناگری',
      es: 'Ratnagiri',
      fr: 'Ratnagiri'
    },
    lat: 16.9902,
    lng: 73.3120,
    talukas: ['Chiplun', 'Dapoli', 'Guhagar', 'Khed', 'Sangameshwar', 'Rajapur', 'Lanja'],
    talukaItems: [
      {
        id: 'chiplun',
        name: 'Chiplun',
        names: {
          en: 'Chiplun', hi: 'चिपळूण', mr: 'चिपळूण', ta: 'சிப்லூன்', te: 'చిప్లూన్',
          bn: 'চিপলুন', gu: 'ચિપળૂણ', kn: 'ಚಿಪ್ಲೂನ್', pa: 'ਚਿਪਲੂਨ', ur: 'چپلون',
          es: 'Chiplun', fr: 'Chiplun'
        }
      },
      {
        id: 'dapoli',
        name: 'Dapoli',
        names: {
          en: 'Dapoli', hi: 'दापोली', mr: 'दापोली', ta: 'தாபோலி', te: 'దాపోలి',
          bn: 'দাপোলি', gu: 'દાપોલી', kn: 'ದಾಪೋಲಿ', pa: 'ਦਾਪੋਲੀ', ur: 'داپولی',
          es: 'Dapoli', fr: 'Dapoli'
        }
      },
      {
        id: 'guhagar',
        name: 'Guhagar',
        names: {
          en: 'Guhagar', hi: 'गुहागर', mr: 'गुहागर', ta: 'குஹாகர்', te: 'గుహాఘర్',
          bn: 'গুহাগড়', gu: 'ગુહાગર', kn: 'ಗುಹಾಗರ್', pa: 'ਗੁਹਾਗਰ', ur: 'گہاگر',
          es: 'Guhagar', fr: 'Guhagar'
        }
      },
      {
        id: 'khed',
        name: 'Khed',
        names: {
          en: 'Khed', hi: 'खेड', mr: 'खेड', ta: 'கேட்', te: 'ఖేడ్',
          bn: 'খেড', gu: 'ખેડ', kn: 'ಖೇಡ್', pa: 'ਖੇਡ', ur: 'کھیڈ',
          es: 'Khed', fr: 'Khed'
        }
      },
      {
        id: 'sangameshwar',
        name: 'Sangameshwar',
        names: {
          en: 'Sangameshwar', hi: 'संगमेश्वर', mr: 'संगमेश्वर', ta: 'சங்கமேஷ்வர்', te: 'సంగమేశ్వర్',
          bn: 'সঙ্গমেশ্বর', gu: 'સંગમેશ્વર', kn: 'ಸಂಗಮೇಶ್ವರ', pa: 'ਸੰਗਮੇਸ਼ਵਰ', ur: 'سنگمیشور',
          es: 'Sangameshwar', fr: 'Sangameshwar'
        }
      },
      {
        id: 'rajapur',
        name: 'Rajapur',
        names: {
          en: 'Rajapur', hi: 'राजापुर', mr: 'राजापूर', ta: 'ராஜாபூர்', te: 'రాజాపూర్',
          bn: 'রাজাপুর', gu: 'રાજાપુર', kn: 'ರಾಜಾಪುರ', pa: 'ਰਾਜਾਪੁਰ', ur: 'راجا پور',
          es: 'Rajapur', fr: 'Rajapur'
        }
      },
      {
        id: 'lanja',
        name: 'Lanja',
        names: {
          en: 'Lanja', hi: 'लांजा', mr: 'लांजा', ta: 'லான்ஜா', te: 'లాంజా',
          bn: 'লাঞ্জা', gu: 'લાંજા', kn: 'ಲಾಂಜಾ', pa: 'ਲਾਂਜਾ', ur: 'لانجا',
          es: 'Lanja', fr: 'Lanja'
        }
      }
    ]
  },
  {
    id: 'nagpur',
    name: 'Nagpur',
    names: {
      en: 'Nagpur',
      hi: 'नागपुर',
      mr: 'नागपूर',
      ta: 'நாக்பூர்',
      te: 'నాగ్‌పూర్',
      bn: 'নাগপুর',
      gu: 'નાગપુર',
      kn: 'ನಾಗಪುರ',
      pa: 'ਨਾਗਪੁਰ',
      ur: 'ناگپور',
      es: 'Nagpur',
      fr: 'Nagpur'
    },
    lat: 21.1458,
    lng: 79.0882,
    talukas: ['Katol', 'Saoner', 'Umred', 'Ramtek', 'Hingna', 'Narkhed', 'Kamptee'],
    talukaItems: [
      {
        id: 'katol',
        name: 'Katol',
        names: {
          en: 'Katol', hi: 'काटोल', mr: 'काटोल', ta: 'காடோல்', te: 'కాటోల్',
          bn: 'কাটোল', gu: 'કાટોલ', kn: 'ಕಾಟೋಲ್', pa: 'ਕਾਟੋਲ', ur: 'کاٹول',
          es: 'Katol', fr: 'Katol'
        }
      },
      {
        id: 'saoner',
        name: 'Saoner',
        names: {
          en: 'Saoner', hi: 'सावनेर', mr: 'सावनेर', ta: 'சாவ்னர்', te: 'సావ్నేర్',
          bn: 'সাওনের', gu: 'સાવનેર', kn: 'ಸಾವ್ನೆರ್', pa: 'ਸਾਵਨੇਰ', ur: 'ساونیر',
          es: 'Saoner', fr: 'Saoner'
        }
      },
      {
        id: 'umred',
        name: 'Umred',
        names: {
          en: 'Umred', hi: 'उमरेड', mr: 'उमरेड', ta: 'உம்ரெட்', te: 'ఉమ్రేడ్',
          bn: 'উমরেড', gu: 'ઉમરેડ', kn: 'ಉಮ್ರೆಡ್', pa: 'ਉਮਰੇਡ', ur: 'امریڈ',
          es: 'Umred', fr: 'Umred'
        }
      },
      {
        id: 'ramtek',
        name: 'Ramtek',
        names: {
          en: 'Ramtek', hi: 'रामटेक', mr: 'रामटेक', ta: 'ராம்டெக்', te: 'రామ్‌టెక్',
          bn: 'রামটেক', gu: 'રામટેક', kn: 'ರಾಮ್‌ಟೆಕ್', pa: 'ਰਾਮਟੇਕ', ur: 'رامٹیک',
          es: 'Ramtek', fr: 'Ramtek'
        }
      },
      {
        id: 'hingna',
        name: 'Hingna',
        names: {
          en: 'Hingna', hi: 'हिंगणा', mr: 'हिंगणा', ta: 'ஹிங்னா', te: 'హింగ్నా',
          bn: 'হিঙ্গনা', gu: 'હિંગણા', kn: 'ಹಿಂಗ್ನಾ', pa: 'ਹਿੰਗਣਾ', ur: 'ہنگنا',
          es: 'Hingna', fr: 'Hingna'
        }
      },
      {
        id: 'narkhed',
        name: 'Narkhed',
        names: {
          en: 'Narkhed', hi: 'नरखेड', mr: 'नरखेड', ta: 'நர்கேட்', te: 'నార్ఖేడ్',
          bn: 'নরখেড', gu: 'નરખેડ', kn: 'ನಾರ್ಖೇಡ್', pa: 'ਨਰਖੇਡ', ur: 'نرکھیڈ',
          es: 'Narkhed', fr: 'Narkhed'
        }
      },
      {
        id: 'kamptee',
        name: 'Kamptee',
        names: {
          en: 'Kamptee', hi: 'कामठी', mr: 'कामठी', ta: 'காம்தி', te: 'కామ్టీ',
          bn: 'কামঠি', gu: 'કામઠી', kn: 'ಕಾಮ್ತಿ', pa: 'ਕਾਮਠੀ', ur: 'کامپٹی',
          es: 'Kamptee', fr: 'Kamptee'
        }
      }
    ]
  }
];

export interface MultilingualHub extends PickupDropPoint {
  names: LocalizedString;
  addressNames?: Partial<LocalizedString>;
}

export const MAHARASHTRA_HUBS: MultilingualHub[] = [
  {
    id: 'hub_pune_01',
    name: 'Baramati APMC Agri-Hub & Cold Chain',
    names: {
      en: 'Baramati APMC Agri-Hub & Cold Chain',
      hi: 'बारामती एपीएमसी कृषि हब एवं कोल्ड चेन',
      mr: 'बारामती एपीएमसी कृषी हब आणि शीतगृह',
      ta: 'பராமதி ஏபிஎம்சி விவசாய மையம் மற்றும் குளிர்பதன கிடங்கு',
      te: 'బారామతి ఎపిఎంసి వ్యవసాయ హబ్ & కోల్డ్ చైన్',
      bn: 'বারামতী এপিএমসি কৃষি হাব ও কোল্ড চেইন',
      gu: 'બારામતી એપીએમસી કૃષિ હબ અને કોલ્ડ ચેઇન',
      kn: 'ಬಾರಾಮತಿ ಎಪಿಎಂಸಿ ಕೃಷಿ ಹಬ್ ಮತ್ತು ಶೀತಲ ಶೇಖರಣೆ',
      pa: 'ਬਾਰਾਮਤੀ ਏਪੀਐਮਸੀ ਖੇਤੀਬਾੜੀ ਹੱਬ ਅਤੇ ਕੋਲਡ ਚੇਨ',
      ur: 'بارامتی اے پی ایم سی ایگری ہب اور کولڈ چین',
      es: 'Centro Agrícola y Cadena de Frío Baramati APMC',
      fr: 'Plateforme Agricole et Chaîne du Froid Baramati APMC'
    },
    type: 'APMC_MANDI',
    villageOrCity: 'Baramati',
    taluka: 'Baramati',
    district: 'Pune',
    state: 'Maharashtra',
    address: 'Kisan Krushi Bhavan, MIDC Road, Baramati',
    latitude: 18.1517,
    longitude: 74.5775,
    operatingStatus: 'OPEN',
    operatingHours: '05:00 AM - 09:00 PM',
    capacityKg: 15000,
    contactPerson: 'Kailas Jadhav (Mandi Supervisor)',
    contactPhone: '+91 94220 12890',
    storageFeatures: ['Cold Storage (0-4°C)', 'Weighbridge 50T', 'Insulated Crating', 'Loading Dock']
  },
  {
    id: 'hub_pune_02',
    name: 'Bhigwan Rural Fish & Produce Depot',
    names: {
      en: 'Bhigwan Rural Fish & Produce Depot',
      hi: 'भिगवण ग्रामीण मत्स्य एवं उपज डिपो',
      mr: 'भिगवण ग्रामीण मत्स्य व शेतीमाल डेपो',
      ta: 'பிக்வான் கிராமப்புற மீன் மற்றும் விளைபொருள் கிடங்கு',
      te: 'భిగ్వాన్ గ్రామీణ మత్స్య & వ్యవసాయ డిపో',
      bn: 'ভিগওয়ান গ্রামীণ মাছ ও পণ্য ডিপো',
      gu: 'ભિગવણ ગ્રામીણ માછલી અને ઉપજ ડેપો',
      kn: 'ಭಿಗವಾನ್ ಗ್ರಾಮೀಣ ಮೀನು ಮತ್ತು ಉತ್ಪನ್ನ ಡಿಪೋ',
      pa: 'ਭਿਗਵਨ ਦਿਹਾਤੀ ਮੱਛੀ ਅਤੇ ਉਪਜ ਡਿਪੂ',
      ur: 'بھگون دیہی مچھلی اور زرعی پیداوار ڈپو',
      es: 'Depósito Rural de Pescado y Productos de Bhigwan',
      fr: 'Dépôt Rural de Poissons et Produits de Bhigwan'
    },
    type: 'GRAM_PANCHAYAT_HUB',
    villageOrCity: 'Bhigwan',
    taluka: 'Indapur',
    district: 'Pune',
    state: 'Maharashtra',
    address: 'NH65 Solapur-Pune Highway, Near Bhigwan Chowk',
    latitude: 18.2917,
    longitude: 74.7672,
    operatingStatus: '24_7',
    operatingHours: 'Open 24/7',
    capacityKg: 8000,
    contactPerson: 'Sanjay Shinde (Hub Manager)',
    contactPhone: '+91 98220 99112',
    storageFeatures: ['Ice Pack Storage', 'Night Drop Box', 'Forklift Loading', 'CCTV Secured']
  },
  {
    id: 'hub_pune_03',
    name: 'Gultekdi Market Yard Terminal Gate 4',
    names: {
      en: 'Gultekdi Market Yard Terminal Gate 4',
      hi: 'गुलटेकड़ी मार्केट यार्ड टर्मिनल गेट 4',
      mr: 'गुलटेकडी मार्केट यार्ड टर्मिनल गेट ४',
      ta: 'குல்தேக்டி மார்க்கெட் யார்டு முனையம் கேட் 4',
      te: 'గుల్టేక్డి మార్కెట్ యార్డ్ టెర్మినల్ గేట్ 4',
      bn: 'গুলটেকড়ি মার্কেট ইয়ার্ড টার্মিনাল গেট ৪',
      gu: 'ગુલટેકડી માર્કેટ યાર્ડ ટર્મિનલ ગેટ 4',
      kn: 'ಗುಲ್ಟೇಕ್ಡಿ ಮಾರ್ಕೆಟ್ ಯಾರ್ಡ್ ಟರ್ಮಿನಲ್ ಗೇಟ್ 4',
      pa: 'ਗੁਲਟੇਕੜੀ ਮਾਰਕੀਟ ਯਾਰਡ ਟਰਮੀਨਲ ਗੇਟ 4',
      ur: 'گلٹیکڑی مارکیٹ یارڈ ٹرمینل گیٹ 4',
      es: 'Terminal de Mercado Gultekdi Puerta 4',
      fr: 'Terminal du Marché de Gultekdi Porte 4'
    },
    type: 'APMC_MANDI',
    villageOrCity: 'Pune',
    taluka: 'Haveli',
    district: 'Pune',
    state: 'Maharashtra',
    address: 'APMC Shed 12, Gultekdi Market Yard, Pune',
    latitude: 18.4975,
    longitude: 73.8643,
    operatingStatus: 'OPEN',
    operatingHours: '04:00 AM - 10:00 PM',
    capacityKg: 50000,
    contactPerson: 'Rameshwar More (Chief Officer)',
    contactPhone: '+91 98221 44556',
    storageFeatures: ['Heavy Vehicle Bay', 'Dry Warehousing', 'Sorting Floor', 'Electronic Weighing']
  },
  {
    id: 'hub_satara_01',
    name: 'Karad Sugar Belt & Vegetable Hub',
    names: {
      en: 'Karad Sugar Belt & Vegetable Hub',
      hi: 'कराड गन्ना बेल्ट एवं सब्जी हब',
      mr: 'कराड ऊस पट्टा व भाजीपाला हब',
      ta: 'கராட் சர்க்கரை மண்டலம் மற்றும் காய்கறி மையம்',
      te: 'కరాడ్ చెరకు బెల్ట్ & కూరగాయల హబ్',
      bn: 'করাড সুগার বেল্ট ও সবজি হাব',
      gu: 'કરાડ ખાંડ ક્ષેત્ર અને શાકભાજી હબ',
      kn: 'ಕರಾಡ್ ಸಕ್ಕರೆ ಬೆಲ್ಟ್ ಮತ್ತು ತರಕಾರಿ ಹಬ್',
      pa: 'ਕਰਾਡ ਸ਼ੂਗਰ ਬੈਲਟ ਅਤੇ ਸਬਜ਼ੀ ਹੱਬ',
      ur: 'کراڈ شوگر بیلٹ اور سبزی ہب',
      es: 'Centro de Verduras y Azúcar de Karad',
      fr: 'Centre de Légumes et de Sucre de Karad'
    },
    type: 'COLD_STORAGE',
    villageOrCity: 'Karad',
    taluka: 'Karad',
    district: 'Satara',
    state: 'Maharashtra',
    address: 'Malkapur Road, Near Koyna Bridge, Karad',
    latitude: 17.2885,
    longitude: 74.1831,
    operatingStatus: 'OPEN',
    operatingHours: '06:00 AM - 08:30 PM',
    capacityKg: 12000,
    contactPerson: 'Prashant Kadam',
    contactPhone: '+91 98230 77665',
    storageFeatures: ['Deep Freezing', 'Covered Stacking', 'Hydraulic Lift', 'Tarpaulin Supplies']
  },
  {
    id: 'hub_solapur_01',
    name: 'Pandharpur Pilgrimage & Agro Depot',
    names: {
      en: 'Pandharpur Pilgrimage & Agro Depot',
      hi: 'पंढरपुर तीर्थ एवं कृषि डिपो',
      mr: 'पंढरपूर तीर्थक्षेत्र व कृषी डेपो',
      ta: 'பண்டரிபுரம் புனித தலம் மற்றும் வேளாண் கிடங்கு',
      te: 'పంఢర్‌పూర్ యాత్రా స్థలం & వ్యవసాయ డిపో',
      bn: 'পন্ধরপুর তীর্থ ও কৃষি ডিপো',
      gu: 'પંઢરપુર તીર્થ અને કૃષિ ડેપો',
      kn: 'ಪಂಢರಪುರ ತೀರ್ಥ ಮತ್ತು ಕೃಷಿ ಡಿಪೋ',
      pa: 'ਪੰਢਰਪੁਰ ਤੀਰਥ ਅਤੇ ਖੇਤੀਬਾੜੀ ਡਿਪੂ',
      ur: 'پندھرپور زیارت اور ایگرو ڈپو',
      es: 'Depósito Agrícola y de Peregrinación de Pandharpur',
      fr: 'Dépôt Agricole et de Pèlerinage de Pandharpur'
    },
    type: 'DAIRY_COOP',
    villageOrCity: 'Pandharpur',
    taluka: 'Pandharpur',
    district: 'Solapur',
    state: 'Maharashtra',
    address: 'Station Road, Near Chandrabhaga Milk Union',
    latitude: 17.6775,
    longitude: 75.3283,
    operatingStatus: 'OPEN',
    operatingHours: '05:30 AM - 08:00 PM',
    capacityKg: 10000,
    contactPerson: 'Pandurang Bhosale',
    contactPhone: '+91 97650 33441',
    storageFeatures: ['Chilled Milk Bulk Cooler', 'Crate Washing Station', 'Agri Tool Staging']
  },
  {
    id: 'hub_kolhapur_01',
    name: 'Kolhapur Jaggery & Chappal Trade Hub',
    names: {
      en: 'Kolhapur Jaggery & Chappal Trade Hub',
      hi: 'कोल्हापुर गुड़ एवं चप्पल व्यापार हब',
      mr: 'कोल्हापूर गूळ व चप्पल व्यापार हब',
      ta: 'கோலாப்பூர் வெல்லம் மற்றும் காலணி வர்த்தக மையம்',
      te: 'కొల్హాపూర్ బెల్లం & చెప్పుల వాణిజ్య హబ్',
      bn: 'কোলহাপুর গুড় ও চপ্পল ট্রেড হাব',
      gu: 'કોલ્હાપુર ગોળ અને ચપ્પલ વેપાર હબ',
      kn: 'ಕೊಲ್ಹಾಪುರ ಬೆಲ್ಲ ಮತ್ತು ಪಾದರಕ್ಷೆಗಳ ವ್ಯಾಪಾರ ಹಬ್',
      pa: 'ਕੋਲਹਾਪੁਰ ਗੁੜ ਅਤੇ ਚੱਪਲ ਵਪਾਰ ਹੱਬ',
      ur: 'کولہاپور گڑ اور چپل تجارتی مرکز',
      es: 'Centro Comercial de Panela y Calzado de Kolhapur',
      fr: 'Pôle Commercial de Jaggery et Chappal de Kolhapur'
    },
    type: 'APMC_MANDI',
    villageOrCity: 'Kolhapur',
    taluka: 'Karvir',
    district: 'Kolhapur',
    state: 'Maharashtra',
    address: 'Shahu Market Yard, Temblai Hill, Kolhapur',
    latitude: 16.7050,
    longitude: 74.2433,
    operatingStatus: 'OPEN',
    operatingHours: '06:00 AM - 09:00 PM',
    capacityKg: 30000,
    contactPerson: 'Ajit Patil',
    contactPhone: '+91 94230 88990',
    storageFeatures: ['Artisanal Goods Safe Area', 'Moisture Resistant Pods', 'Heavy Truck Loading']
  },
  {
    id: 'hub_nashik_01',
    name: 'Pimpalgaon Onion & Grape Agro Terminal',
    names: {
      en: 'Pimpalgaon Onion & Grape Agro Terminal',
      hi: 'पिंपलगांव प्याज एवं अंगूर कृषि टर्मिनल',
      mr: 'पिंपळगाव कांदा व द्राक्ष कृषी टर्मिनल',
      ta: 'பிம்பல்கான் வெங்காயம் மற்றும் திராட்சை வேளாண் முனையம்',
      te: 'పింపల్‌గావ్ ఉల్లిపాయ & ద్రాక్ష వ్యవసాయ టెర్మినల్',
      bn: 'পিম্পলগাঁও পেঁয়াজ ও আঙুর কৃষি টার্মিনাল',
      gu: 'પિંપલગાંવ ડુંગળી અને દ્રાક્ષ કૃષિ ટર્મિનલ',
      kn: 'ಪಿಂಪಲ್‌ಗಾಂವ್ ಈರುಳ್ಳಿ ಮತ್ತು ದ್ರಾಕ್ಷಿ ಕೃಷಿ ಟರ್ಮಿನಲ್',
      pa: 'ਪਿੰਪਲਗਾਂਵ ਪਿਆਜ਼ ਅਤੇ ਅੰਗੂਰ ਖੇਤੀਬਾੜੀ ਟਰਮੀਨਲ',
      ur: 'پمپلگاؤں پیاز اور انگور ایگرو ٹرمینل',
      es: 'Terminal Agrícola de Cebolla y Uva de Pimpalgaon',
      fr: 'Terminal Agricole d\'Oignons et de Raisins de Pimpalgaon'
    },
    type: 'APMC_MANDI',
    villageOrCity: 'Pimpalgaon Baswant',
    taluka: 'Niphad',
    district: 'Nashik',
    state: 'Maharashtra',
    address: 'Agro Yard 2, Mumbai-Agra Highway (NH3)',
    latitude: 20.1742,
    longitude: 73.9878,
    operatingStatus: 'OPEN',
    operatingHours: '04:30 AM - 10:30 PM',
    capacityKg: 65000,
    contactPerson: 'Sachin Gaikwad',
    contactPhone: '+91 98224 55110',
    storageFeatures: ['Export Pre-cooling Unit', 'Onion Sheds with Aeration', 'Quality Inspection Lab']
  },
  {
    id: 'hub_sangli_01',
    name: 'Tasgaon Raisin & Turmeric Center',
    names: {
      en: 'Tasgaon Raisin & Turmeric Center',
      hi: 'तासगांव किशमिश एवं हल्दी केंद्र',
      mr: 'तासगाव बेदाणा व हळद केंद्र',
      ta: 'தாஸ்கான் உலர் திராட்சை மற்றும் மஞ்சள் மையம்',
      te: 'తాస్‌గావ్ కిస్‌మిస్ & పసుపు కేంద్రం',
      bn: 'তাসগাঁও কিসমিস ও হলুদ কেন্দ্র',
      gu: 'તાસગાંવ કિશમિશ અને હળદર કેન્દ્ર',
      kn: 'ತಾಸ್‌ಗಾಂವ್ ಒಣದ್ರಾಕ್ಷಿ ಮತ್ತು ಅರಿಶಿನ ಕೇಂದ್ರ',
      pa: 'ਤਾਸਗਾਂਵ ਕਿਸ਼ਮਿਸ਼ ਅਤੇ ਹਲਦੀ ਕੇਂਦਰ',
      ur: 'تاسگاؤں کشمش اور ہلدی مرکز',
      es: 'Centro de Pasas y Cúrcuma de Tasgaon',
      fr: 'Centre de Raisins Secs et Curcuma de Tasgaon'
    },
    type: 'COLD_STORAGE',
    villageOrCity: 'Tasgaon',
    taluka: 'Tasgaon',
    district: 'Sangli',
    state: 'Maharashtra',
    address: 'Miraj-Tasgaon Road, Industrial Estate',
    latitude: 17.0328,
    longitude: 74.6022,
    operatingStatus: 'OPEN',
    operatingHours: '07:00 AM - 07:30 PM',
    capacityKg: 18000,
    contactPerson: 'Mahesh Deshmukh',
    contactPhone: '+91 98229 11334',
    storageFeatures: ['Dry Controlled Humidity', 'Stack Pallet Racks', 'Security Guarded 24x7']
  },
  {
    id: 'hub_ratnagiri_01',
    name: 'Ratnagiri Alphonso & Marine Collection Point',
    names: {
      en: 'Ratnagiri Alphonso & Marine Collection Point',
      hi: 'रत्नागिरी हापूस आम एवं समुद्री उत्पाद संकलन केंद्र',
      mr: 'रत्नागिरी हापूस व सागरी उत्पादन संकलन केंद्र',
      ta: 'ரத்னகிரி அல்போன்சா மற்றும் கடல்சார் சேகரிப்பு மையம்',
      te: 'రత్నగిరి ఆల్ఫోన్సో & సముద్ర ఉత్పత్తుల సేకరణ కేంద్రం',
      bn: 'রত্নগিরি আলফানসো ও সামুদ্রিক পণ্য সংগ্রহ কেন্দ্র',
      gu: 'રત્નાગિરી હાફૂસ અને દરિયાઈ સંગ્રહ કેન્દ્ર',
      kn: 'ರತ್ನಗಿರಿ ಆಲ್ಫೋನ್ಸೋ ಮತ್ತು ಸಮುದ್ರ ಉತ್ಪನ್ನಗಳ ಸಂಗ್ರಹ ಕೇಂದ್ರ',
      pa: 'ਰਤਨਾਗਿਰੀ ਅਲਫੋਂਸੋ ਅਤੇ ਸਮੁੰਦਰੀ ਉਤਪਾਦ ਸੰਗ੍ਰਹਿ ਕੇਂਦਰ',
      ur: 'رتناگری الفانسو اور میرین کلیکشن پوائنٹ',
      es: 'Punto de Recolección Marino y Mango Alphonso de Ratnagiri',
      fr: 'Point de Collecte de Mangues Alphonso et Produits Marins de Ratnagiri'
    },
    type: 'HIGHWAY_HUB',
    villageOrCity: 'Chiplun',
    taluka: 'Chiplun',
    district: 'Ratnagiri',
    state: 'Maharashtra',
    address: 'Khed Ghat Road, Near Chiplun Railway Overbridge',
    latitude: 17.5323,
    longitude: 73.5186,
    operatingStatus: '24_7',
    operatingHours: 'Open 24/7 (Konkan Ghat Route)',
    capacityKg: 14000,
    contactPerson: 'Santosh Sawant',
    contactPhone: '+91 94223 99881',
    storageFeatures: ['Cushioned Wooden Crating', 'Ghat Vehicle Maintenance Bay', 'Emergency SOS Fuel']
  }
];

export const PACKAGE_CATEGORIES = [
  { id: 'AGRICULTURAL_PRODUCE', label: 'Agricultural Produce (Grains, Onion, Fruits)', icon: 'Wheat', baseRateKg: 1.2 },
  { id: 'DAIRY_POULTRY', label: 'Dairy, Milk & Poultry', icon: 'Milk', baseRateKg: 1.5 },
  { id: 'HANDICRAFTS_TEXTILES', label: 'Handicrafts, Paithani & Textiles', icon: 'Scissors', baseRateKg: 1.1 },
  { id: 'RETAIL_GOODS', label: 'Kirana & Rural Retail Goods', icon: 'ShoppingBag', baseRateKg: 1.0 },
  { id: 'SPARE_PARTS_HARDWARE', label: 'Agri-Machinery & Hardware Spares', icon: 'Wrench', baseRateKg: 1.3 },
  { id: 'DOCUMENTS_MEDICINE', label: 'Urgent Medicines & Documents', icon: 'Pill', baseRateKg: 2.0 },
  { id: 'OTHER', label: 'General Rural Freight', icon: 'Package', baseRateKg: 1.0 }
];

export interface VehicleTypeOption {
  id: VehicleType;
  label: string;
  names: LocalizedString;
  capacity: string;
  capacityKg: number;
  dimensions: string;
  minPrice: string;
  multiplier: number;
  isRefrigerated: boolean;
  ratePerKm: number;
  icon: string;
}

export const VEHICLE_TYPES: VehicleTypeOption[] = [
  {
    id: 'THREE_WHEELER_CARGO',
    label: 'Tempo / 3-Wheeler Cargo',
    names: {
      en: 'Tempo / 3-Wheeler Cargo',
      hi: 'टेंपो / 3-व्हीलर कार्गो',
      mr: 'टेम्पो / ३-चाकी मालवाहू',
      ta: 'டெம்போ / 3-சக்கர சரக்கு',
      te: 'టెంపో / 3-వీలర్ కార్గో',
      bn: 'টেম্পো / ৩-হুইলার কার্গো',
      gu: 'ટેમ્પો / ૩-વ્હીલર કાર્ગો',
      kn: 'ಟೆಂಪೋ / 3-ಚಕ್ರ ಸರಕು',
      pa: 'ਟੈਂਪੋ / 3-ਪਹੀਆ ਕਾਰਗੋ',
      ur: 'ٹیمپو / 3 وہیلر کارگو',
      es: 'Tempo / Carga de 3 Ruedas',
      fr: 'Tempo / Utilitaire 3 Roues'
    },
    capacity: '500 kg (0.5 T)',
    capacityKg: 500,
    dimensions: '5.5 ft x 4.0 ft (Open/Tarp)',
    minPrice: '₹220',
    multiplier: 1.0,
    isRefrigerated: false,
    ratePerKm: 12,
    icon: 'Truck'
  },
  {
    id: 'TATA_ACE_PICKUP',
    label: 'Tata Ace (Chhota Hathi)',
    names: {
      en: 'Tata Ace (Chhota Hathi)',
      hi: 'टाटा ऐस (छोटा हाथी)',
      mr: 'टाटा एस (छोटा हत्ती)',
      ta: 'டாடா ஏஸ் (சோட்டா ஹாதி)',
      te: 'టాటా ఏస్ (ఛోటా హాథీ)',
      bn: 'টাটা এস (ছোট হাতি)',
      gu: 'ટાટા એસ (છોટા હાથી)',
      kn: 'ಟಾಟಾ ಏಸ್ (ಛೋಟಾ ಹಾಥಿ)',
      pa: 'ਟਾਟਾ ਏਸ (ਛੋਟਾ ਹਾਥੀ)',
      ur: 'ٹاٹا ایس (چھوٹا ہاتھی)',
      es: 'Tata Ace (Mini Camión)',
      fr: 'Tata Ace (Mini Camion)'
    },
    capacity: '1,000 kg (1.0 T)',
    capacityKg: 1000,
    dimensions: '7.2 ft x 4.9 ft deck',
    minPrice: '₹350',
    multiplier: 1.25,
    isRefrigerated: false,
    ratePerKm: 15,
    icon: 'Truck'
  },
  {
    id: 'BOLERO_MAXITRUCK',
    label: 'Mahindra Bolero Pickup Truck',
    names: {
      en: 'Mahindra Bolero Pickup Truck',
      hi: 'महिंद्रा बोलेरो पिकअप ट्रक',
      mr: 'महिंद्रा बोलेरो पिकअप ट्रक',
      ta: 'மகிந்திரா பொலிரோ பிக்கப் டிரக்',
      te: 'మహీంద్రా బొలెరో పికప్ ట్రక్',
      bn: 'মহিন্দ্রা বোলেরো পিকআপ ট্রাক',
      gu: 'મહિન્દ્રા બોલેરો પિકઅપ ટ્રક',
      kn: 'ಮಹೀಂದ್ರಾ ಬೊಲೆರೋ ಪಿಕಪ್ ಟ್ರಕ್',
      pa: 'ਮਹਿੰਦਰਾ ਬੋਲੇਰੋ ਪਿਕਅੱਪ ਟਰੱਕ',
      ur: 'مہندرا بولیرو پک اپ ٹرک',
      es: 'Mahindra Bolero Camioneta Pickup',
      fr: 'Mahindra Bolero Camionnette Pickup'
    },
    capacity: '2,000 kg (2.0 T)',
    capacityKg: 2000,
    dimensions: '8.7 ft x 5.6 ft payload deck',
    minPrice: '₹550',
    multiplier: 1.55,
    isRefrigerated: false,
    ratePerKm: 20,
    icon: 'Truck'
  },
  {
    id: 'REFRIGERATED_TRUCK',
    label: 'Refrigerated Cold-Chain Truck',
    names: {
      en: 'Refrigerated Cold-Chain Truck',
      hi: 'रेफ्रिजरेटेड कोल्ड-चेन ट्रक',
      mr: 'वातानुकूलित कोल्ड-चेन ट्रक (रेफ्रिजरेटेड)',
      ta: 'குளிரூட்டப்பட்ட கோல்ட்-செயின் டிரக்',
      te: 'శీతలీకరణ కోల్డ్-చైన్ ట్రక్',
      bn: 'রেফ্রিজারেটেড কোল্ড-চেইন ট্রাক',
      gu: 'રેફ્રિજરેટેડ કોલ્ડ-ચેઇન ટ્રક',
      kn: 'ಶೈತ್ಯೀಕರಿಸಿದ ಕೋಲ್ಡ್-ಚೈನ್ ಟ್ರಕ್',
      pa: 'ਰੈਫ੍ਰਿਜਰੇਟਿਡ ਕੋਲਡ-ਚੇਨ ਟਰੱਕ',
      ur: 'ریفریجریٹڈ کولڈ چین ٹرک',
      es: 'Camión Frigorífico de Cadena de Frío',
      fr: 'Camion Frigorifique Chaîne du Froid'
    },
    capacity: '3,500 kg (3.5 T)',
    capacityKg: 3500,
    dimensions: '14 ft Insulated Chamber (2°C - 10°C)',
    minPrice: '₹1,200',
    multiplier: 2.1,
    isRefrigerated: true,
    ratePerKm: 28,
    icon: 'Snowflake'
  },
  {
    id: 'TRACTOR_TROLLEY',
    label: 'Agri Tractor Trolley (Bulk Mandi)',
    names: {
      en: 'Agri Tractor Trolley (Bulk Mandi)',
      hi: 'कृषि ट्रैक्टर ट्रॉली (थोक मंडी)',
      mr: 'कृषी ट्रॅक्टर ट्रॉली (थोक बाजार)',
      ta: 'விவசாய டிராக்டர் டிராலி (மொத்த மண்டி)',
      te: 'వ్యవసాయ ట్రాక్టర్ ట్రాలీ (బల్క్ మండి)',
      bn: 'কৃষি ট্র্যাক্টর ট্রলি (বাল্ক মান্ডি)',
      gu: 'કૃષિ ટ્રેક્ટર ટ્રોલી (જથ્થાબંધ મંડી)',
      kn: 'ಕೃಷಿ ಟ್ರ್ಯಾಕ್ಟರ್ ಟ್ರಾಲಿ (ಬಲ್ಕ್ ಮಂಡಿ)',
      pa: 'ਖੇਤੀਬਾੜੀ ਟਰੈਕਟਰ ਟਰਾਲੀ (ਬਲਕ ਮੰਡੀ)',
      ur: 'زرعی ٹریکٹر ٹرالی (تھوک منڈی)',
      es: 'Tractor Agrícola con Remolque (Granel Mandi)',
      fr: 'Tracteur Agricole avec Remorque (Vrac Mandi)'
    },
    capacity: '4,500 kg (4.5 T)',
    capacityKg: 4500,
    dimensions: '12 ft x 6 ft Heavy Duty Open Trolley',
    minPrice: '₹750',
    multiplier: 1.4,
    isRefrigerated: false,
    ratePerKm: 22,
    icon: 'Tractor'
  },
  {
    id: 'HEAVY_TRUCK',
    label: '6/10 Wheeler Large Freight Truck',
    names: {
      en: '6/10 Wheeler Large Freight Truck',
      hi: '6/10 पहिया बड़ा मालवाहक ट्रक',
      mr: '६/१० चाकी मोठा मालवाहू ट्रक',
      ta: '6/10 சக்கர பெரிய சரக்கு டிரக்',
      te: '6/10 చక్రాల పెద్ద సరుకు రవాణా ట్రక్',
      bn: '৬/১০ চাকার বড় মালবাহী ট্রাক',
      gu: '૬/૧૦ વ્હીલર મોટો માલવાહક ટ્રક',
      kn: '6/10 ಚಕ್ರದ ದೊಡ್ಡ ಸರಕು ಟ್ರಕ್',
      pa: '6/10 ਪਹੀਆ ਵੱਡਾ ਮਾਲ ਟਰੱਕ',
      ur: '6/10 پہیوں والا بڑا مال بردار ٹرک',
      es: 'Camión Grande de Carga 6/10 Ruedas',
      fr: 'Poids Lourd de Fret 6/10 Roues'
    },
    capacity: '10,000 kg (10.0 T)',
    capacityKg: 10000,
    dimensions: '22 ft x 7.8 ft Full Commercial Bed',
    minPrice: '₹1,800',
    multiplier: 2.35,
    isRefrigerated: false,
    ratePerKm: 34,
    icon: 'Truck'
  }
];

export interface ProduceCropItem {
  id: CropType;
  emoji: string;
  isPerishable: boolean;
  shelfLifeDays: number;
  typicalQuintalPriceInr: number;
  names: LocalizedString;
  recommendedPackaging: PackagingType;
}

export const PRODUCE_CROPS: ProduceCropItem[] = [
  {
    id: 'onion',
    emoji: '🧅',
    isPerishable: false,
    shelfLifeDays: 45,
    typicalQuintalPriceInr: 2150,
    recommendedPackaging: 'gunny_bags',
    names: {
      en: 'Onion (Kanda)',
      hi: 'प्याज (कांदा)',
      mr: 'कांदा (लाल/रांगडा)',
      ta: 'வெங்காயம்',
      te: 'ఉల్లిపాయ',
      bn: 'পেঁয়াজ',
      gu: 'ડુંગળી',
      kn: 'ಈರುಳ್ಳಿ',
      pa: 'ਪਿਆਜ਼',
      ur: 'پیاز',
      es: 'Cebolla',
      fr: 'Oignon'
    }
  },
  {
    id: 'tomato',
    emoji: '🍅',
    isPerishable: true,
    shelfLifeDays: 5,
    typicalQuintalPriceInr: 1650,
    recommendedPackaging: 'plastic_crates',
    names: {
      en: 'Tomato (Hybrid / Local)',
      hi: 'टमाटर (हाइब्रिड/देशी)',
      mr: 'टोमॅटो (हायब्रिड/देशी)',
      ta: 'தக்காளி',
      te: 'టమోటా',
      bn: 'টমেটো',
      gu: 'ટામેટા',
      kn: 'ಟೊಮೆಟೊ',
      pa: 'ਟਮਾਟਰ',
      ur: 'ٹماٹر',
      es: 'Tomate',
      fr: 'Tomate'
    }
  },
  {
    id: 'grapes',
    emoji: '🍇',
    isPerishable: true,
    shelfLifeDays: 8,
    typicalQuintalPriceInr: 5800,
    recommendedPackaging: 'wooden_boxes',
    names: {
      en: 'Grapes (Sharad / Thompson)',
      hi: 'अंगूर (शरद/थॉम्पसन)',
      mr: 'द्राक्षे (शरद सीडलेस / थॉम्सन)',
      ta: 'திராட்சை',
      te: 'ద్రాక్ష',
      bn: 'আঙুর',
      gu: 'દ્રાક્ષ',
      kn: 'ದ್ರಾಕ್ಷಿ',
      pa: 'ਅੰਗੂਰ',
      ur: 'انگور',
      es: 'Uvas',
      fr: 'Raisins'
    }
  },
  {
    id: 'pomegranate',
    emoji: '🍷',
    isPerishable: true,
    shelfLifeDays: 15,
    typicalQuintalPriceInr: 8200,
    recommendedPackaging: 'corrugated_cartons',
    names: {
      en: 'Pomegranate (Bhagwa Dalimb)',
      hi: 'अनार (भगवा दाडिंब)',
      mr: 'डाळिंब (भगवा / अरक्ता)',
      ta: 'மாதுளை',
      te: 'దానిమ్మ',
      bn: 'বেদানা / ডালিম',
      gu: 'દાડમ',
      kn: 'ದಾಳಿಂಬೆ',
      pa: 'ਅਨਾਰ',
      ur: 'انار',
      es: 'Granada',
      fr: 'Grenade'
    }
  },
  {
    id: 'sugarcane',
    emoji: '🎋',
    isPerishable: false,
    shelfLifeDays: 14,
    typicalQuintalPriceInr: 320,
    recommendedPackaging: 'loose_bulk',
    names: {
      en: 'Sugarcane (Us)',
      hi: 'गन्ना (ऊस)',
      mr: 'ऊस (साखर कारखाना लोड)',
      ta: 'கரும்பு',
      te: 'చెరకు',
      bn: 'আখ',
      gu: 'શેરડી',
      kn: 'ಕಬ್ಬು',
      pa: 'ਗੰਨਾ',
      ur: 'گنا',
      es: 'Caña de Azúcar',
      fr: 'Canne à Sucre'
    }
  },
  {
    id: 'soybean',
    emoji: '🫘',
    isPerishable: false,
    shelfLifeDays: 180,
    typicalQuintalPriceInr: 4450,
    recommendedPackaging: 'gunny_bags',
    names: {
      en: 'Soybean (Dry Grain)',
      hi: 'सोयाबीन (सूखा दाना)',
      mr: 'सोयाबीन (पिवळा दाणा)',
      ta: 'சோயாபீன்',
      te: 'సోయాబీన్',
      bn: 'সয়াবিন',
      gu: 'સોયાબીન',
      kn: 'ಸೋಯಾಬೀನ್',
      pa: 'ਸੋਇਆਬੀਨ',
      ur: 'سویا بین',
      es: 'Soja',
      fr: 'Soja'
    }
  },
  {
    id: 'cotton',
    emoji: '☁️',
    isPerishable: false,
    shelfLifeDays: 200,
    typicalQuintalPriceInr: 7100,
    recommendedPackaging: 'gunny_bags',
    names: {
      en: 'Cotton (Kapas Bales)',
      hi: 'कपास (रुई गांठ)',
      mr: 'कापूस (गाठी / सुटा कापूस)',
      ta: 'பருத்தி',
      te: 'పత్తి',
      bn: 'তুলা',
      gu: 'કપાસ',
      kn: 'ಹತ್ತಿ',
      pa: 'ਕਪਾਹ',
      ur: 'کپاس',
      es: 'Algodón',
      fr: 'Coton'
    }
  },
  {
    id: 'mango',
    emoji: '🥭',
    isPerishable: true,
    shelfLifeDays: 6,
    typicalQuintalPriceInr: 9500,
    recommendedPackaging: 'wooden_boxes',
    names: {
      en: 'Mango (Alphonso / Hapus)',
      hi: 'आम (हापुस/अल्फांसो)',
      mr: 'हापूस आंबा (रत्नागिरी/देवगड)',
      ta: 'மாம்பழம் (அல்போன்சா)',
      te: 'మామిడి (ఆల్ఫోన్సో)',
      bn: 'আম (আলফানসো)',
      gu: 'કેરી (હાફૂસ)',
      kn: 'ಮಾವಿನ ಹಣ್ಣು (ಆಲ್ಫೋನ್ಸೋ)',
      pa: 'ਅੰਬ (ਅਲਫੋਂਸੋ)',
      ur: 'آم (الفانسو)',
      es: 'Mango (Alfonso)',
      fr: 'Mangue (Alphonso)'
    }
  },
  {
    id: 'banana',
    emoji: '🍌',
    isPerishable: true,
    shelfLifeDays: 7,
    typicalQuintalPriceInr: 1850,
    recommendedPackaging: 'plastic_crates',
    names: {
      en: 'Banana (Jalgaon G9)',
      hi: 'केला (जलगांव जी-9)',
      mr: 'केळी (जळगाव जी-९ घड)',
      ta: 'வாழைப்பழம்',
      te: 'అరటిపండు',
      bn: 'কলা',
      gu: 'કેળા',
      kn: 'ಬಾಳೆಹಣ್ಣು',
      pa: 'ਕੇਲਾ',
      ur: 'کیلا',
      es: 'Plátano',
      fr: 'Banane'
    }
  },
  {
    id: 'turmeric',
    emoji: '🫚',
    isPerishable: false,
    shelfLifeDays: 360,
    typicalQuintalPriceInr: 12400,
    recommendedPackaging: 'gunny_bags',
    names: {
      en: 'Turmeric (Sangli Halad)',
      hi: 'हल्दी (सांगली राजापुरी)',
      mr: 'हळद (सांगली राजापुरी हळकुंड)',
      ta: 'மஞ்சள்',
      te: 'పసుపు',
      bn: 'হলুদ',
      gu: 'હળદર',
      kn: 'ಅರಿಶಿನ',
      pa: 'ਹਲਦੀ',
      ur: 'ہلدی',
      es: 'Cúrcuma',
      fr: 'Curcuma'
    }
  },
  {
    id: 'vegetables_mixed',
    emoji: '🥬',
    isPerishable: true,
    shelfLifeDays: 3,
    typicalQuintalPriceInr: 2200,
    recommendedPackaging: 'plastic_crates',
    names: {
      en: 'Mixed Leafy Vegetables',
      hi: 'हरी पत्तेदार सब्जियां',
      mr: 'हिरवा भाजीपाला (मेथी, कोथिंबीर, पालक)',
      ta: 'கலப்பு காய்கறிகள்',
      te: 'మిశ్రమ కూరగాయలు',
      bn: 'মিশ্র শাকসবজি',
      gu: 'લીલા શાકભાજી',
      kn: 'ಮಿಶ್ರ ತರಕಾರಿಗಳು',
      pa: 'ਹਰੀਆਂ ਸਬਜ਼ੀਆਂ',
      ur: 'مخلوط سبزیاں',
      es: 'Verduras Mixtas',
      fr: 'Légumes Mixtes'
    }
  },
  {
    id: 'wheat_grain',
    emoji: '🌾',
    isPerishable: false,
    shelfLifeDays: 365,
    typicalQuintalPriceInr: 2750,
    recommendedPackaging: 'gunny_bags',
    names: {
      en: 'Wheat & Jowar (Grain)',
      hi: 'गेहूं एवं ज्वार (अनाज)',
      mr: 'गहू व ज्वारी (धान्य पोती)',
      ta: 'கோதுமை மற்றும் சோளம்',
      te: 'గోధుమ & జొన్నలు',
      bn: 'গম ও জোয়ার',
      gu: 'ઘઉં અને જુવાર',
      kn: 'ಗೋಧಿ ಮತ್ತು ಜೋಳ',
      pa: 'ਕਣਕ ਅਤੇ ਜਵਾਰ',
      ur: 'گندم اور جوار',
      es: 'Trigo y Sorgo',
      fr: 'Blé et Sorgho'
    }
  },
  {
    id: 'other_crop',
    emoji: '📦',
    isPerishable: false,
    shelfLifeDays: 30,
    typicalQuintalPriceInr: 3000,
    recommendedPackaging: 'gunny_bags',
    names: {
      en: 'Other Farm Produce',
      hi: 'अन्य कृषि उपज',
      mr: 'इतर शेतीमाल / फळे',
      ta: 'பிற பண்ணை விளைபொருட்கள்',
      te: 'ఇతర వ్యవసాయ ఉత్పత్తులు',
      bn: 'অন্যান্য খামারের পণ্য',
      gu: 'અન્ય કૃષિ પેદાશ',
      kn: 'ಇತರ ಕೃಷಿ ಉತ್ಪನ್ನಗಳು',
      pa: 'ਹੋਰ ਖੇਤੀ ਉਪਜ',
      ur: 'دیگر زرعی پیداوار',
      es: 'Otros Productos Agrícolas',
      fr: 'Autres Produits Agricoles'
    }
  }
];

export interface PackagingOptionItem {
  id: PackagingType;
  emoji: string;
  names: LocalizedString;
  capacityWeight: string;
}

export const PACKAGING_OPTIONS: PackagingOptionItem[] = [
  {
    id: 'gunny_bags',
    emoji: '🥔',
    capacityWeight: '40-60 kg per bag',
    names: {
      en: 'Jute / Gunny Bags (Bardan)',
      hi: 'जूट / बारदाना बोरी',
      mr: 'बारदान पोती (५० किलो)',
      ta: 'சாக்கு பைகள்',
      te: 'గోనె సంచులు',
      bn: 'পাটের বস্তা',
      gu: 'ગુણ / કંતાનની થેલીઓ',
      kn: 'ಗೋಣಿ ಚೀಲಗಳು',
      pa: 'ਬੋਰੀਆਂ',
      ur: 'بوریاں',
      es: 'Sacos de Yute',
      fr: 'Sacs de Jute'
    }
  },
  {
    id: 'plastic_crates',
    emoji: '🧺',
    capacityWeight: '20-25 kg per crate',
    names: {
      en: 'Ventilated Plastic Crates',
      hi: 'प्लास्टिक क्रेट्स',
      mr: 'प्लास्टिक क्रेट्स (हवेशीर)',
      ta: 'பிளாஸ்டிக் கிரேட்ஸ்',
      te: 'ప్లాస్టిక్ క్రేట్లు',
      bn: 'প্লাস্টিক ক্রেট',
      gu: 'પ્લાસ્ટિક ક્રેટ્સ',
      kn: 'ಪ್ಲಾಸ್ಟಿಕ್ ಕ್ರೇಟ್‌ಗಳು',
      pa: 'ਪਲਾਸਟਿਕ ਦੇ ਕਰੇਟ',
      ur: 'پلاسٹک کے کریٹس',
      es: 'Cajas de Plástico Ventiladas',
      fr: 'Caisses Plastique Aérées'
    }
  },
  {
    id: 'wooden_boxes',
    emoji: '🪵',
    capacityWeight: '10-15 kg per box',
    names: {
      en: 'Wooden Fruit Boxes (Peti)',
      hi: 'लकड़ी की पेटी',
      mr: 'लाकडी पेट्या (फळांसाठी सुरक्षित)',
      ta: 'மரப் பெட்டிகள்',
      te: 'చెక్క పెట్టెలు',
      bn: 'কাঠের বাক্স',
      gu: 'લાકડાની પેટી',
      kn: 'ಮರದ ಪೆಟ್ಟಿಗೆಗಳು',
      pa: 'ਲੱਕੜ ਦੇ ਬਕਸੇ',
      ur: 'لکڑی کی پیٹیاں',
      es: 'Cajas de Madera',
      fr: 'Caisses en Bois'
    }
  },
  {
    id: 'corrugated_cartons',
    emoji: '📦',
    capacityWeight: '5-12 kg per carton',
    names: {
      en: 'Corrugated Export Cartons',
      hi: 'गत्ते के निर्यात डिब्बे',
      mr: 'पुठ्ठा खोके (निर्यात दर्जा)',
      ta: 'அட்டை பெட்டிகள்',
      te: 'కార్డ్‌బోర్డ్ బాక్స్‌లు',
      bn: 'পিচবোর্ডের কার্টন',
      gu: 'કાર્ડબોર્ડ કાર્ટન',
      kn: 'ರಟ್ಟಿನ ಪೆಟ್ಟಿಗೆಗಳು',
      pa: 'ਗੱਤੇ ਦੇ ਡੱਬੇ',
      ur: 'گتے کے ڈبے',
      es: 'Cajas de Cartón Ondulado',
      fr: 'Cartons Ondulés Export'
    }
  },
  {
    id: 'loose_bulk',
    emoji: '🚜',
    capacityWeight: 'Direct open bed loading',
    names: {
      en: 'Loose / Open Bulk Load',
      hi: 'खुला / ढीला माल',
      mr: 'मोकळा माल (थेट ट्रॉलीत)',
      ta: 'மொத்த சுமை',
      te: 'ఓపెన్ బల్క్ లోడ్',
      bn: 'উন্মুক্ত বাল্ক লোড',
      gu: 'છૂટો માલ',
      kn: 'ತೆರೆದ ಬೃಹತ್ ಲೋಡ್',
      pa: 'ਖੁੱਲ੍ਹਾ ਮਾਲ',
      ur: 'کھلا مال',
      es: 'Carga Abierta a Granel',
      fr: 'Chargement en Vrac Ouvert'
    }
  }
];

export interface TimeSlotOption {
  id: TimeSlot;
  timeRange: string;
  names: LocalizedString;
}

export const TIME_SLOT_OPTIONS: TimeSlotOption[] = [
  {
    id: 'EARLY_MORNING',
    timeRange: '05:00 AM - 08:00 AM',
    names: {
      en: 'Early Morning (Mandi Auction Slot)',
      hi: 'तड़के सुबह (मंडी नीलामी समय)',
      mr: 'पहाटे (बाजार लिलाव वेळ ०५:०० - ०८:००)',
      ta: 'அதிகாலை (மண்டி ஏல நேரம்)',
      te: 'తెల్లవారుజామున (మండి వేలం స్లాట్)',
      bn: 'খুব ভোরে (মান্ডি নিলামের সময়)',
      gu: 'વહેલી સવારે (મંડી હરાજી સમય)',
      kn: 'ಮುಂಜಾನೆ (ಮಂಡಿ ಹರಾಜು ಸ್ಲಾಟ್)',
      pa: 'ਅੰਮ੍ਰਿਤ ਵੇਲੇ (ਮੰਡੀ ਨਿਲਾਮੀ ਸਲਾਟ)',
      ur: 'صبح سویرے (منڈی نیلامی کا وقت)',
      es: 'Madrugada (Subasta Mandi)',
      fr: 'Tôt le Matin (Vente Mandi)'
    }
  },
  {
    id: 'MORNING',
    timeRange: '08:00 AM - 12:00 PM',
    names: {
      en: 'Morning (Standard Harvest Pickup)',
      hi: 'सुबह (सामान्य तुड़ाई पिकअप)',
      mr: 'सकाळ (काढणीनंतर पिकअप ०८:०० - १२:००)',
      ta: 'காலை (வழக்கமான பிக்கப்)',
      te: 'ఉదయం (స్టాండర్డ్ పికప్)',
      bn: 'সকাল (নিয়মিত পিকআপ)',
      gu: 'સવાર (સામાન્ય ઉપાડ)',
      kn: 'ಬೆಳಿಗ್ಗೆ (ಸಾಮಾನ್ಯ ಪಿಕಪ್)',
      pa: 'ਸਵੇਰ (ਸਟੈਂਡਰਡ ਪਿਕਅੱਪ)',
      ur: 'صبح (معمول کی پک اپ)',
      es: 'Mañana (Recogida Cosecha)',
      fr: 'Matin (Collecte Récolte)'
    }
  },
  {
    id: 'AFTERNOON',
    timeRange: '12:00 PM - 04:00 PM',
    names: {
      en: 'Afternoon (Cold Hub Dispatch)',
      hi: 'दोपहर (कोल्ड स्टोरेज रवानगी)',
      mr: 'दुपार (कोल्ड स्टोरेज रवानगी १२:०० - १६:००)',
      ta: 'மதியம் (கோல்ட் ஹப் டிஸ்பாட்ச்)',
      te: 'మధ్యాహ్నం (కోల్డ్ హబ్ డిస్పాచ్)',
      bn: 'দুপুর (কোল্ড হাব প্রেরণ)',
      gu: 'બપોર (કોલ્ડ હબ રવાનગી)',
      kn: 'ಮಧ್ಯಾಹ್ನ (ಕೋಲ್ಡ್ ಹಬ್ ರವಾನೆ)',
      pa: 'ਦੁਪਹਿਰ (ਕੋਲਡ ਹੱਬ ਡਿਸਪੈਚ)',
      ur: 'دوپہر (کولڈ ہب روانگی)',
      es: 'Tarde (Despacho Frigorífico)',
      fr: 'Après-midi (Départ Entrepôt)'
    }
  },
  {
    id: 'EVENING',
    timeRange: '04:00 PM - 08:00 PM',
    names: {
      en: 'Evening (Inter-City Overnight Route)',
      hi: 'शाम (अंतर-शहर रात की गाड़ी)',
      mr: 'संध्याकाळ (रात्र प्रवास लोड १६:०० - २०:००)',
      ta: 'மாலை (இரவு வழித்தடம்)',
      te: 'సాయంత్రం (రాత్రి రవాణా రూట్)',
      bn: 'সন্ধ্যা (আন্তঃনগর নৈশ রুট)',
      gu: 'સાંજ (રાત્રિ માર્ગ)',
      kn: 'ಸಂಜೆ (ರಾತ್ರಿ ಸಾರಿಗೆ ಮಾರ್ಗ)',
      pa: 'ਸ਼ਾਮ (ਰਾਤ ਦਾ ਰੂਟ)',
      ur: 'شام (بین الشہری رات کا راستہ)',
      es: 'Atardecer (Ruta Nocturna)',
      fr: 'Soir (Trajet de Nuit)'
    }
  },
  {
    id: 'NIGHT',
    timeRange: '08:00 PM - 11:30 PM',
    names: {
      en: 'Night (Cool Transit for Perishables)',
      hi: 'रात (शीतल रात्रि परिवहन)',
      mr: 'रात्र (नाशवंत मालासाठी थंड प्रवास २०:०० - २३:३०)',
      ta: 'இரவு (குளிர்ந்த போக்குவரத்து)',
      te: 'రాత్రి (కూల్ ట్రాన్సిట్)',
      bn: 'রাত (শীতল নৈশ পরিবহন)',
      gu: 'રાત્રિ (શીતળ પરિવહન)',
      kn: 'ರಾತ್ರಿ (ತಂಪಾದ ರಾತ್ರಿ ಸಾರಿಗೆ)',
      pa: 'ਰਾਤ (ਠੰਡਾ ਆਵਾਜਾਈ ਰੂਟ)',
      ur: 'رات (ٹھنڈا سفر برائے جلد خراب اشیاء)',
      es: 'Noche (Transporte Fresco Nocturno)',
      fr: 'Nuit (Transport Frais Nocturne)'
    }
  }
];

export function getCropName(cropId: CropType | string, lang: AppLanguage = 'en'): string {
  const crop = PRODUCE_CROPS.find(c => c.id === cropId);
  if (!crop) return cropId;
  return crop.names[lang] || crop.names.en;
}

export function getPackagingName(packId: PackagingType | string, lang: AppLanguage = 'en'): string {
  const pack = PACKAGING_OPTIONS.find(p => p.id === packId);
  if (!pack) return packId;
  return pack.names[lang] || pack.names.en;
}

export function getVehicleName(vehicleId: VehicleType | string, lang: AppLanguage = 'en'): string {
  const veh = VEHICLE_TYPES.find(v => v.id === vehicleId);
  if (!veh) return vehicleId;
  return veh.names[lang] || veh.names.en || veh.label;
}

export function getTimeSlotName(slotId: TimeSlot | string, lang: AppLanguage = 'en'): string {
  const slot = TIME_SLOT_OPTIONS.find(s => s.id === slotId);
  if (!slot) return slotId;
  return slot.names[lang] || slot.names.en;
}


// Helper Functions
export function findDistrict(idOrName: string): DistrictData {
  if (!idOrName) return MAHARASHTRA_DISTRICTS[0];
  const lower = idOrName.toLowerCase().trim();
  const found = MAHARASHTRA_DISTRICTS.find(d => 
    d.id.toLowerCase() === lower || 
    d.name.toLowerCase() === lower ||
    d.names.mr.toLowerCase() === lower ||
    d.names.hi.toLowerCase() === lower
  );
  return found || MAHARASHTRA_DISTRICTS[0];
}

export function getDistrictName(idOrName: string, lang: AppLanguage = 'en'): string {
  const dist = findDistrict(idOrName);
  return dist.names[lang] || dist.names.en || dist.name;
}

export function findTaluka(districtIdOrName: string, talukaIdOrName: string): TalukaItem | undefined {
  const dist = findDistrict(districtIdOrName);
  if (!talukaIdOrName) return dist.talukaItems[0];
  const lower = talukaIdOrName.toLowerCase().trim();
  return dist.talukaItems.find(t => 
    t.id.toLowerCase() === lower || 
    t.name.toLowerCase() === lower ||
    t.names.mr.toLowerCase() === lower ||
    t.names.hi.toLowerCase() === lower
  ) || dist.talukaItems[0];
}

export function getTalukaName(districtIdOrName: string, talukaIdOrName: string, lang: AppLanguage = 'en'): string {
  const taluka = findTaluka(districtIdOrName, talukaIdOrName);
  if (!taluka) return talukaIdOrName;
  return taluka.names[lang] || taluka.names.en || taluka.name;
}

export function getHubName(hubOrId: PickupDropPoint | string, lang: AppLanguage = 'en'): string {
  if (!hubOrId) return '';
  const hubId = typeof hubOrId === 'string' ? hubOrId : hubOrId.id;
  const hubObj = MAHARASHTRA_HUBS.find(h => h.id === hubId);
  if (hubObj && hubObj.names) {
    return hubObj.names[lang] || hubObj.names.en || hubObj.name;
  }
  return typeof hubOrId === 'string' ? hubOrId : hubOrId.name;
}
