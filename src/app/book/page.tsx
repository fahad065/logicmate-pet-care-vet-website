import { Suspense } from "react";
import { BookingForm } from "./booking-form";

export const metadata = { title: "Book an appointment — Pawsley Pet Care" };

export default function BookPage() {
  return <Suspense fallback={null}><BookingForm /></Suspense>;
}
