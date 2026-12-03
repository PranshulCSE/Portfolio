import ProfileForm from "@/components/admin/ProfileForm";
import { dbConnect } from "@/lib/db";
import Profile from "@/models/Profile";

export const revalidate = 0;

async function getProfile() {
  await dbConnect();
  const profile = await Profile.findOne({}).lean();
  return profile ? JSON.parse(JSON.stringify(profile)) : null;
}

export default async function AdminProfilePage() {
  const profile = await getProfile();

  return (
    <div>
      <p className="eyebrow">// admin.profile()</p>
      <h1 className="mt-2 font-mono text-2xl font-bold text-ink">Profile</h1>
      <div className="mt-8">
        <ProfileForm initialData={profile} />
      </div>
    </div>
  );
}
