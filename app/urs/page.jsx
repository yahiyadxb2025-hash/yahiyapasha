import { redirect } from "next/navigation";

// The Urs page now lives at /75th-urs-shareef. Keep the old path working.
export default function UrsRedirect() {
  redirect("/75th-urs-shareef");
}
