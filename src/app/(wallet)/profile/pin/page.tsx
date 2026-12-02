import { ProfileForm } from "@/components/profile";

export const metadata = { title: "Ganti PIN" };

export default function Page() {
  return <ProfileForm kind="pin" />;
}
