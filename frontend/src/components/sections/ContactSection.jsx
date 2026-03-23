import { useState } from "react";
import toast from "react-hot-toast";
import SectionHeading from "../common/SectionHeading.jsx";
import { sendContactMessage } from "../../services/api.js";

const initialForm = { name: "", email: "", subject: "", message: "" };

function Field({ label, ...props }) {
  return (
    <label>
      <span className="mb-2 block text-sm font-medium text-slate-200">{label}</span>
      <input {...props} required className="w-full rounded-[1.5rem] border border-white/10 bg-slate-950/50 px-5 py-4 text-sm text-white outline-none transition focus:border-cyan-300" />
    </label>
  );
}

export default function ContactSection({ profile }) {
  const [form, setForm] = useState(initialForm);
  const [submitting, setSubmitting] = useState(false);
  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSubmitting(true);
    try {
      await sendContactMessage(form);
      toast.success("Message sent successfully.");
      setForm(initialForm);
    } catch (error) {
      toast.error(error.response?.data?.message || "Unable to send message right now.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-20">
      <div className="section-shell grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <SectionHeading eyebrow="Contact" title="A working contact form backed by validation, MongoDB storage, and optional email alerts." description="Make it easy for recruiters and clients to reach out with context that lands directly in the database." />
          <div className="glass-panel rounded-[2rem] p-6 text-sm text-slate-300"><p><span className="text-slate-500">Email:</span> {profile?.email}</p><p className="mt-3"><span className="text-slate-500">Phone:</span> {profile?.phone}</p><p className="mt-3"><span className="text-slate-500">Location:</span> {profile?.location}</p></div>
        </div>
        <form onSubmit={handleSubmit} className="glass-panel rounded-[2rem] p-6 sm:p-8">
          <div className="grid gap-5 sm:grid-cols-2"><Field label="Name" name="name" value={form.name} onChange={handleChange} /><Field label="Email" name="email" type="email" value={form.email} onChange={handleChange} /></div>
          <div className="mt-5"><Field label="Subject" name="subject" value={form.subject} onChange={handleChange} /></div>
          <div className="mt-5"><label className="mb-2 block text-sm font-medium text-slate-200">Message</label><textarea name="message" value={form.message} onChange={handleChange} rows="6" required className="w-full rounded-[1.5rem] border border-white/10 bg-slate-950/50 px-5 py-4 text-sm text-white outline-none transition focus:border-cyan-300" placeholder="Tell me about the role, product, or project." /></div>
          <button type="submit" disabled={submitting} className="mt-6 inline-flex rounded-full bg-gradient-to-r from-cyan-400 to-blue-500 px-6 py-3 font-semibold text-slate-950 transition hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-60">{submitting ? "Sending..." : "Send Message"}</button>
        </form>
      </div>
    </section>
  );
}
