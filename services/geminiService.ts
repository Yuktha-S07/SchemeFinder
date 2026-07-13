
import { GoogleGenAI, Type } from "@google/genai";
import { UserProfile, Scheme, Language } from "../types";

function getDemoSchemes(profile: UserProfile, language: Language): Scheme[] {
  const hasDisability = profile.disability && profile.disability.toLowerCase() !== 'none' && profile.disability !== '';
  const isLowIncome = profile.income < 500000;
  const isStudent = profile.occupation.toLowerCase().includes('student');
  const isSenior = profile.age >= 60;
  const isFemale = profile.gender === 'Female';

  const schemes: Scheme[] = [];

  if (isLowIncome) {
    schemes.push({
      name: "Pradhan Mantri Garib Kalyan Yojana (PMGKY)",
      description: "Comprehensive welfare program providing food security, health insurance, and financial assistance to low-income families.",
      whyEligible: `Your annual income of ${profile.currency} ${profile.income} falls within the eligible bracket for this scheme.`,
      benefits: ["₹500 monthly financial assistance", "Free ration (5kg wheat/rice per person)", "Health insurance coverage up to ₹5 lakhs", "Free LPG cylinder connections"],
      applicationSteps: ["Visit the nearest Common Service Centre (CSC)", "Provide Aadhaar card and income certificate", "Fill the application form and submit", "Receive enrollment confirmation via SMS"],
      department: "Ministry of Finance, Government of India",
      likelihood: 92,
      url: "https://www.india.gov.in/"
    });
  }

  if (isSenior) {
    schemes.push({
      name: "Indira Gandhi National Old Age Pension Scheme (IGNOAPS)",
      description: "Monthly pension for senior citizens aged 60 and above belonging to below-poverty-line families.",
      whyEligible: `You are ${profile.age} years old, which qualifies you for senior citizen benefits under this scheme.`,
      benefits: ["Monthly pension of ₹200 for ages 60-79", "Monthly pension of ₹500 for ages 80+", "Direct bank transfer (DBT)", "Lifetime benefit"],
      applicationSteps: ["Visit your local Gram Panchayat or Municipality office", "Submit age proof (Aadhaar/Birth Certificate)", "Provide BPL certificate if applicable", "Bank account details for DBT"],
      department: "Ministry of Rural Development",
      likelihood: 88,
      url: "https://nsap.nic.in/"
    });
  }

  if (isFemale) {
    schemes.push({
      name: "Pradhan Mantri Matru Vandana Yojana (PMMVY)",
      description: "Maternity benefit program providing cash incentives to pregnant women and lactating mothers for their first living child.",
      whyEligible: `As a female applicant, you are eligible for maternal welfare benefits under this scheme.`,
      benefits: ["₹5,000 cash benefit in three installments", "Cash incentive for pregnancy registration", "Incentive for breastfeeding promotion", "Nutritional support"],
      applicationSteps: ["Register at the nearest Anganwadi center", "Provide pregnancy confirmation certificate", "Receive installments upon fulfilling health milestones", "Track application on PMMVY portal"],
      department: "Ministry of Women and Child Development",
      likelihood: 85,
      url: "https://wcd.nic.in/"
    });
  }

  if (hasDisability) {
    schemes.push({
      name: "Deendayal Disabled Rehabilitation Scheme (DDRS)",
      description: "Comprehensive rehabilitation scheme for persons with disabilities including education, vocational training, and assistive devices.",
      whyEligible: `You have a disability (${profile.disability}), making you a direct beneficiary of this scheme.`,
      benefits: ["Free assistive devices (wheelchair, hearing aid, etc.)", "Vocational training and job placement support", "Monthly disability pension of ₹300-₹500", "Educational scholarships for disabled students"],
      applicationSteps: ["Obtain disability certificate from government hospital", "Visit the District Social Welfare Office", "Submit application with medical documents", "Undergo assessment for assistive devices"],
      department: "Ministry of Social Justice and Empowerment",
      likelihood: 95,
      url: "https://disabilityaffairs.gov.in/"
    });
  }

  if (isStudent) {
    schemes.push({
      name: "National Scholarship Portal (NSP) - Central Sector Scheme",
      description: "Merit-cum-means scholarship for students from economically weaker sections to pursue higher education.",
      whyEligible: `Your occupation (${profile.occupation}) indicates student status, making you eligible for educational scholarships.`,
      benefits: ["Tuition fee coverage up to ₹20,000 per year", "Monthly maintenance allowance of ₹1,000", "Renewable for subsequent years of study", "Coverage for professional and technical courses"],
      applicationSteps: ["Register on the National Scholarship Portal (scholarships.gov.in)", "Fill in academic and personal details", "Upload required documents (income certificate, mark sheets)", "Apply before the deadline (usually October)"],
      department: "Ministry of Education",
      likelihood: 82,
      url: "https://scholarships.gov.in/"
    });
  }

  schemes.push({
    name: "Ayushman Bharat Pradhan Mantri Jan Arogya Yojana (AB-PMJAY)",
    description: "World's largest health insurance scheme providing cashless hospitalization coverage for secondary and tertiary care.",
    whyEligible: `Based on your profile, you may qualify for health coverage under this universal health scheme.`,
    benefits: ["Health insurance cover of ₹5 lakhs per family per year", "Cashless hospitalization at empaneled hospitals", "Coverage for pre-existing diseases from day one", "Over 1,500 medical procedures covered"],
    applicationSteps: ["Check eligibility on the PMJAY website", "Visit nearest empaneled hospital with Aadhaar card", "Verify your family through the MA (Mission Antyodaya) portal", "Receive e-card for cashless treatment"],
    department: "Ministry of Health and Family Welfare",
    likelihood: 75,
    url: "https://pmjay.gov.in/"
  });

  schemes.push({
    name: "Pradhan Mantri Kisan Samman Nidhi (PM-KISAN)",
    description: "Income support scheme providing direct cash transfers to farmers for purchasing agricultural inputs.",
    whyEligible: `If you are engaged in agriculture, this scheme provides direct income support regardless of land holding size.`,
    benefits: ["₹6,000 per year in three equal installments of ₹2,000", "Direct transfer to bank account (DBT)", "No middlemen involved", "Coverage for all farmer families"],
    applicationSteps: ["Visit the PM-KISAN portal (pmkisan.gov.in)", "Register with Aadhaar and bank account details", "Verify land records if applicable", "Track installment status online"],
    department: "Ministry of Agriculture and Farmers Welfare",
    likelihood: 70,
    url: "https://pmkisan.gov.in/"
  });

  schemes.push({
    name: "Stand-Up India Scheme",
    description: "Loan facility for SC/ST and women entrepreneurs to start greenfield enterprises in manufacturing, trading or services sectors.",
    whyEligible: `Entrepreneurs from underrepresented groups can access loans under this scheme.`,
    benefits: ["Bank loans between ₹10 lakh and ₹1 crore", "Composite loan covering 85% of project cost", "Refinance through Small Industries Development Bank of India (SIDBI)", "10-year repayment period with 18-month moratorium"],
    applicationSteps: ["Visit the nearest bank branch (PSBs, RRBs, etc.)", "Submit business plan and project report", "Provide identity proof and caste/women certificate", "Loan sanctioned within 4-6 weeks"],
    department: "Ministry of Finance, Department of Financial Services",
    likelihood: 77,
    url: "https://www.standupmitra.in/"
  });

  return schemes.slice(0, 8);
}

