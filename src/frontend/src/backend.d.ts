import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface BookingInquiry {
    name: string;
    guestsCount: bigint;
    checkInDate: string;
    email: string;
    message: string;
    timestamp: bigint;
    checkOutDate: string;
    phone: string;
    roomPreference: string;
}
export interface Room {
    pricePerNight: number;
    name: string;
    description: string;
    amenities: Array<string>;
    imageUrl: string;
    rating: number;
    maxGuests: bigint;
}
export interface BookingInquiryInput {
    name: string;
    guestsCount: bigint;
    checkInDate: string;
    email: string;
    message: string;
    checkOutDate: string;
    phone: string;
    roomPreference: string;
}
export interface Testimonial {
    reviewText: string;
    guestName: string;
    avatarUrl: string;
    rating: bigint;
}
export interface backendInterface {
    addTestimonial(testimonial: Testimonial): Promise<bigint>;
    getBookingInquiries(): Promise<Array<BookingInquiry>>;
    getRoom(name: string): Promise<Room>;
    getRooms(): Promise<Array<Room>>;
    getTestimonials(): Promise<Array<Testimonial>>;
    initializeSeedData(): Promise<void>;
    submitBookingInquiry(inquiry: BookingInquiryInput): Promise<bigint>;
}
