import type { Metadata } from "next";
import { Icon, type IconName } from "@/components/icons";
import { Breadcrumbs, ContactForm, SectionIntro } from "@/components/site-components";
import { company } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact Us – Book a Tour",
  description:
    "Contact Make Your Tour Pvt Ltd for Pakistan group tour bookings. WhatsApp 0307-4570096. Departures every Mon, Thu & Fri from Lahore.",
  alternates: { canonical: "/contact" },
};

const details: Array<[IconName, string, string, string | null]> = [
  ["phone", "Phone / Call", company.phone, `tel:${company.phone}`],
  ["whatsapp", "WhatsApp Booking", company.whatsappDisplay, `https://wa.me/${company.whatsappInternational}?text=Hello%20Make%20Your%20Tour%2C%20I%20want%20to%20book%20a%20tour.`],
  ["ticket", "Email", company.email, `mailto:${company.email}`],
  ["map", "Pickup Point", "PSO Pump, Thokar Niaz Baig, Lahore", null],
  ["clock", "Office Hours", "Daily 9:00 AM – 10:00 PM", null],
];

export default function ContactPage() {
  return (
    <>
      <Breadcrumbs items={[{ label: "Contact" }]} />

      <section className="py-14 sm:py-16">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <SectionIntro
            eyebrow="Contact Us"
            title="Speak with a travel consultant"
            description="Share your destination, dates, group size and budget. We respond on WhatsApp within minutes."
          />

          <div className="mt-12 grid gap-8 lg:grid-cols-[420px_1fr]">
            {/* Info panel */}
            <div className="space-y-3">
              {details.map(([icon, label, value, href]) => (
                <div
                  key={label}
                  className="flex items-start gap-4 rounded-2xl border border-[#d4e6da] bg-white p-5 shadow-sm"
                >
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-[#eef5f0] text-[#0f3d2e]">
                    <Icon name={icon} className="h-5 w-5 text-[#047857]" />
                  </span>
                  <div>
                    <p className="text-[10px] font-black uppercase tracking-[0.24em] text-[#8a6f4d]">{label}</p>
                    {href ? (
                      <a
                        href={href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-0.5 block text-[14px] font-semibold text-[#0f3d2e] hover:underline"
                      >
                        {value}
                      </a>
                    ) : (
                      <p className="mt-0.5 text-[14px] font-semibold text-[#374740]">{value}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Form */}
            <ContactForm />
          </div>
        </div>
      </section>

      {/* Map */}
      <section className="pb-16">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <iframe
            title="Make Your Tour pickup location map"
            src={company.mapEmbed}
            loading="lazy"
            className="h-[340px] w-full rounded-2xl border-0 shadow-sm sm:h-[420px]"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </section>
    </>
  );
}
