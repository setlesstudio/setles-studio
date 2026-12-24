
export const site = {
  name: "SetlesStudio",
  url: "https://www.setlesstudio.com",
  tagline: "Professional AI fashion and product photography services for clothing, beauty and ecommerce brands across the United States and worldwide.",
  email: "contact@setlesstudio.com",
  bookingUrl: "/contact",
  whatsapp: "923017281412",
  social: {
    instagram: "https://www.instagram.com/setlesstudio/",
    linkedin: "https://www.linkedin.com/in/setles-studio-b71545416/",
    facebook: "https://www.facebook.com/profile.php?id=61590854368537",
    x: "https://x.com/SetlesStudio",
    pinterest: "https://www.pinterest.com/pin/1126322188128557386/",
  },
};

export const studioDetails = {
  teamSize: 4,
  completedProjects: 250,
  standardDeliveryDays: "3",
  includedRevisions: 1,
  reviews: {
    upwork: "https://www.upwork.com/freelancers/muhammads2556",
    fiverr: "https://www.fiverr.com/s/gvNmqAW",
  },
};

export const standardProjectAnswer = `Eligible Starter projects are normally delivered in 3 business days and Growth projects in 5–7 business days after we receive and approve the required product references and brief. Premium and custom timelines are confirmed in writing before work starts. The revision allowance is confirmed in your written quote.`;

export const legal = {
  effectiveDate: "June 21, 2026",
  paymentProvider: "Fastpay",
  governingLaw: "Islamic Republic of Pakistan",
};

export type Service = {
  id: string;
  number: string;
  title: string;
  short: string;
  long: string;
  image: string; // "" = placeholder slot
  video?: string;
  deliverables: string[];
};

export const services: Service[] = [
  { id: "realistic-ai-studio-photography", number: "01", title: "AI Fashion Photography for Clothing Brands", short: "Realistic model and studio images created from your original garment photos for ecommerce, catalogs and fashion campaigns.", long: "Professional AI fashion photography for clothing and apparel brands. Our team creates model and studio images from your garment photos and creative brief. We work remotely with brands across the United States and worldwide.", image: "/images/studio-pink.png", deliverables: ["AI model images featuring your apparel", "Coordinated model and studio styling across a collection", "Creative direction based on your brand references", "High resolution files for ecommerce and marketing"] },
  { id: "ai-beauty-skincare-photography", number: "02", title: "AI Product Photography for Beauty and Skincare Brands", short: "Product focused and model visuals for skincare, cosmetics and fragrance collections, with styling aligned to your brand.", long: "Professional AI product photography for beauty, skincare, cosmetics and fragrance brands. We create product images, model portraits and campaign visuals from your product references, serving brands remotely across the United States and worldwide.", image: "/images/ai-skincare-sunscreen-model.webp", deliverables: ["Product images for skincare, sunscreen, cosmetics and fragrance", "AI model and lifestyle campaign visuals", "Coordinated backgrounds, lighting and styling", "Image formats planned for ecommerce and advertising"] },
  { id: "lifestyle-realistic-ai-photography", number: "03", title: "AI Lifestyle Photography for Fashion Brands", short: "Art directed lifestyle scenes for ecommerce storytelling, social content and paid campaigns.", long: "AI lifestyle photography for fashion brands, with model imagery in selected indoor and outdoor settings. We work from your clothing photos and creative references and serve brands across the United States and worldwide remotely.", image: "/images/lifestyle-men.png", deliverables: ["Lifestyle scenes selected to suit your brand", "Model styling guided by your references", "Social media image formats and campaign visuals", "Coordinated settings for seasonal collections"] },
  { id: "luxury-fashion-ai-campaign", number: "04", title: "AI Fashion Campaign Photography for Apparel Brands", short: "Coordinated campaign imagery for collection launches, lookbooks and seasonal advertising.", long: "Professional AI fashion campaign photography for apparel brands. Our team plans model imagery, editorial scenes and coordinated visuals for collection launches and advertising, working remotely with US and worldwide clients.", image: "/images/campaign-desert-knit-dress-2.jpeg", deliverables: ["Fashion editorial and campaign imagery", "Creative concepts for collection launches", "Coordinated model styling and composition", "Images for websites, catalogs and advertising"] },
  { id: "footwear-realistic-ai-photography", number: "05", title: "AI Footwear Photography for Ecommerce Brands", short: "Product and model visuals that show shoe shape, materials, soles, stitching and fit.", long: "AI footwear photography services for shoe and ecommerce brands. We create studio, model and lifestyle images from your original shoe photos, with attention to visible product details. Available remotely across the United States and worldwide.", image: "/images/footwear-heels.png", deliverables: ["AI model images featuring your footwear", "Attention to shoe shape, materials, soles and stitching", "Studio and lifestyle views for product collections", "Images for ecommerce, catalogs and advertising"] },
  { id: "realistic-ai-video-ads-ugc", number: "06", title: "AI Video Ads and UGC Style Production for Fashion Brands", short: "Short fashion and product video ads for ecommerce campaigns, social media and collection launches.", long: "Professional AI video production for fashion, beauty and ecommerce brands. We create product videos, campaign films and UGC style advertising content from product photos and creative briefs for clients across the United States and worldwide.", image: "/videos/fashion-ads/ad-1.webp", video: "/videos/fashion-ads/ad-1.mp4", deliverables: ["AI video ads with planned product movement and scenes", "UGC style creative for brand advertising", "Video formats for TikTok, Instagram Reels and YouTube", "Product videos for launches, websites and social media"] },
  { id: "bags-accessories-realistic-ai-photography", number: "07", title: "AI Handbag and Accessories Photography for Ecommerce Brands", short: "Studio, model and lifestyle imagery that highlights bag shape, materials, hardware and details.", long: "Professional AI handbag and accessories photography for fashion and ecommerce brands. We create studio, model and lifestyle images from your product photos and work remotely with clients across the United States and worldwide.", image: "/images/bags-shoot-with-model.jpeg", deliverables: ["AI model imagery featuring handbags and accessories", "Attention to materials, stitching, hardware and colour", "Studio and lifestyle scenes for product collections", "Images for ecommerce, catalogs and campaigns"] },
];

