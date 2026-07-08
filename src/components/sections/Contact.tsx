import { MapPin, Phone, Clock, MessageCircle } from "lucide-react";
import { siteConfig } from "@/config/site.config";
import { getWhatsAppLink, getTelLink } from "@/lib/whatsapp";
import { to12h } from "@/lib/hours";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";

export function Contact() {
  const { contact, hours, business } = siteConfig;
  const todayIdx = new Date().getDay();

  return (
    <section id="contact" className="py-16">
      <Container>
        <SectionHeading eyebrow="Contact Us" title="Reach us anytime" />
        <div className="grid gap-7 md:grid-cols-2">
          <div className="rounded-2xl border border-mintLine bg-white p-7 shadow-sm">
            <div className="mb-5 flex gap-3.5">
              <MapPin className="h-5 w-5 flex-none text-amberDark" aria-hidden />
              <div>
                <h4 className="mb-1 text-sm font-bold text-pineDark">Address</h4>
                <p className="text-sm text-inkSoft">{contact.address}</p>
              </div>
            </div>

            <div className="mb-5 flex gap-3.5">
              <Phone className="h-5 w-5 flex-none text-amberDark" aria-hidden />
              <div>
                <h4 className="mb-1 text-sm font-bold text-pineDark">Phone</h4>
                <a href={getTelLink()} className="text-sm text-inkSoft hover:text-pine">{contact.phoneDisplay}</a>
              </div>
            </div>

            <div className="mb-5 flex gap-3.5">
              <Clock className="h-5 w-5 flex-none text-amberDark" aria-hidden />
              <div className="w-full">
                <h4 className="mb-1.5 text-sm font-bold text-pineDark">Store Hours</h4>
                <table className="w-full text-sm">
                  <tbody>
                    {hours.schedule.map((d, i) => (
                      <tr key={d.day} className={i === todayIdx ? "font-bold text-pine" : ""}>
                        <td className="border-b border-dashed border-mintLine py-1.5">{d.day}</td>
                        <td className="border-b border-dashed border-mintLine py-1.5 text-right font-semibold text-pineDark">
                          {d.open && d.from && d.to ? `${to12h(d.from)} – ${to12h(d.to)}` : "Closed"}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <p className="mb-5 text-xs text-inkSoft">Drug License No: {business.licenseNumber}</p>

            <div className="flex flex-wrap gap-3">
              <Button href={getWhatsAppLink("contact")} variant="whatsapp" icon={MessageCircle} external fullWidth>
                WhatsApp Us
              </Button>
              <Button href={getTelLink()} variant="outline" icon={Phone} fullWidth>
                Call Now
              </Button>
            </div>
          </div>

          <div className="flex flex-col items-center justify-center rounded-2xl border border-mintLine bg-white p-7 text-center shadow-sm">
            <h3 className="mb-2 font-display text-xl font-semibold text-pineDark">Prefer to message directly?</h3>
            <p className="mb-5 text-sm text-inkSoft">
              Send your prescription photo or medicine list on WhatsApp and we&rsquo;ll confirm price &amp; availability
              in minutes.
            </p>
            <Button href={getWhatsAppLink("contact")} variant="whatsapp" icon={MessageCircle} external fullWidth>
              Chat With Us Now
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
