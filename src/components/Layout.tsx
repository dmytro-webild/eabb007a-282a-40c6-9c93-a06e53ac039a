import { Outlet } from "react-router-dom";
import NavbarHairlineRing from "@/components/navbars/NavbarHairlineRing";
import FooterWordmark from "@/components/sections/footer/FooterWordmark";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-button="crosshair" data-card="deep" data-pattern="grid">
      <header data-webild-section="Header">
        <NavbarHairlineRing
          brand="Sonic Illumination"
          logoSrc="/sonic-logo.svg"
          button={{
            text: "Free Consultation",
            href: "#contact"
          }}
        />
      </header>
      <main className="flex-grow" data-button="crosshair" data-card="deep" data-pattern="grid">
        <Outlet />
      </main>
      <footer data-webild-section="Footer" data-section="footer">
        <FooterWordmark
          title="SONIC ILLUMINATION"
          media="image"
          fit
          columns={[
            {
              title: "Services",
              links: [
                {
                  text: "Whole-Home Audio",
                  href: "#finishes"
                },
                {
                  text: "Home Theater & 4K TVs",
                  href: "#parts"
                },
                {
                  text: "Smart WiFi Setup",
                  href: "#details"
                }
              ]
            },
            {
              title: "Explore",
              links: [
                {
                  text: "Serving Hampton Roads",
                  href: "#hero"
                },
                {
                  text: "Our 5-Step Process",
                  href: "#process"
                },
                {
                  text: "Local Client Reviews",
                  href: "#testimonials"
                }
              ]
            },
            {
              title: "Contact",
              links: [
                {
                  text: "757-672-1792",
                  href: "tel:7576721792"
                },
                {
                  text: "tylerthomson@mac.com",
                  href: "mailto:tylerthomson@mac.com"
                },
                {
                  text: "5216 Powhatan Ave, Norfolk",
                  href: "#contact"
                }
              ]
            }
          ]}
          bottomLinks={[
            {
              text: "© 2026 Sonic Illumination",
              href: "#hero"
            },
            {
              text: "Facebook",
              href: "#"
            },
            {
              text: "Instagram",
              href: "#"
            }
          ]}
        />
      </footer>
    </div>
  );
}
