import Contact from '@/components/Contact';
import BookingForm from '@/components/BookingForm';
import FAQ from '@/components/FAQ';

export const metadata = {
  title: 'Enquire & Opening Hours',
  description: 'Book an appointment with Stacey Jennifer Makeup (Stacey Jennifer MUA) in Kilwinning, North Ayrshire. Mon–Wed 8am–2pm, Thu 7am–4pm, Fri–Sat 6am–5pm, Sun 7am–1pm.',
};

export default function ContactPage() {
  return (
    <>
      <div style={{ paddingTop: '80px' }}></div>
      <BookingForm />
      <Contact />
      <FAQ />
    </>
  );
}