export const stats = [
  { value: String(studioDetails.completedProjects), label: "Projects Completed" },
  { value: String(studioDetails.teamSize), label: "Team Members" },
  { value: `${studioDetails.standardDeliveryDays} business days`, label: "Standard Delivery" },
  { value: String(studioDetails.includedRevisions), label: "Included Revision" },
];

export const valueProps = [
  {
    title: "Brand focused creative direction",
    text: "We turn your product photos, brand references and brief into a clear visual plan for model styling, locations, lighting and image formats.",
  },
  {
    title: "Product detail review",
    text: "We review finished visuals against your references, checking colour, fabric texture, prints, stitching, shape, packaging and logos.",
  },
  {
    title: "Consistent model focused imagery",
    text: "Create coordinated studio, model and lifestyle images across product ranges, collections and campaigns.",
  },
  {
    title: "Remote project delivery",
    text: "Work with our team online from the United States or elsewhere, with agreed image counts, review stages, revisions and delivery dates.",
  },
];

export type TrustedBrand = { name: string; logo: string };

export const trustedByRow1: TrustedBrand[] = [
  { name: "Mersino",            logo: "/images/logos/mersino.png" },
  { name: "Greatly",            logo: "/images/logos/greatly.png" },
  { name: "Xanderlocket",       logo: "/images/logos/xanderlocket.png" },
  { name: "HardTail",           logo: "/images/logos/HardTail.avif" },
  { name: "Swim Zip",           logo: "/images/logos/Swim-zip-logo.png" },
  { name: "Peachi",             logo: "/images/logos/peachi.png" },
  { name: "Knct",               logo: "/images/logos/knct.png" },
];

