import { auth } from "@/lib/auth";
import { ProfileForm } from "@/components/dashboard/profile-form";

export default async function ProfilePage() {
  const session = await auth();

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-foreground">Profile</h1>
      <p className="text-muted-foreground">
        Manage your account details and preferences.
      </p>

      <ProfileForm
        name={session?.user?.name || ""}
        email={session?.user?.email || ""}
      />
    </div>
  );
}
