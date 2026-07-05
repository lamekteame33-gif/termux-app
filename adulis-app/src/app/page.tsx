import Layout from '@/components/Layout';
import { Hero, ArticleContent, VideoEmbed, AuthorBio } from '@/components/Article';

export default function Home() {
  return (
    <Layout>
      <Hero />
      <ArticleContent />
      <VideoEmbed />
      <AuthorBio />
    </Layout>
  );
}
