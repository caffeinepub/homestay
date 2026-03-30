import Iter "mo:core/Iter";
import Map "mo:core/Map";
import Array "mo:core/Array";
import Time "mo:core/Time";
import Runtime "mo:core/Runtime";
import Text "mo:core/Text";
import Order "mo:core/Order";

actor {
  // Room Types & Logic
  type Room = {
    name : Text;
    description : Text;
    pricePerNight : Float;
    maxGuests : Nat;
    amenities : [Text];
    imageUrl : Text;
    rating : Float;
  };

  module Room {
    public func compare(room1 : Room, room2 : Room) : Order.Order {
      Text.compare(room1.name, room2.name);
    };
  };

  // Testimonial Types & Logic
  type Testimonial = {
    guestName : Text;
    reviewText : Text;
    rating : Nat;
    avatarUrl : Text;
  };

  // Booking Inquiry Types & Logic
  type BookingInquiry = {
    name : Text;
    email : Text;
    phone : Text;
    checkInDate : Text;
    checkOutDate : Text;
    guestsCount : Nat;
    roomPreference : Text;
    message : Text;
    timestamp : Int;
  };

  // Storage
  let rooms = Map.empty<Text, Room>();
  let testimonials = Map.empty<Nat, Testimonial>();
  let bookingInquiries = Map.empty<Nat, BookingInquiry>();
  var nextTestimonialId = 0;
  var nextBookingId = 0;

  // Initialize with sample data
  public shared ({ caller }) func initializeSeedData() : async () {
    if (rooms.isEmpty()) {
      // Sample Rooms
      let sampleRooms : [Room] = [
        {
          name = "Cozy Cottage";
          description = "A charming cottage in the countryside.";
          pricePerNight = 120.0;
          maxGuests = 4;
          amenities = ["WiFi", "Fireplace", "Breakfast included"];
          imageUrl = "https://example.com/images/cottage.jpg";
          rating = 4.8;
        },
        {
          name = "Beachside Bungalow";
          description = "Relax by the beach in this beautiful bungalow.";
          pricePerNight = 200.0;
          maxGuests = 6;
          amenities = ["Ocean view", "Pool", "Barbecue area"];
          imageUrl = "https://example.com/images/bungalow.jpg";
          rating = 4.9;
        },
        {
          name = "Mountain Retreat";
          description = "A peaceful retreat in the mountains.";
          pricePerNight = 150.0;
          maxGuests = 5;
          amenities = ["Hiking trails", "Hot tub", "Free parking"];
          imageUrl = "https://example.com/images/retreat.jpg";
          rating = 4.7;
        },
      ];
      for (room in sampleRooms.values()) {
        rooms.add(room.name, room);
      };

      // Sample Testimonials
      let sampleTestimonials : [Testimonial] = [
        {
          guestName = "Alice Johnson";
          reviewText = "Had an amazing stay! The cottage was lovely.";
          rating = 5;
          avatarUrl = "https://example.com/avatars/alice.jpg";
        },
        {
          guestName = "Bob Smith";
          reviewText = "Beautiful views and great amenities!";
          rating = 4;
          avatarUrl = "https://example.com/avatars/bob.jpg";
        },
      ];

      for (testimonial in sampleTestimonials.values()) {
        testimonials.add(nextTestimonialId, testimonial);
        nextTestimonialId += 1;
      };
    };
  };

  // Room listing functions
  public query ({ caller }) func getRooms() : async [Room] {
    rooms.values().toArray().sort();
  };

  public query ({ caller }) func getRoom(name : Text) : async Room {
    switch (rooms.get(name)) {
      case (null) { Runtime.trap("Room not found") };
      case (?room) { room };
    };
  };

  // Testimonial functions
  public shared ({ caller }) func addTestimonial(testimonial : Testimonial) : async Nat {
    testimonials.add(nextTestimonialId, testimonial);
    let id = nextTestimonialId;
    nextTestimonialId += 1;
    id;
  };

  public query ({ caller }) func getTestimonials() : async [Testimonial] {
    testimonials.values().toArray();
  };

  // Booking inquiry functions
  public type BookingInquiryInput = {
    name : Text;
    email : Text;
    phone : Text;
    checkInDate : Text;
    checkOutDate : Text;
    guestsCount : Nat;
    roomPreference : Text;
    message : Text;
  };

  public shared ({ caller }) func submitBookingInquiry(inquiry : BookingInquiryInput) : async Nat {
    let booking : BookingInquiry = {
      inquiry with
      timestamp = Time.now();
    };
    bookingInquiries.add(nextBookingId, booking);
    let id = nextBookingId;
    nextBookingId += 1;
    id;
  };

  public query ({ caller }) func getBookingInquiries() : async [BookingInquiry] {
    bookingInquiries.values().toArray();
  };
};
