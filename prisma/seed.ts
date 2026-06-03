import { PrismaClient } from "@prisma/client";
import { hashSync } from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  // Clean existing data
  await prisma.testimonial.deleteMany();
  await prisma.siteSetting.deleteMany();
  await prisma.store.deleteMany();
  await prisma.product.deleteMany();
  await prisma.admin.deleteMany();

  // Create Admin
  const hashedPassword = hashSync("Royal@2026", 10);
  await prisma.admin.create({
    data: {
      username: "owner",
      password: hashedPassword,
    },
  });

  // Create Products
  const products = [
    {
      name: "NOVA UltraSmart RO+UV+UF+TDS",
      slug: "nova-ultrasmart-ro-uv-uf-tds",
      description: "The NOVA UltraSmart is our flagship water purifier featuring advanced 7-stage purification technology. Combining RO, UV, UF, and TDS Controller, it ensures every drop of water is pure, safe, and healthy. Perfect for households with TDS levels up to 2000 ppm. The smart design fits elegantly in any modern kitchen while delivering superior purification performance.",
      price: "12999",
      originalPrice: "18999",
      category: "ro-systems",
      images: JSON.stringify([
        "/products/nova-ultrasmart-1.jpg",
      ]),
      videoUrl: "",
      features: JSON.stringify([
        "7-Stage Advanced Purification",
        "RO + UV + UF + TDS Controller",
        "12 Litre Storage Capacity",
        "Mineral Retention Technology",
        "Smart LED Indicators",
        "Auto Flush Technology",
        "Food-Grade ABS Body",
        "Suitable for TDS up to 2000 ppm",
      ]),
      specs: JSON.stringify({
        "Purification Technology": "RO + UV + UF + TDS",
        "Storage Capacity": "12 Litres",
        "TDS Range": "Up to 2000 ppm",
        "Filter Life": "6000 Litres",
        "Power Consumption": "40W",
        "Dimensions": "340 x 260 x 520 mm",
        "Weight": "9.5 kg",
        "Installation": "Wall Mount / Counter Top",
      }),
      technology: "RO+UV+UF+TDS",
      capacity: "12L",
      warranty: "1 Year",
      tdsRange: "Up to 2000 ppm",
      order: 1,
      active: true,
    },
    {
      name: "Royal RO Elite",
      slug: "royal-ro-elite",
      description: "The Royal RO Elite is a compact yet powerful water purifier designed for modern Indian homes. Featuring advanced RO technology with mineral retention, it ensures pure water while maintaining essential minerals. The sleek design and efficient performance make it perfect for small to medium families.",
      price: "10999",
      originalPrice: "15999",
      category: "ro-systems",
      images: JSON.stringify([
        "/products/royal-ro-elite-1.jpg",
      ]),
      videoUrl: "",
      features: JSON.stringify([
        "Advanced RO Purification",
        "Mineral Retention Technology",
        "8 Litre Storage Capacity",
        "Compact Design",
        "Low Maintenance",
        "Smart Filter Change Alert",
        "Energy Saving Mode",
        "Suitable for Borewell & Municipal Water",
      ]),
      specs: JSON.stringify({
        "Purification Technology": "RO + Mineral Retention",
        "Storage Capacity": "8 Litres",
        "TDS Range": "Up to 1500 ppm",
        "Filter Life": "4000 Litres",
        "Power Consumption": "36W",
        "Dimensions": "300 x 240 x 480 mm",
        "Weight": "7.5 kg",
        "Installation": "Wall Mount",
      }),
      technology: "RO",
      capacity: "8L",
      warranty: "1 Year",
      tdsRange: "Up to 1500 ppm",
      order: 2,
      active: true,
    },
    {
      name: "Royal UV Pro",
      slug: "royal-uv-pro",
      description: "The Royal UV Pro uses advanced Ultra Violet purification technology to eliminate 99.99% of bacteria and viruses from your water. Ideal for areas with low TDS municipal water supply. The smart monitoring system keeps you informed about water quality and filter status in real-time.",
      price: "8999",
      originalPrice: "12999",
      category: "uv-systems",
      images: JSON.stringify([
        "/products/royal-uv-pro-1.jpg",
      ]),
      videoUrl: "",
      features: JSON.stringify([
        "UV-C Purification Technology",
        "Smart Monitoring System",
        "Real-time Water Quality Display",
        "No Water Wastage",
        "Low Power Consumption",
        "Elegant Design",
        "Suitable for Municipal Water",
        "Instant Purification",
      ]),
      specs: JSON.stringify({
        "Purification Technology": "UV-C",
        "Storage Capacity": "No Storage (On-demand)",
        "TDS Range": "Up to 200 ppm (Municipal Water)",
        "UV Lamp Life": "6000 Hours",
        "Power Consumption": "25W",
        "Dimensions": "280 x 220 x 380 mm",
        "Weight": "4.5 kg",
        "Installation": "Wall Mount / Counter Top",
      }),
      technology: "UV",
      capacity: "On-demand",
      warranty: "1 Year",
      tdsRange: "Up to 200 ppm",
      order: 3,
      active: true,
    },
    {
      name: "Royal Aqua Fresh",
      slug: "royal-aqua-fresh",
      description: "The Royal Aqua Fresh is our budget-friendly RO water purifier that doesn't compromise on quality. With 6-stage purification and reliable performance, it's the perfect entry-level water purifier for families looking for safe drinking water at an affordable price. Free installation included!",
      price: "7499",
      originalPrice: "11999",
      category: "ro-systems",
      images: JSON.stringify([
        "/products/royal-aqua-fresh-1.jpg",
      ]),
      videoUrl: "",
      features: JSON.stringify([
        "6-Stage RO Purification",
        "Budget Friendly",
        "Reliable Performance",
        "Easy to Maintain",
        "Compact Design",
        "Free Installation",
        "Suitable for All Water Sources",
        "Anti-Bacterial Filter",
      ]),
      specs: JSON.stringify({
        "Purification Technology": "RO",
        "Storage Capacity": "8 Litres",
        "TDS Range": "Up to 1500 ppm",
        "Filter Life": "3000 Litres",
        "Power Consumption": "36W",
        "Dimensions": "290 x 230 x 460 mm",
        "Weight": "7 kg",
        "Installation": "Wall Mount",
      }),
      technology: "RO",
      capacity: "8L",
      warranty: "1 Year",
      tdsRange: "Up to 1500 ppm",
      order: 4,
      active: true,
    },
    {
      name: "Royal Alkaline RO",
      slug: "royal-alkaline-ro",
      description: "The Royal Alkaline RO combines the power of RO purification with alkaline technology to deliver pH-balanced water. Alkaline water helps maintain the body's pH balance, boosts immunity, and provides superior hydration. This premium purifier is perfect for health-conscious families who want the best quality drinking water.",
      price: "14999",
      originalPrice: "21999",
      category: "ro-systems",
      images: JSON.stringify([
        "/products/royal-alkaline-ro-1.jpg",
      ]),
      videoUrl: "",
      features: JSON.stringify([
        "RO + Alkaline Purification",
        "pH Balanced Water (8.0-9.5)",
        "12 Litre Storage Capacity",
        "Mineral Boost Technology",
        "Antioxidant Properties",
        "Enhanced Hydration",
        "Smart LED Display",
        "Premium Build Quality",
      ]),
      specs: JSON.stringify({
        "Purification Technology": "RO + Alkaline",
        "Storage Capacity": "12 Litres",
        "TDS Range": "Up to 2000 ppm",
        "pH Level": "8.0 - 9.5",
        "Filter Life": "6000 Litres",
        "Power Consumption": "45W",
        "Dimensions": "350 x 270 x 530 mm",
        "Weight": "10 kg",
        "Installation": "Wall Mount / Counter Top",
      }),
      technology: "RO+Alkaline",
      capacity: "12L",
      warranty: "1 Year",
      tdsRange: "Up to 2000 ppm",
      order: 5,
      active: true,
    },
    {
      name: "AMC Annual Maintenance Plan",
      slug: "amc-annual-plan",
      description: "Protect your water purifier investment with our comprehensive Annual Maintenance Contract. Get 4 scheduled service visits, free filter replacements, priority support, and peace of mind knowing your purifier is always in top condition. Our trained technicians ensure your family always gets pure, safe drinking water.",
      price: "3999",
      originalPrice: "5999",
      category: "amc-plans",
      images: JSON.stringify([
        "/products/amc-plan-1.jpg",
      ]),
      videoUrl: "",
      features: JSON.stringify([
        "4 Scheduled Service Visits per Year",
        "Free Filter Replacements",
        "Priority Customer Support",
        "Trained Technician Visits",
        "Complete Health Checkup",
        "Genuine Spare Parts",
        "24/7 Emergency Support",
        "Savings up to 2000/year",
      ]),
      specs: JSON.stringify({
        "Service Visits": "4 per Year",
        "Filter Replacement": "Included",
        "Response Time": "Within 24 Hours",
        "Coverage": "All Components",
        "Validity": "12 Months",
        "Emergency Support": "24/7",
        "Spare Parts": "Genuine Only",
        "Technician": "Certified",
      }),
      technology: "Service Plan",
      capacity: "Annual",
      warranty: "Service Warranty",
      tdsRange: "N/A",
      order: 6,
      active: true,
    },
  ];

  for (const product of products) {
    await prisma.product.create({ data: product });
  }

  // Create Stores
  const stores = [
    {
      name: "Toli Chowki Store",
      phone: "07411591979",
      address: "Nasar Complex, Plot No 158, Surya Nagar, Toli Chowki, Ground Floor, Hyderabad, Telangana 500008",
      googleMapUrl: "https://maps.google.com/?q=Toli+Chowki+Hyderabad",
      googleReviewUrl: "https://g.page/r/CbhhZS6G0ltzEBM/review",
      hours: "Mon-Sun 9AM-8PM",
      isVerified: true,
      order: 1,
      active: true,
    },
    {
      name: "Kukatpally Store",
      phone: "088109529624",
      address: "Plno: 449, H No 2-233-407, HT Hill Marg, Opposite JNTU, Kukatpally, Hyderabad, Telangana 500008",
      googleMapUrl: "https://maps.google.com/?q=Kukatpally+JNTU+Hyderabad",
      googleReviewUrl: "",
      hours: "Mon-Sun 9AM-8PM",
      isVerified: false,
      order: 2,
      active: true,
    },
    {
      name: "Manikonda Store",
      phone: "07411591979",
      address: "1st Floor, 81284/Ou/226, Ou Colony, Shaikpet, Hyderabad, Telangana 500081",
      googleMapUrl: "https://maps.google.com/?q=Manikonda+Shaikpet+Hyderabad",
      googleReviewUrl: "https://g.page/r/CSltVgvlLcMQEBM/review",
      hours: "Mon-Sun 9AM-8PM",
      isVerified: true,
      order: 3,
      active: true,
    },
  ];

  for (const store of stores) {
    await prisma.store.create({ data: store });
  }

  // Create Testimonials
  const testimonials = [
    {
      name: "Rajesh Kumar",
      location: "Toli Chowki, Hyderabad",
      rating: 5,
      review: "Excellent service! I purchased the NOVA UltraSmart RO purifier from Royal Enterprises. The installation was done the same day for free. The water quality is amazing, and the team was very professional. Highly recommended!",
      image: "",
      order: 1,
      active: true,
    },
    {
      name: "Priya Sharma",
      location: "Kukatpally, Hyderabad",
      rating: 5,
      review: "We have been using Royal Water Solutions for the past 3 years. Their AMC plan is worth every rupee. Regular servicing, prompt response, and genuine parts. The best water purifier service in Hyderabad!",
      image: "",
      order: 2,
      active: true,
    },
    {
      name: "Mohammed Ashfaq",
      location: "Manikonda, Hyderabad",
      rating: 5,
      review: "Bought the Royal Alkaline RO from the Manikonda store. The difference in water taste is remarkable. My family loves the pH-balanced water. The staff was knowledgeable and helped me choose the right model.",
      image: "",
      order: 3,
      active: true,
    },
    {
      name: "Lakshmi Devi",
      location: "Mehdipatnam, Hyderabad",
      rating: 4,
      review: "Very good experience with Royal Enterprises. They explained all the features clearly before purchase. The Aqua Fresh model fits perfectly in my small kitchen. Free installation was a great bonus!",
      image: "",
      order: 4,
      active: true,
    },
    {
      name: "Srinivas Reddy",
      location: "Gachibowli, Hyderabad",
      rating: 5,
      review: "I compared many brands before choosing Royal Water Solutions. Their prices are competitive, service is excellent, and the 1-year warranty gives me peace of mind. The UV Pro model works great with municipal water.",
      image: "",
      order: 5,
      active: true,
    },
    {
      name: "Fatima Begum",
      location: "Shaikpet, Hyderabad",
      rating: 5,
      review: "Outstanding customer support! I called at 8 PM for an issue and they sent a technician the next morning. That's what I call 24/7 support. My RO Elite has been running perfectly for over a year now.",
      image: "",
      order: 6,
      active: true,
    },
  ];

  for (const testimonial of testimonials) {
    await prisma.testimonial.create({ data: testimonial });
  }

  // Create Site Settings
  const settings = [
    { key: "phone", value: "07411591979" },
    { key: "email", value: "info@royalenterprises.com" },
    { key: "whatsapp", value: "917411591979" },
    { key: "tagline", value: "Pure Water, Healthy Life" },
    { key: "companyName", value: "Royal Water Solutions" },
    { key: "domain", value: "royalwatersolutions.com" },
    { key: "hours", value: "Mon-Sun 9AM-8PM, 24/7 Support" },
    { key: "experience", value: "19" },
    { key: "families", value: "50000+" },
    { key: "justdial", value: "https://www.justdial.com/Hyderabad/Royal-Enterprises-Near-Lacno-Hills-Ou-Colony-Manikonda/040PXX40-XX40-191120104928-J5I6_BZDET" },
  ];

  for (const setting of settings) {
    await prisma.siteSetting.create({ data: setting });
  }

  console.log("Royal Water Solutions - Seed completed successfully!");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
