import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Toaster } from "@/components/ui/sonner";
import { Textarea } from "@/components/ui/textarea";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  CalendarCheck,
  Facebook,
  Heart,
  Instagram,
  Leaf,
  Loader2,
  Mail,
  MapPin,
  Phone,
  Star,
  Twitter,
  UtensilsCrossed,
  Waves,
  Wifi,
} from "lucide-react";
import { motion } from "motion/react";
import { useRef, useState } from "react";
import { toast } from "sonner";
import type { Room, Testimonial } from "./backend.d";
import {
  useInitSeedData,
  useRooms,
  useSubmitBooking,
  useTestimonials,
} from "./hooks/useQueries";

const queryClient = new QueryClient();

const SOCIAL_LINKS = [
  { Icon: Instagram, label: "Instagram", href: "https://instagram.com" },
  { Icon: Facebook, label: "Facebook", href: "https://facebook.com" },
  { Icon: Twitter, label: "Twitter / X", href: "https://x.com" },
];

const QUICK_LINKS = [
  { label: "Our Stays", href: "#stays" },
  { label: "Experiences", href: "#experiences" },
  { label: "About Us", href: "#about" },
  { label: "Gallery", href: "#gallery" },
  { label: "Booking", href: "#booking" },
];

const FEATURE_TILES = [
  {
    icon: <Leaf className="w-8 h-8" />,
    title: "Nature-Inspired Stays",
    desc: "Each property is thoughtfully designed to blend seamlessly into its natural surroundings.",
    bg: "bg-primary text-white",
  },
  {
    icon: <Wifi className="w-8 h-8" />,
    title: "Modern Amenities",
    desc: "Fast WiFi, fully-equipped kitchens, and premium bedding ensure you never sacrifice comfort.",
    bg: "bg-terracotta text-white",
  },
  {
    icon: <MapPin className="w-8 h-8" />,
    title: "Local Experiences",
    desc: "Curated guides to hiking trails, artisan markets, and hidden culinary gems nearby.",
    bg: "bg-primary text-white",
  },
  {
    icon: <CalendarCheck className="w-8 h-8" />,
    title: "Seamless Booking",
    desc: "Instant confirmation, flexible cancellations, and a dedicated host from day one.",
    bg: "bg-terracotta text-white",
  },
];

const SAMPLE_ROOMS: Room[] = [
  {
    name: "Forest Retreat Suite",
    description:
      "Nestled among ancient pines, this suite offers a private deck with sweeping forest views, a stone fireplace, and handcrafted wooden furnishings.",
    pricePerNight: 195,
    rating: 4.9,
    amenities: ["WiFi", "Kitchen", "Hot Tub"],
    imageUrl:
      "https://images.unsplash.com/photo-1449158743715-0a90ebb6d2d8?w=800&auto=format&fit=crop",
    maxGuests: BigInt(3),
  },
  {
    name: "Lakeside Cabin",
    description:
      "Wake up to shimmering lake reflections from this charming cabin. Features a full kitchen, wraparound porch, and direct water access for kayaking.",
    pricePerNight: 165,
    rating: 4.8,
    amenities: ["WiFi", "Kitchen"],
    imageUrl:
      "https://images.unsplash.com/photo-1510798831971-661eb04b3739?w=800&auto=format&fit=crop",
    maxGuests: BigInt(4),
  },
  {
    name: "Treetop Hideaway",
    description:
      "Elevated among the treetops for true seclusion. Glass walls bring the forest inside while a hot tub under the stars makes evenings magical.",
    pricePerNight: 245,
    rating: 5.0,
    amenities: ["WiFi", "Hot Tub"],
    imageUrl:
      "https://images.unsplash.com/photo-1587061949409-02df41d5e562?w=800&auto=format&fit=crop",
    maxGuests: BigInt(2),
  },
];