export const trustedByRow2: TrustedBrand[] = [
  { name: "Loungees",           logo: "/images/logos/loungees.png" },
  { name: "SALTY.",             logo: "/images/logos/salty..webp" },
  { name: "BASICBEIGE",         logo: "/images/logos/basicbeige-png.webp" },
  { name: "Wonder",             logo: "/images/logos/Logo-wonder.png" },
  { name: "Winter Green",       logo: "/images/logos/winter-green-png.png" },
  { name: "BH",                 logo: "/images/logos/BH-logo.png" },
  { name: "Lil Cactus Reloved", logo: "/images/logos/LIL_CACTUS_RELOVED_LINEAR-logo.png" },
];

/** @deprecated use trustedByRow1 / trustedByRow2 */
export const trustedBy: TrustedBrand[] = [...trustedByRow1, ...trustedByRow2];


export const process = [
  {
    step: "01",
    title: "Share your product photos and brief",
    text: "Send product images, close up details, logos, patterns and a short brief describing your audience and intended use.",
  },
  {
    step: "02",
    title: "Agree the creative direction",
    text: "We plan model styling, poses, lighting, backgrounds, image quantities and formats around your brand.",
  },
  {
    step: "03",
    title: "Create and review the images",
    text: "Our team produces the agreed model, product and lifestyle visuals, then checks key details against your references.",
  },
  {
    step: "04",
    title: "Approve and receive final files",
    text: "Review the agreed deliverables and receive finished images for ecommerce product pages, campaigns and social media.",
  },
];

export const testimonials = [
  {
    quote:
      "Muhammad continues to deliver on every project I send to him. He seems to know exactly the looks that I want just from a little guidance and usually perfect the first time. I will definitely continue to send him projects.",
    name: "John Davies",
    role: "UK",
    image: "/images/clients/client-john-davies.jpg",
  },
  {
    quote:
      "The SetlesStudio team is a pleasure to work with. The work is brilliant, clear, and prompt with communications. The team is patient with revisions and keeps me updated every step of the way. I highly recommend them, and will work with them again.",
    name: "Priya Sharma",
    role: "India",
    image: "/images/clients/client-priya-sharma.jpg",
  },
  {
    quote:
      "We used the SetlesStudio team for AI footwear visuals, and the results were outstanding. The shoes looked realistic and professionally photographed. Highly recommended for eCommerce brands.",
    name: "Jean-Pierre Moreau",
    role: "Paris, France",
    image: "",
  },
  {
    quote:
      "The realistic AI fashion images exceeded our expectations. Excellent quality, communication, and attention to outfit details.",
    name: "Emily Thompson",
    role: "Paris, France",
    image: "/images/clients/client-emily-thompson.jpg",
  },
  {
    quote:
      "Great experience working with the SetlesStudio team. The AI generated fashion and apparel images were realistic, consistent, and high quality.",
    name: "Chloe Davies",
    role: "Denmark",
    image: "/images/clients/client-chloe-davies.jpg",
  },
  {
    quote:
      "The SetlesStudio team created highly realistic AI fashion images with excellent outfit accuracy. The results looked like a professional fashion photoshoot.",
    name: "Lily Davies",
    role: "UK",
    image: "/images/clients/client-lily-davies.jpg",
  },
  {
    quote:
      "The SetlesStudio team was amazing to work with. They definitely exceeded my expectations. I would highly recommend them!",
    name: "Sarah Johnson",
    role: "UK",
    image: "/images/clients/client-sarah-johnson.jpg",
  },
  {
    quote:
      "Working with Muhammad was a game changer for our apparel brand. The realism in the product visuals he created is truly remarkable. The fabric textures are perfect! His communication and execution were flawless.",
    name: "NY_Apparel_Guru",
    role: "USA",
    image: "/images/clients/client-NY-apparel-guru.jpg",
  },
  {
    quote:
      "Muhammad is highly recommended if you're looking for consistent AI characters or realistic product visuals. His work quality, communication, and creativity are all top notch!",
    name: "vivianwonder",
    role: "Germany",
    image: "/images/clients/client-vivian-wonder.jpg",
  },
  {
    quote:
      "This was my second order and it was a great delivery as usual. Very good attention to detail and quality of work. Highly recommend.",
    name: "Jean-Luc Petit",
    role: "France",
    image: "/images/clients/client-jean-luc-petit.jpg",
  },
];

