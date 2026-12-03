import HeroWordmarkDial from "@/components/sections/hero/HeroWordmarkDial";
import FeaturesVerticalWordmark from "@/components/sections/features/FeaturesVerticalWordmark";
import GallerySinglePart from "@/components/sections/gallery/GallerySinglePart";
import ProcessExplodedParts from "@/components/sections/features/ProcessExplodedParts";
import MetricsMechanicalHeart from "@/components/sections/metrics/MetricsMechanicalHeart";
import ProductPartsLedger from "@/components/sections/product/ProductPartsLedger";
import FeaturesCalloutWatch from "@/components/sections/features/FeaturesCalloutWatch";
import FaqTrackedRows from "@/components/sections/faq/FaqTrackedRows";
import TestimonialAxisCounter from "@/components/sections/testimonial/TestimonialAxisCounter";
import ContactAnchorDetails from "@/components/sections/contact/ContactAnchorDetails";
import ScrollToneBackdrop from "@/components/kit/ScrollToneBackdrop";
import ModelStage from "@/components/kit/ModelStage";
import LoaderRingProgress from "@/components/loaders/LoaderRingProgress";

export default function HomePage() {
  return (
    <>
      <ScrollToneBackdrop

      />

      <ModelStage
        src="https://storage.googleapis.com/webild/default/models/headphones-over-ear/model.b17a312a533f.glb"
        scale={1.5}
      />

      <LoaderRingProgress

      />

      <div id="hero" data-webild-section="HeroWordmarkDial" data-webild-section-id="HeroWordmarkDial-1" data-section="hero">
        <HeroWordmarkDial
          title="SONIC AV"
          modelPose={{}}
          colorLabel="Featured Audio"
          items={[
            {
              name: "Sony WH-1000XM5"
            },
            {
              name: "Home Theater"
            }
          ]}
          modelLabel="Craft"
          model="SONY HEADPHONES"
          introDelay={2.6}
          media="image"
          productImageSrc="data:image/webp;base64,UklGRooHAABXRUJQVlA4IH4HAABQLgCdASqEALQAPp1GnkmlpCMhK1IrELATiWkA08ilLWa/K1+fC7NO4N6YD9p9QD+Of130M87P59/q/YJ6Nf7l+xX+pB+/n1bt126n9gs677MlrfgCYCuGkwgS117sLzSoceOG/oxHb7NweAhCMOhXHFW/cpQZ00daML0A6u9+MRgWTNieRf+548i7J5I6Y4FsK93mox0RzNpAkglbrhNFNLCjIYmaYv2tADCj+xItVYpXx4hlmGn9hO7YOyhS7FbYJknpZRDgN7htahgjZDJQUi3+EsLJ4Bpb7HfKe75482U7YHuT/IoRt6ElAgWZkurH8VNm+1jqvO2MBcOr74liqa2VNgAE09d5AUOhNiBkvpB9/+gUq+eMSzWIsT7QNqvdSnAAeJDiXMbGe8gQGCN8veipASIdzdSMwRLXRcfSCcXDfuygM3ageULV+0g8pKjpdJXcMusO6sK1CjyTcGUWBPKkAIKu+bvwIRja6Ac/lE2jZi93iFUwNvQAAP76XgBiZ5DkSY//QyOuZNLdWQ8LMZMbZpEQMuW3qzuKr9AIhX7l374hHETYbB1ji4rk2CbFP9H/VPxjuYSOUFDz+kO3EqkAc4uE4nAZlHhk15eb60hwM7BgINiEH8v2AHilKgeX9a4AKWrq9dSUrWK/geCbxaiBrOz/glLFKwkOJO2UGns/WygHDBV+9jbUwJ3ISiVoeH5FWD/ytb2I9XZJWBTh/Pm719iRDqTxU2SIVGVihhn620Y131XWu+XYm4bwutuFBgmuuZi63FvxH9CQedP6/vap39rNmC+/d3kN7EHg3LFkJBtiuPoGKkR2mVQ8Ic4n6T/G08ZxKg7aTC+CuBV5IbwLwsldKmv4z+AX/ZrUnmmOkJG5cFjXoR4ZdEoe+ACoWSHGwcNc2LRN2qiF8njA9bFw+mJ63Zo1V6BLKjqao6ojAoO5p/G62rL4SBBVTil0nuDdHHwa0sRPt7o9ylNXl7DoLQknv4q5J8PC1VosJB+MXdXCkdSpbGZMCV+PCzS/e5xSpXA1+zHhLYFrUuSE48NCa0pbznuSqttCVTkrYrzMn6ks3DLGTtXQRz6L8T/CkyCO2RmSKuId8gx+zBIDgtYtzf/OB9g+sojXKrZ3yz1/yL58rkw3f0if++40fj5RXGj6dqV/nX7PV7HVkdAK0IASb/TLcocSK6uF/2ZSAcrA3aZSG8yBb9wn3HlsufTZW3ToiCdpBuJt8lCCd2YVwys8kIYZdZiP62GbUPM2aGwZze+PWRth75JjcSh/gkzfTBfD/kaGQRdngDO9BpqepaBqjbfUHMsfAi7ijXBwGsDsYheEAGlBW8J3wC1QQBZAnxADxP4zxn/iorZI0Swy0QxR8eIK8UAXrNVLNOAKyXxZoehPFiH5qtY9d2tWP8SVnHnGDeUf7fPwSG8U0"
          productImageAlt="Sony WH-1000XM5 wireless noise-canceling headphones"
        />
      </div>

      <div id="finishes" data-webild-section="FeaturesVerticalWordmark" data-webild-section-id="FeaturesVerticalWordmark-1" data-section="finishes">
        <FeaturesVerticalWordmark
          title="SONIC"
          items={[
            {
              title: "Whole-Home Audio",
              description: "Fill every room with crisp sound using centralized smartphone controls, customized for your daily listening routine."
            },
            {
              title: "4K Home Theater",
              description: "Clean 4K display mounts, concealed wiring, and tailored surround sound setups built directly into living spaces."
            },
            {
              title: "WiFi & Support",
              description: "Eliminate wireless dead zones with robust mesh networks, backed by direct local help and setup walkthroughs."
            }
          ]}
          model={{
            ry: 360
          }}
          media="model"
          productImageAlt="Modern Norfolk home living room with mounted television and audio speakers"
        />
      </div>

      <div id="profile" data-webild-section="GallerySinglePart" data-webild-section-id="GallerySinglePart-1" data-section="profile">
        <GallerySinglePart
          counter="01 / 07"
          title="Custom Theater"
          description="Custom 4K projection display paired with architectural surround sound built into a Norfolk living room."
          model={{
            ry: 360,
            rz: -90,
            rx: -108,
            radius: 4,
            scale: 2.1,
            y: -0.45,
            sm: {
              radius: 6,
              scale: 1.3,
              y: -0.3
            }
          }}
          media="model"
          productImageSrc="https://img.b2bpic.net/free-photo/garbage-table-with-empty-beer-drink-bottle-food-rubbish-placed-living-room_482257-10551.jpg"
          productImageAlt="Garbage table with empty beer drink bottle and food rubbish placed in living room"
        />
      </div>

      <div id="process" data-webild-section="ProcessExplodedParts" data-webild-section-id="ProcessExplodedParts-1" data-section="process" data-scene>
        <ProcessExplodedParts
          items={[
            {
              name: "In-Home Visit",
              part: "visit"
            },
            {
              name: "Custom Design",
              part: "design"
            },
            {
              name: "Equipment",
              part: "equipment"
            },
            {
              name: "Installation",
              part: "install"
            },
            {
              name: "Walkthrough",
              part: "walkthrough"
            }
          ]}
          model={[
            {
              at: 0.1,
              ry: 279,
              radius: 9
            },
            {
              ry: 279,
              radius: 6,
              explode: 1,
              sm: {
                radius: 10,
                spread: 0.6
              },
              at: 0.45
            },
            {
              ry: 285,
              radius: 6,
              explode: 1,
              sm: {
                radius: 10,
                spread: 0.6
              },
              at: 0.6
            }
          ]}
          media="image"
          productImageSrc="https://img.b2bpic.net/free-photo/elegant-grey-armchair-modern-living-room-moody-interior-design-with-textured-rug_169016-72699.jpg"
          productImageAlt="modern living room interior"
        />
      </div>

      <div id="metrics" data-webild-section="MetricsMechanicalHeart" data-webild-section-id="MetricsMechanicalHeart-1" data-section="metrics" data-scene>
        <MetricsMechanicalHeart
          titleMuted="AV"
          title="Craftsmanship"
          items={[
            {
              label: "Authorized Brands",
              value: "Direct access to top-tier audio visual equipment selected for performance and long-term value."
            },
            {
              label: "Hampton Roads",
              value: "Serving Norfolk and surrounding coastal communities with personalized residential AV solutions."
            }
          ]}
          counterFrom={50}
          counterTo={100}
          counterSuffix="+"
          tone="dark"
          model={[
            {
              ry: 342,
              rx: -36,
              radius: 6,
              scale: 0.65,
              explode: 0,
              sm: {
                y: -0.4
              }
            },
            {
              ry: 360,
              rx: -54,
              radius: 6,
              scale: 0.65,
              explode: 0,
              sm: {
                y: -0.4
              }
            }
          ]}
          media="image"
          productImageSrc="https://img.b2bpic.net/free-photo/man-changing-film-streaming-service_23-2149026043.jpg"
          productImageAlt="Man changing the film on streaming service"
        />
      </div>

      <div id="parts" data-webild-section="ProductPartsLedger" data-webild-section-id="ProductPartsLedger-1" data-section="parts">
        <ProductPartsLedger
          label="BRANDS"
          title="SPECS"
          items={[
            {
              title: "Sonos Audio",
              type: "Multi-Room",
              value: "Authorized"
            },
            {
              title: "Sony Displays",
              type: "4K HDR TV",
              value: "Authorized"
            },
            {
              title: "Sony ES Optics",
              type: "Projectors",
              value: "4K Laser"
            },
            {
              title: "Eero Mesh",
              type: "Networking",
              value: "Wi-Fi 6E"
            },
            {
              title: "Monitor Audio",
              type: "Loudspeakers",
              value: "Architect"
            },
            {
              title: "Savant Control",
              type: "Automation",
              value: "Smart Home"
            },
            {
              title: "Apple TV 4K",
              type: "Streaming",
              value: "4K HDR"
            },
            {
              title: "Bose Systems",
              type: "Architectural",
              value: "In-Wall"
            }
          ]}
          model={{
            rx: -15,
            ry: 380,
            scale: 0.75
          }}
          media="image"
          productImageSrc="https://img.b2bpic.net/free-photo/modern-home-interior-with-comfortable-sofa-window-generative-ai_188544-19459.jpg"
          productImageAlt="Modern home interior with comfortable sofa and window generative AI"
        />
      </div>

      <div id="details" data-webild-section="FeaturesCalloutWatch" data-webild-section-id="FeaturesCalloutWatch-1" data-section="details">
        <FeaturesCalloutWatch
          items={[
            {
              title: "Concealed Wiring",
              description: "All cables hidden inside walls for a clean, architectural look without visible clutter."
            },
            {
              title: "Precision Calibration",
              description: "Acoustic and display tuning optimized for your room's exact dimensions and seating."
            },
            {
              title: "Unified Control",
              description: "Manage your music, television, and network settings effortlessly from one intuitive device."
            }
          ]}
          model={{
            ry: 360,
            radius: 5.5,
            scale: 0.7,
            sm: {
              radius: 8,
              scale: 0.8
            }
          }}
          media="image"
          productImageSrc="https://img.b2bpic.net/free-photo/home-entranceway-with-furniture-modern-decor_23-2150832035.jpg"
          productImageAlt="Home entranceway with furniture and modern decor"
        />
      </div>

      <div id="faq" data-webild-section="FaqTrackedRows" data-webild-section-id="FaqTrackedRows-1" data-section="faq">
        <FaqTrackedRows
          title="Common Questions"
          items={[
            {
              question: "How does the free in-home consultation work?",
              answer: "We visit your home across Hampton Roads to evaluate your space, discuss your sound and viewing goals, and craft a tailored audio-visual recommendation at no charge."
            },
            {
              question: "Do you handle setup and clean installation?",
              answer: "Yes. We manage product ordering, delivery, concealed wiring, TV mounting, and precise speaker placement for a clean, craftsman-quality finish."
            },
            {
              question: "Can I control music in every room?",
              answer: "Yes. We install whole-home sound systems using Sonos and premium speakers, giving you simple smartphone control to stream music in any room."
            },
            {
              question: "How do you improve home WiFi coverage?",
              answer: "We deploy custom Eero mesh networks tailored to your home layout, eliminating dead zones so all your smart devices and 4K video stream reliably."
            },
            {
              question: "Do you offer post-installation instruction and support?",
              answer: "Always. After completing setup, we walk you through every feature and remain just a phone call away at 757-672-1792 whenever you have questions."
            }
          ]}
          model={{
            rx: -15,
            ry: 370,
            radius: 10,
            scale: 0.8,
            sm: {
              radius: 10,
              scale: 0.95
            }
          }}
          media="image"
        />
      </div>

      <div id="testimonials" data-webild-section="TestimonialAxisCounter" data-webild-section-id="TestimonialAxisCounter-1" data-section="testimonials">
        <TestimonialAxisCounter
          items={[
            {
              quote: "Tyler made our living room TV and sound setup completely painless to use every day.",
              name: "Andre Bennett",
              role: "Norfolk Homeowner"
            },
            {
              quote: "The whole-home WiFi fixed every dead spot in our three-story house instantly.",
              name: "Jessica Kelly",
              role: "Virginia Beach Resident"
            },
            {
              quote: "Honest equipment guidance without pushy sales tactics. Top quality craftsmanship.",
              name: "Luke Okafor",
              role: "Norfolk Homeowner"
            },
            {
              quote: "Our basement home theater sound is incredible. Clean work and great local service.",
              name: "Olivia Hayes",
              role: "Chesapeake Resident"
            }
          ]}
          model={{
            ry: 380,
            rx: -15,
            radius: 7,
            scale: 0.75,
            sm: {
              radius: 9
            }
          }}
          media="image"
        />
      </div>

      <div id="contact" data-webild-section="ContactAnchorDetails" data-webild-section-id="ContactAnchorDetails-1" data-section="contact">
        <ContactAnchorDetails
          title="Contact Us"
          model={{
            ry: 380,
            rx: -15,
            radius: 6,
            scale: 0.77
          }}
          media="image"
          details={[
            {
              label: "Address",
              value: "5216 Powhatan Ave, Norfolk, VA 23508"
            },
            {
              label: "Phone",
              value: "757-672-1792",
              href: "tel:757-672-1792"
            },
            {
              label: "Email",
              value: "tylerthomson@mac.com",
              href: "mailto:tylerthomson@mac.com"
            },
            {
              label: "Hours",
              value: "Mon - Fri: 8:00 AM - 6:00 PM"
            }
          ]}
          nameLabel="Name"
          emailLabel="Email"
          messageLabel="Message"
          submitText="Request Visit"
          successText="Thank you. We will contact you soon for your free consultation."
          sendingText="Sending..."
          errorText="Not sent, please try again"
        />
      </div>
    </>
  );
}