const SAMPLE_TESTIMONIALS: Testimonial[] = [
  {
    guestName: "Sarah & Tom Mitchell",
    reviewText:
      "Our anniversary stay at Fernhaven was absolutely magical. The forest suite exceeded every expectation — morning coffee on the deck with birdsong is something we'll never forget.",
    rating: BigInt(5),
    avatarUrl:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&auto=format&fit=crop",
  },
  {
    guestName: "James Okafor",
    reviewText:
      "I came for a solo writing retreat and left with three chapters done and a fully recharged soul. The treetop hideaway is a masterpiece of design and nature integration.",
    rating: BigInt(5),
    avatarUrl:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&auto=format&fit=crop",
  },
  {
    guestName: "Elena Reyes",
    reviewText:
      "From the seamless booking to the warm welcome basket — every detail was thoughtful. We'll be back every year without question.",
    rating: BigInt(5),
    avatarUrl:
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&auto=format&fit=crop",
  },
  {
    guestName: "David & Priya Chen",
    reviewText:
      "The lakeside cabin was perfect for our family. Kids loved the kayaking, adults loved the privacy. Clean, cozy, and surrounded by pure nature.",
    rating: BigInt(4),
    avatarUrl:
      "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&auto=format&fit=crop",
  },
];

function renderStars(rating: number | bigint) {
  const r = typeof rating === "bigint" ? Number(rating) : rating;
  return Array.from({ length: 5 }).map((_, i) => (
    <Star
      // biome-ignore lint/suspicious/noArrayIndexKey: star position index is stable
      key={i}
      className={`w-4 h-4 ${i < Math.floor(r) ? "fill-gold text-gold" : "fill-none text-gold/40"}`}
    />
  ));
}

function getAmenityIcon(amenity: string) {
  if (amenity.toLowerCase().includes("wifi"))
    return <Wifi className="w-4 h-4" />;
  if (amenity.toLowerCase().includes("kitchen"))
    return <UtensilsCrossed className="w-4 h-4" />;
  if (
    amenity.toLowerCase().includes("hot") ||
    amenity.toLowerCase().includes("tub")
  )
    return <Waves className="w-4 h-4" />;
  return <Leaf className="w-4 h-4" />;
}

