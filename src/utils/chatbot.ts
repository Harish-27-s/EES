import { DivisionId } from '../data/services';
import { PLACEHOLDER_CONTACT } from '../data/navigation';

export type ChatbotAction =
  | {
      type: 'quote';
      label: string;
      divisionId?: DivisionId;
      serviceName?: string;
    }
  | {
      type: 'navigate';
      label: string;
      route: 'amc' | 'calculators' | 'projects' | 'services' | 'contact';
      divisionId?: DivisionId;
    };

export interface ChatbotReply {
  text: string;
  suggestions: string[];
  action?: ChatbotAction;
}

export const WHATSAPP_DEMO_URL =
  'https://wa.me/97140000000?text=Hello%20Emirates%20Engineering%20Services%2C%20I%20would%20like%20to%20enquire%20about%20your%20engineering%20services.';

export const CHATBOT_STARTER_SUGGESTIONS = [
  'Pool construction & MEP',
  'AMC maintenance packages',
  'Civil & waterproofing',
  'Pavement & kerbstones',
  'Request a formal quote',
];

export function getChatbotGreeting(): ChatbotReply {
  return {
    text: 'Welcome to Emirates Engineering Services (EES). Ask me about Swimming Pool Engineering, Civil & Subcontracting Works, Pavement & External Works, illustrative AMC plans, or project estimates across the UAE.',
    suggestions: CHATBOT_STARTER_SUGGESTIONS,
  };
}

export function generateChatbotReply(rawInput: string): ChatbotReply {
  const query = rawInput.trim().toLowerCase();

  if (!query) {
    return {
      text: 'Please type a short question or pick one of the engineering topics below so I can guide you.',
      suggestions: CHATBOT_STARTER_SUGGESTIONS,
    };
  }

  if (/\b(thank|thanks|shukran|appreciate)\b/.test(query)) {
    return {
      text: 'You are welcome. Feel free to open our Quotation Form for a formal site coordination request, or message us anytime via the WhatsApp link.',
      suggestions: ['Request a formal quote', 'Pool cost calculator', 'AMC maintenance packages'],
      action: {
        type: 'quote',
        label: 'Open Quotation Form',
      },
    };
  }

  if (
    /\b(amc|maintenance|clean|cleaning|chemical|monthly|annual|package|packages|tier|contract)\b/.test(
      query
    )
  ) {
    return {
      text: 'Our Swimming Pool Annual Maintenance Contracts (AMC) cover scheduled cleaning, water-chemistry balancing, and plant-room checks. Illustrative demo tiers start from AED 499/mo (Basic), AED 799/mo (Standard), and AED 1,299/mo (Premium VIP), plus Commercial plans and a 10% illustrative annual discount (subject to site inspection).',
      suggestions: ['Request AMC quote', 'Pool construction & MEP', 'UAE coverage & hours'],
      action: {
        type: 'navigate',
        label: 'View AMC Packages',
        route: 'amc',
      },
    };
  }

  if (
    /\b(cost|price|pricing|budget|estimate|calculator|calculate|how much|aed|rate)\b/.test(query)
  ) {
    return {
      text: 'You can generate a rough illustrative estimate right away using our Engineering Calculators (supporting pool dimensions, finish tier, overflow vs. skimmer systems, heating/chilling, and UAE Emirate location factors).',
      suggestions: ['AMC maintenance packages', 'Request a formal quote', 'Pool construction & MEP'],
      action: {
        type: 'navigate',
        label: 'Open Pool Calculator',
        route: 'calculators',
      },
    };
  }

  if (
    /\b(quote|quotation|enquir|inquiry|survey|site visit|proposal|book|appointment|callback)\b/.test(
      query
    )
  ) {
    return {
      text: 'We can prepare a tailored engineering proposal after reviewing your Emirate, site type, and scope. Click below to submit your enquiry details through our Quotation Form.',
      suggestions: ['Pool construction & MEP', 'Civil & waterproofing', 'Pavement & kerbstones'],
      action: {
        type: 'quote',
        label: 'Open Quotation Form',
      },
    };
  }

  if (
    /\b(civil|waterproof|waterproofing|basement|roof|masonry|blockwork|plaster|paint|mep|structural|subcontract|renovation|tiling)\b/.test(
      query
    )
  ) {
    return {
      text: 'Division 02 — Civil & Subcontracting Works handles substructure & roof waterproofing systems, masonry & blockwork, plastering & specialist coatings, and coordinated MEP rough-in/installation packages for residential and commercial sites.',
      suggestions: ['Pavement & kerbstones', 'Pool construction & MEP', 'UAE coverage & hours'],
      action: {
        type: 'quote',
        label: 'Request Civil Quote',
        divisionId: 'civil',
        serviceName: 'Civil & Subcontracting Works Enquiry',
      },
    };
  }

  if (
    /\b(pave|pavement|interlock|interlocking|kerb|kerbstone|curb|driveway|walkway|pathway|external|hardscape|grading|compaction)\b/.test(
      query
    )
  ) {
    return {
      text: 'Division 03 — Pavement & External Works delivers sub-base grading & compaction, precast concrete kerbstones, heavy-duty & villa interlocking paving blocks, and storm-drainage slope finishing.',
      suggestions: ['Civil & waterproofing', 'Pool construction & MEP', 'UAE coverage & hours'],
      action: {
        type: 'quote',
        label: 'Request Pavement Quote',
        divisionId: 'pavement',
        serviceName: 'Pavement & External Works Enquiry',
      },
    };
  }

  if (
    /\b(pool|swimming|infinity|skimmer|overflow|heater|chiller|leak|filtration|pump|automation|lighting|mosaic|commissioning)\b/.test(
      query
    )
  ) {
    return {
      text: 'Division 01 — Swimming Pool Engineering covers end-to-end structural pool construction, hydraulic & MEP plant-room design, underwater LED lighting, digital chemical automation, acoustic leak detection, commissioning, and pool renovations.',
      suggestions: ['AMC maintenance packages', 'Pool cost calculator', 'UAE coverage & hours'],
      action: {
        type: 'quote',
        label: 'Request Pool Quote',
        divisionId: 'pool',
        serviceName: 'Swimming Pool Engineering Enquiry',
      },
    };
  }

  if (
    /\b(dubai|abu dhabi|sharjah|ajman|rak|ras al khaimah|fujairah|uaq|umm al quwain|uae|location|emirate|hours|open|contact|phone|whatsapp|email)\b/.test(
      query
    )
  ) {
    return {
      text: `EES serves residential, commercial, and hospitality projects across all seven Emirates of the UAE. Demo office hours: ${PLACEHOLDER_CONTACT.hours}. Demo phone/WhatsApp: ${PLACEHOLDER_CONTACT.phone}.`,
      suggestions: ['Request a formal quote', 'Pool construction & MEP', 'AMC maintenance packages'],
      action: {
        type: 'navigate',
        label: 'Go to Contact Page',
        route: 'contact',
      },
    };
  }

  if (/^(hi|hello|hey|good morning|good afternoon|good evening|salam|marhaba)\b/.test(query)) {
    return {
      text: 'Hello! How can Emirates Engineering Services assist you today? Select a division below or type your requirement.',
      suggestions: CHATBOT_STARTER_SUGGESTIONS,
    };
  }

  return {
    text: 'I can help you explore our 3 divisions (Swimming Pool Engineering, Civil & Subcontracting, Pavement & External Works), illustrative AMC packages, and rough cost calculators — or take you straight to our Quotation Form.',
    suggestions: CHATBOT_STARTER_SUGGESTIONS,
    action: {
      type: 'quote',
      label: 'Open Quotation Form',
    },
  };
}
