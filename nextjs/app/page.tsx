import Nav from '@/components/sections/Nav';
import Noise from '@/components/sections/Noise';
import Sources from '@/components/sections/Sources';
import Note from '@/components/sections/Note';
import Makers from '@/components/sections/Makers';
import Field from '@/components/sections/Field';
import Manifesto from '@/components/sections/Manifesto';
import Surfaces from '@/components/sections/Surfaces';
import Pricing from '@/components/sections/Pricing';
import Faq from '@/components/sections/Faq';
import Contact from '@/components/sections/Contact';
import Footer from '@/components/sections/Footer';
import Motion from '@/components/Motion';

export default function Page() {
  return (
    <>
      <Nav />
      <main>
        <Noise />
        <Sources />
        <Note />
        <Makers />
        <Field />
        <Manifesto />
        <Surfaces />
        <Pricing />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <Motion />
    </>
  );
}
