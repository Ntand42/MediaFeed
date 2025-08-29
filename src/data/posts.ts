export type Post = {
  id: string;
  title: string;
  supplier: string;
  amountZar: number;
  thumbnailUrl: string;
  imageUrl: string;
  dueAt?: string;
};

export const ALL_POSTS: Post[] = [
  {
    id: "1",
    title: "Cloud Services Retainer",
    supplier: "Thrive Business Solutions",
    amountZar: 12500.5,
    thumbnailUrl: "https://picsum.photos/id/1015/200/120",
    imageUrl: "https://picsum.photos/id/1015/1200/720",
    dueAt: new Date(Date.now() + 1000 * 60 * 60 * 2).toISOString(),
  },
  {
    id: "2",
    title: "Recruitment Fees",
    supplier: "Connect HR",
    amountZar: 8900,
    thumbnailUrl: "https://picsum.photos/id/1025/200/120",
    imageUrl: "https://picsum.photos/id/1025/1200/720",
    dueAt: new Date(Date.now() + 1000 * 60 * 60 * 26).toISOString(),
  },
  {
    id: "3",
    title: "Engineering Bootcamp",
    supplier: "Dev Science",
    amountZar: 15200,
    thumbnailUrl: "https://picsum.photos/id/1035/200/120",
    imageUrl: "https://picsum.photos/id/1035/1200/720",
  },
];


const extraTitles = [
  "Marketing Strategy Session",
  "Annual Financial Audit",
  "Website Redesign Project",
  "Product Launch Campaign",
  "Software Subscription Renewal",
  "Team Training Workshop",
  "Client Onboarding Fees",
  "Social Media Management",
  "SEO Optimization Services",
  "Customer Support Retainer",
  "Graphic Design Package",
  "IT Infrastructure Upgrade",
  "Cloud Storage Expansion",
  "Data Analysis Report",
  "Event Planning Services",
  "Mobile App Development",
  "Consulting Services",
  "Legal Compliance Review",
  "HR Policy Update",
  "Inventory Management System",
  "Performance Bonus Allocation",
  "Vendor Payment Processing",
  "Office Supplies Procurement",
  "Digital Marketing Retainer",
  "Annual Maintenance Contract",
  "UI/UX Design Services",
  "Market Research Study",
  "Software License Upgrade",
];

for (let i = 4; i <= 30; i++) {
  ALL_POSTS.push({
    id: `${i}`,
    title: extraTitles[i - 4] || `Service #${i}`,
    supplier: `Supplier ${i}`,
    amountZar: Math.round(Math.random() * 20000) + 500,
    thumbnailUrl: `https://picsum.photos/id/${1000 + i}/200/120`,
    imageUrl: `https://picsum.photos/id/${1000 + i}/1200/720`,
    dueAt: i % 3 === 0
      ? new Date(Date.now() + 1000 * 60 * 60 * (i % 48)).toISOString()
      : undefined,
  });
}