export type Tier = {
  name: string;
  badge?: string;
  description: string;
  price: string;
  unit: string;
  features: string[];
  cta: string;
  href: string;
  featured?: boolean;
};

export const pricingTiers: Tier[] = [
  {
    name: "Starter",
    description: "A focused launch package for brands introducing a collection or refreshing their product pages.",
    price: "$249",
    unit: "/ project",
    features: [
      "5 Products · 20 Premium Images",
      "4 Images Per Product",
      "Custom AI Models & Studio Scenes",
      "Professional Photoshop Retouching on Every Image",
      "Realistic Product Textures, Colors & Details",
      "2 Creative Background Options",
      "E-commerce Ready",
      "Free Creative Direction",
      "BONUS: 2 Additional Campaign Images",
    ],
    cta: "Start My Collection",
    href: "https://wa.me/" + site.whatsapp + "?text=" + encodeURIComponent("Hi, I am interested in the Starter – Brand Launch package ($249). I would like to discuss my products and image requirements."),
  },
  {
    name: "Growth",
    badge: "Most Popular",
    description: "A versatile content package for growing brands that need coordinated studio, model and lifestyle imagery.",
    price: "$599",
    unit: "/ project",
    features: [
      "12 Products · 50 Premium Images",
      "Studio, Model & Lifestyle Photography",
      "Consistent AI Models Across Your Collection",
      "Professional Photoshop Retouching on Every Image",
      "Multiple Premium Backgrounds",
      "Accurate Product & Fabric Details",
      "Website, Advertising & Social Media Ready",
      "Creative Direction",
      "BONUS: 3 Campaign Images + 1 Short Promotional Video",
    ],
    cta: "Plan My Content",
    href: "https://wa.me/" + site.whatsapp + "?text=" + encodeURIComponent("Hi, I am interested in the Growth – Brand Builder package ($599). I would like to discuss my collection and campaign requirements."),
    featured: true,
  },
  {
    name: "Premium",
    description: "A complete visual campaign for established brands launching larger collections and multi-channel advertising.",
    price: "$1,499",
    unit: "/ project",
    features: [
      "25 Products · 125 Premium Images",
      "Luxury Studio & Outdoor Campaigns",
      "Multiple Custom AI Models",
      "Consistent Product Presentation",
      "Professional Photoshop Retouching on Every Image",
      "Lifestyle, Editorial & Advertising Visuals",
      "E-commerce & Social Media Content",
      "Dedicated Creative Direction",
      "BONUS: 5 Campaign Images + 2 Short Promotional Videos",
    ],
    cta: "Discuss My Campaign",
    href: "https://wa.me/" + site.whatsapp + "?text=" + encodeURIComponent("Hi, I am interested in the Premium – Complete Brand Campaign package ($1,499). I would like to discuss my campaign requirements."),
  },
];