export const fetchEligibleSchemes = async (profile: UserProfile, language: Language = 'en'): Promise<Scheme[]> => {
  const apiKey = process.env.API_KEY;

  if (!apiKey) {
    console.log("No API key configured. Using demo schemes.");
    return getDemoSchemes(profile, language);
  }

  const ai = new GoogleGenAI({ apiKey });

  const languageMap: Record<Language, string> = {
    en: "English",
    hi: "Hindi",
    es: "Spanish",
    kn: "Kannada",
    te: "Telugu",
    ml: "Malayalam"
  };

  const targetLanguage = languageMap[language];

  const systemInstruction = `You are an expert government welfare consultant. Your task is to identify government schemes for a user based on their profile.
  Verify that the schemes are active and provide official links.
  Always respond in the requested language: ${targetLanguage}.
  Prioritize schemes related to disabilities if the user has one.
  Prioritize schemes for specific caste categories if applicable.`;

  const prompt = `Find 5 to 8 government schemes in ${profile.country} for a user with the following profile:
    - Age: ${profile.age}
    - Annual Income: ${profile.currency} ${profile.income}
    - Occupation: ${profile.occupation}
    - Gender: ${profile.gender}
    - Disability: ${profile.disability}
    - Caste: ${profile.caste}`;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        systemInstruction: systemInstruction,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              name: { type: Type.STRING, description: "Official Name of the Scheme" },
              description: { type: Type.STRING, description: "Brief summary" },
              whyEligible: { type: Type.STRING, description: "Specific reason this user qualifies" },
              department: { type: Type.STRING, description: "Ministry or Department name" },
              benefits: { type: Type.ARRAY, items: { type: Type.STRING }, description: "List of key benefits" },
              applicationSteps: { type: Type.ARRAY, items: { type: Type.STRING }, description: "Steps to apply" },
              likelihood: { type: Type.NUMBER, description: "Confidence score 0-100" },
              url: { type: Type.STRING, description: "Official application or information URL" }
            },
            required: ["name", "description", "whyEligible", "benefits", "url", "likelihood"]
          }
        }
      }
    });

    const text = response.text;
    if (!text) return [];

    try {
      return JSON.parse(text) as Scheme[];
    } catch (parseError) {
      console.error("Failed to parse Gemini response:", text);
      console.log("Falling back to demo schemes.");
      return getDemoSchemes(profile, language);
    }

  } catch (error) {
    console.error("Gemini API Error:", error);
    console.log("Falling back to demo schemes.");
    return getDemoSchemes(profile, language);
  }
};