function AppContent() {
  useInitSeedData();
  const { data: rooms = [], isLoading: roomsLoading } = useRooms();
  const { data: testimonials = [], isLoading: testimonialsLoading } =
    useTestimonials();
  const { mutateAsync: submitBooking, isPending } = useSubmitBooking();

  const [testimonialPage, setTestimonialPage] = useState(0);
  const bookingRef = useRef<HTMLElement>(null);

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    checkInDate: "",
    checkOutDate: "",
    roomPreference: "",
    message: "",
  });

  const [heroCheckIn, setHeroCheckIn] = useState("");
  const [heroCheckOut, setHeroCheckOut] = useState("");
  const [heroGuests, setHeroGuests] = useState("2");

  const displayRooms = rooms.length > 0 ? rooms : SAMPLE_ROOMS;
  const displayTestimonials =
    testimonials.length > 0 ? testimonials : SAMPLE_TESTIMONIALS;
  const visibleTestimonialsDisplay = displayTestimonials.slice(
    testimonialPage * 2,
    testimonialPage * 2 + 2,
  );
  const totalPagesDisplay = Math.ceil(displayTestimonials.length / 2);

  const handleBookingSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.checkInDate || !form.checkOutDate) {
      toast.error("Please fill in all required fields.");
      return;
    }
    try {
      await submitBooking({
        name: form.name,
        email: form.email,
        phone: form.phone,
        checkInDate: form.checkInDate,
        checkOutDate: form.checkOutDate,
        roomPreference: form.roomPreference || "Any",
        message: form.message,
        guestsCount: BigInt(1),
      });
      toast.success("Booking request sent! We'll be in touch within 24 hours.");
      setForm({
        name: "",
        email: "",
        phone: "",
        checkInDate: "",
        checkOutDate: "",
        roomPreference: "",
        message: "",
      });
    } catch {
      toast.error("Something went wrong. Please try again.");
    }
  };

  const scrollToBooking = () => {
    bookingRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const year = new Date().getFullYear();
  const hostname =
    typeof window !== "undefined" ? window.location.hostname : "";

  return (
    <div className="min-h-screen">
      {/* ===== HEADER ===== */}
      <header
        className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-border shadow-xs"
        data-ocid="header.panel"
      >
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center">
              <Leaf className="w-4 h-4 text-white" />
            </div>
            <span className="font-display font-semibold text-sm tracking-[0.15em] uppercase text-forest">
              Fernhaven Homestay
            </span>
          </div>

          <nav
            className="hidden md:flex items-center gap-8"
            aria-label="Main navigation"
          >
            {["Stays", "Experiences", "Gallery", "About"].map((link) => (
              <a
                key={link}
                href={`#${link.toLowerCase()}`}
                className="text-sm font-medium text-foreground/70 hover:text-forest transition-colors"
                data-ocid={`nav.${link.toLowerCase()}.link`}
              >
                {link}
              </a>
            ))}
          </nav>

          <Button
            onClick={scrollToBooking}
            className="bg-primary hover:bg-primary-dark text-white text-sm font-semibold rounded-full px-6 transition-colors"
            data-ocid="header.book_now.button"
          >
            Book Now
          </Button>
        </div>
      </header>

      {/* ===== HERO ===== */}
      <section
        className="relative min-h-[92vh] flex flex-col justify-between overflow-hidden"
        aria-label="Hero"
        id="stays"
      >
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1449158743715-0a90ebb6d2d8?w=1600&auto=format&fit=crop"
            alt="Forest cabin at dawn"
            className="w-full h-full object-cover"
          />
          <div
            className="absolute inset-0"
            style={{ background: "rgba(0,0,0,0.45)" }}
          />
        </div>

        <div className="relative z-10 flex-1 flex items-center px-6 md:px-16 pt-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="max-w-2xl"
          >
            <p className="text-white/70 text-sm uppercase tracking-[0.25em] mb-4 font-body">
              Discover Your Perfect Escape
            </p>
            <h1 className="font-display text-5xl md:text-6xl text-white leading-tight mb-6 text-balance">
              Find Serenity
              <br />
              <em className="not-italic">in Nature's</em>
              <br />
              Embrace
            </h1>
            <p className="text-white/75 text-lg font-body max-w-md">
              Handpicked forest retreats, lakeside hideaways, and treehouse
              sanctuaries — crafted for the discerning traveller.
            </p>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="relative z-10 mx-6 md:mx-16 mb-10"
        >
          <div className="bg-white rounded-2xl shadow-elevated p-4 md:p-6 flex flex-col md:flex-row gap-4 items-end">
            <div className="flex-1">
              <label
                htmlFor="hero-checkin"
                className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-1"
              >
                Check-in
              </label>
              <Input
                id="hero-checkin"
                type="date"
                value={heroCheckIn}
                onChange={(e) => setHeroCheckIn(e.target.value)}
                className="border-border"
                data-ocid="hero.checkin.input"
              />
            </div>
            <div className="flex-1">
              <label
                htmlFor="hero-checkout"
                className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-1"
              >
                Check-out
              </label>
              <Input
                id="hero-checkout"
                type="date"
                value={heroCheckOut}
                onChange={(e) => setHeroCheckOut(e.target.value)}
                className="border-border"
                data-ocid="hero.checkout.input"
              />
            </div>
            <div className="flex-1">
              <label
                htmlFor="hero-guests"
                className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-1"
              >
                Guests
              </label>
              <Select value={heroGuests} onValueChange={setHeroGuests}>
                <SelectTrigger id="hero-guests" data-ocid="hero.guests.select">
                  <SelectValue placeholder="Guests" />
                </SelectTrigger>
                <SelectContent>
                  {["1", "2", "3", "4", "5+"].map((g) => (
                    <SelectItem key={g} value={g}>
                      {g} Guest{g !== "1" ? "s" : ""}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <Button
              onClick={scrollToBooking}
              className="bg-primary hover:bg-primary-dark text-white font-semibold px-8 py-2.5 rounded-xl shrink-0 w-full md:w-auto"
              data-ocid="hero.search_book.button"
            >
              Search &amp; Book
            </Button>
          </div>
        </motion.div>
      </section>

      {/* ===== FEATURED HOMESTAYS ===== */}
      <section
        className="py-24 px-6 bg-white"
        id="gallery"
        aria-label="Featured Homestays"
      >
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-14"
          >
            <p className="text-sm uppercase tracking-[0.2em] text-sage font-semibold mb-3">
              Curated Escapes
            </p>
            <h2 className="font-display text-4xl md:text-5xl text-forest">
              Featured Homestays
            </h2>
          </motion.div>

          {roomsLoading ? (
            <div
              className="flex justify-center py-16"
              data-ocid="rooms.loading_state"
            >
              <Loader2 className="w-8 h-8 animate-spin text-primary" />
            </div>
          ) : (
            <div
              className="grid grid-cols-1 md:grid-cols-3 gap-8"
              data-ocid="rooms.list"
            >
              {displayRooms.slice(0, 3).map((room, idx) => (
                <RoomCard
                  key={room.name}
                  room={room}
                  index={idx}
                  onBook={scrollToBooking}
                />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ===== VALUE PROPS ===== */}
      <section
        className="py-24 px-6 bg-background"
        id="experiences"
        aria-label="Value Propositions"
      >
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-14"
          >
            <h2 className="font-display text-4xl md:text-5xl text-forest uppercase tracking-wide">
              Your Home Away From Home
            </h2>
          </motion.div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {FEATURE_TILES.map((tile, idx) => (
              <motion.div
                key={tile.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
                className={`${tile.bg} rounded-2xl p-8 flex flex-col gap-4`}
              >
                <div className="opacity-90">{tile.icon}</div>
                <h3 className="font-display text-xl font-semibold">
                  {tile.title}
                </h3>
                <p className="text-sm opacity-80 leading-relaxed font-body">
                  {tile.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== GUEST STORIES ===== */}
      <section
        className="py-24 px-6 bg-white"
        id="about"
        aria-label="Guest Stories"
      >
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-14"
          >
            <p className="text-sm uppercase tracking-[0.2em] text-sage font-semibold mb-3">
              What Guests Say
            </p>
            <h2 className="font-display text-4xl md:text-5xl text-forest">
              Guest Stories
            </h2>
          </motion.div>

          {testimonialsLoading ? (
            <div
              className="flex justify-center py-16"
              data-ocid="testimonials.loading_state"
            >
              <Loader2 className="w-8 h-8 animate-spin text-primary" />
            </div>
          ) : (
            <>
              <div
                className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10"
                data-ocid="testimonials.list"
              >
                {visibleTestimonialsDisplay.map((t, idx) => (
                  <TestimonialCard
                    key={t.guestName}
                    testimonial={t}
                    index={idx}
                  />
                ))}
              </div>
              {totalPagesDisplay > 1 && (
                <div className="flex justify-center gap-2">
                  {Array.from({ length: totalPagesDisplay }).map((_, i) => (
                    <button
                      // biome-ignore lint/suspicious/noArrayIndexKey: pagination index is stable
                      key={i}
                      type="button"
                      onClick={() => setTestimonialPage(i)}
                      className={`w-2.5 h-2.5 rounded-full transition-all ${i === testimonialPage ? "bg-primary scale-125" : "bg-border"}`}
                      aria-label={`Page ${i + 1}`}
                    />
                  ))}
                </div>
              )}
            </>
          )}
        </div>
      </section>

      {/* ===== REQUEST A BOOKING ===== */}
      <section
        ref={bookingRef}
        className="py-24 px-6 bg-cream"
        aria-label="Request a Booking"
        id="booking"
      >
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <p className="text-sm uppercase tracking-[0.2em] text-sage font-semibold mb-3">
                Plan Your Stay
              </p>
              <h2 className="font-display text-4xl text-forest mb-8">
                Request a Booking
              </h2>

              <form
                onSubmit={handleBookingSubmit}
                className="space-y-4"
                data-ocid="booking.modal"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      className="block text-sm font-medium text-foreground mb-1.5"
                      htmlFor="b-name"
                    >
                      Name *
                    </label>
                    <Input
                      id="b-name"
                      value={form.name}
                      onChange={(e) =>
                        setForm((p) => ({ ...p, name: e.target.value }))
                      }
                      placeholder="Jane Smith"
                      required
                      data-ocid="booking.name.input"
                    />
                  </div>
                  <div>
                    <label
                      className="block text-sm font-medium text-foreground mb-1.5"
                      htmlFor="b-email"
                    >
                      Email *
                    </label>
                    <Input
                      id="b-email"
                      type="email"
                      value={form.email}
                      onChange={(e) =>
                        setForm((p) => ({ ...p, email: e.target.value }))
                      }
                      placeholder="jane@example.com"
                      required
                      data-ocid="booking.email.input"
                    />
                  </div>
                </div>

                <div>
                  <label
                    className="block text-sm font-medium text-foreground mb-1.5"
                    htmlFor="b-phone"
                  >
                    Phone
                  </label>
                  <Input
                    id="b-phone"
                    type="tel"
                    value={form.phone}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, phone: e.target.value }))
                    }
                    placeholder="+1 555 000 0000"
                    data-ocid="booking.phone.input"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      className="block text-sm font-medium text-foreground mb-1.5"
                      htmlFor="b-checkin"
                    >
                      Check-in *
                    </label>
                    <Input
                      id="b-checkin"
                      type="date"
                      value={form.checkInDate}
                      onChange={(e) =>
                        setForm((p) => ({ ...p, checkInDate: e.target.value }))
                      }
                      required
                      data-ocid="booking.checkin.input"
                    />
                  </div>
                  <div>
                    <label
                      className="block text-sm font-medium text-foreground mb-1.5"
                      htmlFor="b-checkout"
                    >
                      Check-out *
                    </label>
                    <Input
                      id="b-checkout"
                      type="date"
                      value={form.checkOutDate}
                      onChange={(e) =>
                        setForm((p) => ({ ...p, checkOutDate: e.target.value }))
                      }
                      required
                      data-ocid="booking.checkout.input"
                    />
                  </div>
                </div>

                <div>
                  <label
                    className="block text-sm font-medium text-foreground mb-1.5"
                    htmlFor="b-room"
                  >
                    Room Preference
                  </label>
                  <Select
                    value={form.roomPreference}
                    onValueChange={(v) =>
                      setForm((p) => ({ ...p, roomPreference: v }))
                    }
                  >
                    <SelectTrigger
                      id="b-room"
                      data-ocid="booking.room_preference.select"
                    >
                      <SelectValue placeholder="Any available room" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="any">Any available room</SelectItem>
                      <SelectItem value="Forest Retreat Suite">
                        Forest Retreat Suite
                      </SelectItem>
                      <SelectItem value="Lakeside Cabin">
                        Lakeside Cabin
                      </SelectItem>
                      <SelectItem value="Treetop Hideaway">
                        Treetop Hideaway
                      </SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <label
                    className="block text-sm font-medium text-foreground mb-1.5"
                    htmlFor="b-message"
                  >
                    Message
                  </label>
                  <Textarea
                    id="b-message"
                    value={form.message}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, message: e.target.value }))
                    }
                    placeholder="Tell us about your stay, special requests..."
                    rows={4}
                    data-ocid="booking.message.textarea"
                  />
                </div>

                <Button
                  type="submit"
                  disabled={isPending}
                  className="w-full bg-primary hover:bg-primary-dark text-white font-semibold py-3 rounded-xl text-base"
                  data-ocid="booking.submit.button"
                >
                  {isPending ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin mr-2" />{" "}
                      Sending...
                    </>
                  ) : (
                    "Submit Booking Request"
                  )}
                </Button>
              </form>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="hidden lg:block"
            >
              <div className="relative rounded-2xl overflow-hidden shadow-elevated aspect-[4/5]">
                <img
                  src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&auto=format&fit=crop"
                  alt="Cozy cabin interior"
                  className="w-full h-full object-cover"
                />
                <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/60 to-transparent">
                  <p className="text-white font-display text-xl">
                    Stay where the forest meets the sky.
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ===== FOOTER ===== */}
      <footer className="bg-forest-dark text-white py-16 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
            <div className="md:col-span-1">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center">
                  <Leaf className="w-4 h-4" />
                </div>
                <span className="font-display font-semibold text-sm tracking-[0.15em] uppercase">
                  Fernhaven
                </span>
              </div>
              <p className="text-white/60 text-sm leading-relaxed">
                Handpicked nature retreats for those who seek stillness, beauty,
                and genuine connection.
              </p>
              <div className="flex gap-3 mt-6">
                {SOCIAL_LINKS.map(({ Icon, label, href }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors"
                    data-ocid="footer.social.link"
                  >
                    <Icon className="w-4 h-4" />
                  </a>
                ))}
              </div>
            </div>

            <div>
              <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-white/50 mb-4">
                Quick Links
              </h4>
              <ul className="space-y-2.5">
                {QUICK_LINKS.map(({ label, href }) => (
                  <li key={label}>
                    <a
                      href={href}
                      className="text-sm text-white/70 hover:text-white transition-colors"
                      data-ocid="footer.quick_links.link"
                    >
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-white/50 mb-4">
                Contact
              </h4>
              <ul className="space-y-3">
                <li className="flex items-center gap-2 text-sm text-white/70">
                  <MapPin className="w-4 h-4 text-white/40 shrink-0" />
                  Blue Ridge Mountains, NC
                </li>
                <li className="flex items-center gap-2 text-sm text-white/70">
                  <Phone className="w-4 h-4 text-white/40 shrink-0" />
                  +1 (828) 555-0192
                </li>
                <li className="flex items-center gap-2 text-sm text-white/70">
                  <Mail className="w-4 h-4 text-white/40 shrink-0" />
                  hello@fernhaven.com
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-white/50 mb-4">
                Newsletter
              </h4>
              <p className="text-sm text-white/60 mb-4">
                Seasonal retreat picks and exclusive offers in your inbox.
              </p>
              <div className="flex gap-2">
                <Input
                  placeholder="Your email"
                  className="bg-white/10 border-white/20 text-white placeholder:text-white/40 text-sm"
                  data-ocid="footer.newsletter.input"
                />
                <Button
                  type="button"
                  size="sm"
                  className="bg-terracotta hover:bg-terracotta/90 text-white shrink-0"
                  data-ocid="footer.newsletter.button"
                >
                  Subscribe
                </Button>
              </div>
            </div>
          </div>

          <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-white/40 text-xs">
              © {year}. Built with{" "}
              <Heart className="w-3 h-3 inline fill-terracotta text-terracotta" />{" "}
              using{" "}
              <a
                href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(hostname)}`}
                className="underline hover:text-white/60 transition-colors"
                target="_blank"
                rel="noopener noreferrer"
              >
                caffeine.ai
              </a>
            </p>
            <p className="text-white/40 text-xs">
              All rights reserved. Fernhaven Homestay {year}.
            </p>
          </div>
        </div>
      </footer>

      <Toaster position="top-right" richColors />
    </div>
  );
}

function RoomCard({
  room,
  index,
  onBook,
}: {
  room: Room;
  index: number;
  onBook: () => void;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
      className="bg-white rounded-2xl overflow-hidden shadow-card hover:shadow-elevated transition-shadow"
      data-ocid={`rooms.item.${index + 1}`}
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          src={
            room.imageUrl ||
            "https://images.unsplash.com/photo-1449158743715-0a90ebb6d2d8?w=800&auto=format&fit=crop"
          }
          alt={room.name}
          className="w-full h-full object-cover transition-transform hover:scale-105 duration-500"
          loading="lazy"
        />
        <div className="absolute top-3 right-3 bg-white/95 backdrop-blur-sm rounded-full px-3 py-1 text-xs font-semibold text-forest">
          ${room.pricePerNight}
          <span className="text-muted-foreground font-normal">/night</span>
        </div>
      </div>
      <div className="p-5">
        <div className="flex items-start justify-between gap-2 mb-2">
          <h3 className="font-display text-lg text-forest font-semibold">
            {room.name}
          </h3>
          <div className="flex gap-0.5 shrink-0 mt-0.5">
            {renderStars(room.rating)}
          </div>
        </div>
        <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
          {room.description}
        </p>
        <div className="flex items-center gap-3 mb-5">
          {room.amenities.slice(0, 3).map((a) => (
            <span key={a} className="flex items-center gap-1 text-xs text-sage">
              {getAmenityIcon(a)}
              <span>{a}</span>
            </span>
          ))}
        </div>
        <Button
          onClick={onBook}
          variant="outline"
          className="w-full border-primary text-primary hover:bg-primary hover:text-white transition-colors rounded-xl"
          data-ocid={`rooms.view_details.button.${index + 1}`}
        >
          View Details
        </Button>
      </div>
    </motion.div>
  );
}

function TestimonialCard({
  testimonial,
  index,
}: {
  testimonial: Testimonial;
  index: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
      className="bg-background rounded-2xl p-8 shadow-card"
      data-ocid={`testimonials.item.${index + 1}`}
    >
      <div className="flex gap-1 mb-4">{renderStars(testimonial.rating)}</div>
      <p className="text-foreground/80 leading-relaxed mb-6 font-body italic">
        &ldquo;{testimonial.reviewText}&rdquo;
      </p>
      <div className="flex items-center gap-3">
        <img
          src={
            testimonial.avatarUrl ||
            "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&auto=format&fit=crop"
          }
          alt={testimonial.guestName}
          className="w-11 h-11 rounded-full object-cover"
        />
        <div>
          <p className="font-semibold text-sm text-forest">
            {testimonial.guestName}
          </p>
          <p className="text-xs text-muted-foreground">Verified Guest</p>
        </div>
      </div>
    </motion.div>
  );
}

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AppContent />
    </QueryClientProvider>
  );
}
