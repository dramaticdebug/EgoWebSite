export interface Post {
  slug: string;
  title: string;
  date: string;
  category: string;
  content: string;
}

export const allPosts: Post[] = [
  {
    slug: "modern-web-tasarimi",
    title: "Modern Web Tasarımında Minimalizm",
    date: "2024-03-20T00:00:00Z",
    category: "Fikir",
    content: "Minimalizm, sadece az olanı değil, öz olanı vurgulamaktır. Modern web tasarımında bu prensibi nasıl uygulayabiliriz?..."
  },
  {
    slug: "nextjs-ve-gelecek",
    title: "Next.js ile Performans Odaklı Geliştirme",
    date: "2024-03-15T00:00:00Z",
    category: "Üretim",
    content: "Web dünyası hızla değişiyor. Next.js 15+ ile gelen yenilikler, geliştirici deneyimini ve uygulama performansını nasıl etkiliyor?..."
  },
  {
    slug: "dijital-felsefe",
    title: "Dijital Çağda Odaklanma Sanatı",
    date: "2024-03-10T00:00:00Z",
    category: "Felsefe",
    content: "Sürekli bildirimlerin geldiği bir dünyada, derinlemesine çalışmak ve odaklanmak her zamankinden daha değerli hale geldi."
  }
];
