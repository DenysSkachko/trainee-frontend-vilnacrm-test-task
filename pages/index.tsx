import ProfileForm from '@/components/ProfileForm';
import Head from 'next/head';

export default function Home() {

  return (
    <div>
      <Head>
        <title>Frontend SSR template</title>
        <meta
          name="description"
          content="Frontend SSR template is used for bootstrapping a project."
        />
      </Head>
      <ProfileForm />
    </div>
  );
}
