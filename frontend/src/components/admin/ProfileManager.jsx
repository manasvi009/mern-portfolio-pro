import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { updateProfile, uploadFile } from "../../services/api.js";

const arrayToText = (value) => JSON.stringify(value || [], null, 2);
const objectToText = (value) => JSON.stringify(value || {}, null, 2);

export default function ProfileManager({ profile, refresh }) {
  const [form, setForm] = useState({});
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    setForm({
      developerName: profile?.developerName || "",
      title: profile?.title || "",
      tagline: profile?.tagline || "",
      heroDescription: profile?.heroDescription || "",
      about: profile?.about || "",
      careerGoal: profile?.careerGoal || "",
      location: profile?.location || "",
      email: profile?.email || "",
      phone: profile?.phone || "",
      avatarUrl: profile?.avatarUrl || "",
      yearsExperience: profile?.yearsExperience || "",
      clientsServed: profile?.clientsServed || "",
      projectCount: profile?.projectCount || "",
      education: arrayToText(profile?.education),
      highlights: arrayToText(profile?.highlights),
      socials: arrayToText(profile?.socials),
      services: arrayToText(profile?.services),
      currentlyLearning: arrayToText(profile?.currentlyLearning),
      achievementCounters: arrayToText(profile?.achievementCounters),
      githubStats: objectToText(profile?.githubStats),
      codingProfiles: arrayToText(profile?.codingProfiles),
      resumeTitle: profile?.resume?.title || "",
      resumeFileUrl: profile?.resume?.fileUrl || "",
      resumePreviewImage: profile?.resume?.previewImage || "",
      resumeUpdatedAtLabel: profile?.resume?.updatedAtLabel || "",
    });
  }, [profile]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  };

  const handleUpload = async (field, folder, file) => {
    try {
      const uploaded = await uploadFile(folder, file);
      setForm((current) => ({ ...current, [field]: uploaded.fileUrl }));
      toast.success("File uploaded");
    } catch (error) {
      toast.error(error.response?.data?.message || "Upload failed");
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSaving(true);
    try {
      await updateProfile({
        developerName: form.developerName,
        title: form.title,
        tagline: form.tagline,
        heroDescription: form.heroDescription,
        about: form.about,
        careerGoal: form.careerGoal,
        location: form.location,
        email: form.email,
        phone: form.phone,
        avatarUrl: form.avatarUrl,
        yearsExperience: form.yearsExperience,
        clientsServed: form.clientsServed,
        projectCount: form.projectCount,
        education: JSON.parse(form.education || "[]"),
        highlights: JSON.parse(form.highlights || "[]"),
        socials: JSON.parse(form.socials || "[]"),
        services: JSON.parse(form.services || "[]"),
        currentlyLearning: JSON.parse(form.currentlyLearning || "[]"),
        achievementCounters: JSON.parse(form.achievementCounters || "[]"),
        githubStats: JSON.parse(form.githubStats || "{}"),
        codingProfiles: JSON.parse(form.codingProfiles || "[]"),
        resume: {
          title: form.resumeTitle,
          fileUrl: form.resumeFileUrl,
          previewImage: form.resumePreviewImage,
          updatedAtLabel: form.resumeUpdatedAtLabel,
        },
      });
      toast.success("Profile updated");
      refresh();
    } catch (error) {
      toast.error(error.response?.data?.message || "Profile update failed. Check JSON fields.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="rounded-[2rem] border border-white/10 bg-slate-900/60 p-6">
      <div className="mb-6"><p className="text-xs uppercase tracking-[0.3em] text-cyan-300">Profile CMS</p><h2 className="mt-2 font-display text-2xl font-semibold text-white">Personal info, social links, services, resume, stats, and learning data</h2></div>
      <div className="grid gap-4 md:grid-cols-2">
        {[["developerName", "Developer Name"],["title", "Title"],["tagline", "Tagline"],["location", "Location"],["email", "Email"],["phone", "Phone"],["avatarUrl", "Avatar URL"],["yearsExperience", "Years Experience"],["clientsServed", "Clients Served"],["projectCount", "Project Count"],["resumeTitle", "Resume Title"],["resumeFileUrl", "Resume File URL"],["resumePreviewImage", "Resume Preview Image URL"],["resumeUpdatedAtLabel", "Resume Updated Label"]].map(([name, label]) => <label key={name}><span className="mb-2 block text-sm font-medium text-slate-200">{label}</span><input name={name} value={form[name] || ""} onChange={handleChange} className="w-full rounded-[1.25rem] border border-white/10 bg-slate-950/60 px-4 py-3 text-sm text-white outline-none" />{(name === "avatarUrl" || name === "resumeFileUrl" || name === "resumePreviewImage") ? <input type="file" onChange={(event) => { const file = event.target.files?.[0]; if (!file) return; const folder = name === "resumeFileUrl" ? "resumes" : name === "avatarUrl" ? "profiles" : "certificates"; handleUpload(name, folder, file); }} className="mt-2 block w-full text-xs text-slate-400" /> : null}</label>)}
        {[["heroDescription", "Hero Description"],["about", "About"],["careerGoal", "Career Goal"],["education", "Education (JSON array)"],["highlights", "Highlights (JSON array)"],["socials", "Social Links (JSON array)"],["services", "Services (JSON array)"],["currentlyLearning", "Currently Learning (JSON array)"],["achievementCounters", "Achievement Counters (JSON array)"],["githubStats", "GitHub Stats (JSON object)"],["codingProfiles", "Coding Profiles (JSON array)"]].map(([name, label]) => <label key={name} className="md:col-span-2"><span className="mb-2 block text-sm font-medium text-slate-200">{label}</span><textarea name={name} value={form[name] || ""} onChange={handleChange} rows="4" className="w-full rounded-[1.25rem] border border-white/10 bg-slate-950/60 px-4 py-3 text-sm text-white outline-none" /></label>)}
      </div>
      <button type="submit" disabled={saving} className="mt-6 rounded-full bg-gradient-to-r from-cyan-400 to-blue-500 px-6 py-3 font-semibold text-slate-950 disabled:opacity-50">{saving ? "Saving..." : "Save Profile"}</button>
    </form>
  );
}
