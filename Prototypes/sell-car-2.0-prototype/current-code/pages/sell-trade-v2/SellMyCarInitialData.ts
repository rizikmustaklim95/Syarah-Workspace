import {ILandingPage} from "@type/models/landingPages";
import fs from "fs";
import path from "path";
import {ISEO} from "@type/models/cms";
import {HEADLESS_CMS_IMAGE_URL} from "@globalConfig";
import fileDataStorageFetcher from "@/common/fileDataStorageFetcher";

const generateFAQMarkup = (faqItems: Array<{ question: string; answer: string }>, language: string): string => {
    if (!faqItems || faqItems.length === 0) return "";
    return JSON.stringify({
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "inLanguage": language,
        "mainEntity": faqItems.map((faq) => ({
            "@type": "Question",
            "name": faq.question,
            "acceptedAnswer": {
                "@type": "Answer",
                "text": faq.answer
            }
        }))
    });
};

const fetchCMS = async (req) => {
    return await fileDataStorageFetcher('landing-pages')(`sell-trade-v3/${req.language}`)
}

export const getFullPageData__SellTrade = async ({req}: { req: any }) => {
     const landingData = await fetchCMS(req)
    return { data:landingData.contentSections }
};

export const seoData__SellTrade__v3 = async ({req, fullPageData}: { req: any; fullPageData: any }) => {
    const lang = req.language;
    let route = 'sell-trade';
    const seoDataText = await fs.promises.readFile(path.join(__dirname, `../data/seo/${route}/${lang}.json`), 'utf8')
    const seoData = JSON.parse(seoDataText) as ISEO;
    const preloadImage = HEADLESS_CMS_IMAGE_URL + "/uploads/hero_desktop_32a3905f69.png";

    const faqComponent = fullPageData?.data?.find((comp: any) => comp.__component === "shared.faq-list");
    const faqItems = faqComponent?.faq_items || [];

    return {
        ...seoData,
        preloadImages_USE_THIS_ONLY: [{link: preloadImage}],
        structuredData: {
            ...seoData.structuredData,
            FAQPage: generateFAQMarkup(faqItems, lang),
        },
    };
};