export const faqs = [
  {
    q: "Are your images AI generated or real photographs?",
    a: "Our images are created using advanced AI workflows and professional editing techniques. The final results are designed to look like real commercial fashion photography, with realistic lighting, fabric details, skin textures, and natural poses.",
  },
  {
    q: "Can people tell that the images are AI generated?",
    a: "AI-assisted images can sometimes contain visual inconsistencies, so we do not promise that every viewer will mistake them for traditional photographs. Our aim is a natural, photographic finish. You can request 2–3 free sample images for one selected product to review the visual direction and product detail before deciding on a larger project.",
  },
  {
    q: "Do you use ready made AI tools with one click results?",
    a: "No. I use a custom workflow that combines multiple AI tools with professional Photoshop retouching and quality control. Every image is carefully refined to achieve a realistic and premium look.",
  },
  {
    q: "Can you add my brand logo and clothing details accurately?",
    a: "We use the logo or artwork files and product references you provide, then review visible placement and appearance. Fine text, small logos and complex embroidery may need manual retouching. Exact reproduction cannot be guaranteed from unclear or low-resolution references, so we flag details that need your approval.",
  },
  {
    q: "How realistic are your final results?",
    a: "We aim for commercial-quality lighting, natural-looking skin and poses, and a photographic finish. Results vary by product, source-image quality and scene complexity. We recommend reviewing a sample before approving a larger image set.",
  },
  {
    q: "How many products can I submit?",
    a: "Starter includes 5 products and 20 premium images for $249. Growth includes 12 products and 50 images for $599. Premium includes 25 products and 125 images for $1,499. Bonus campaign images are additional to the listed core image count. Share your catalog if you need help choosing.",
  },
  {
    q: "How long does delivery take?",
    a: standardProjectAnswer,
  },
  {
    q: "Can I choose models?",
    a: "Absolutely. You can pick from our model library or brief us on the look, age range, and style that fits your brand. We'll create consistent, natural looking models you can reuse across every campaign.",
  },
  {
    q: "Do you provide raw files?",
    a: "We deliver final high-resolution image files in the formats agreed for your project, typically JPG or PNG. Layered Photoshop files or other working files are not included unless they are specifically listed in your written quote.",
  },
  {
    q: "Do you create videos?",
    a: "Yes. Growth includes one short promotional video and Premium includes two. Starter does not include video. Additional video work can be quoted separately.",
  },
];

export type LearnProduct = {
  id: string;
  tag: string;
  title: string;
  description: string;
  price: string;
  image: string;
  comingSoon?: boolean;
};

export const learnProducts: LearnProduct[] = [
  {
    id: "fashion-content-masterclass",
    tag: "PDF Guide",
    title: "Fashion Content Masterclass",
    description:
      "Learn how to create realistic fashion content from start to finish. A complete step by step workflow.",
    price: "Coming Soon",
    image: "",
    comingSoon: true,
  },
  {
    id: "premium-prompt-collection",
    tag: "Prompt Pack",
    title: "Premium Prompt Collection",
    description:
      "100+ high quality prompts for fashion photography, models, lifestyle shots, footwear, and product photography.",
    price: "Coming Soon",
    image: "",
    comingSoon: true,
  },
  {
    id: "realistic-model-creation-guide",
    tag: "PDF Guide",
    title: "Realistic Model Creation Guide",
    description:
      "Learn techniques to create natural looking models, consistent characters, and professional fashion visuals.",
    price: "Coming Soon",
    image: "",
    comingSoon: true,
  },
  {
    id: "apparel-detail-texture-guide",
    tag: "PDF Guide",
    title: "Apparel Detail & Texture Guide",
    description:
      "Master the process of maintaining fabric details, stitching, textures, and product accuracy in every shot.",
    price: "Coming Soon",
    image: "",
    comingSoon: true,
  },
];

export const learnIncluded = [
  { title: "Model Consistency", text: "Planned guidance for maintaining a consistent model look." },
  { title: "Garment Accuracy", text: "Planned lessons on fabric, fit and construction details." },
  { title: "Prompt Workflows", text: "Prompt collections are being prepared." },
  { title: "Studio Visuals", text: "Planned examples for ecommerce-ready product images." },
  { title: "Campaign Planning", text: "Guidance for coordinated lifestyle and campaign content." },
  { title: "Release Updates", text: "Contact us to ask about upcoming resources." },
];

export const team = [
  { name: "Shahid", role: "Creative Director & Fashion Designer", image: "/images/team-creative-director.jpg" },
  { name: "Anqia", role: "Content Specialist & Fashion Designer", image: "/images/team-content-specialist.jpg" },
  { name: "Javed", role: "Client Success Manager", image: "/images/team-client-success.jpg" },
  { name: "Azeem", role: "Production Expert", image: "/images/production-expert-team-member.jpeg" },
]

