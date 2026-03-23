import { useMemo, useState } from "react";
import toast from "react-hot-toast";
import { collectionConfig } from "../../utils/adminConfig.js";
import { createItem, deleteItem, updateItem, uploadFile } from "../../services/api.js";

const parseValue = (field, value) => {
  if (field.type === "number") return Number(value || 0);
  if (field.type === "checkbox") return Boolean(value);
  if (field.name === "techStack" || field.name === "metrics") return value.split(",").map((item) => item.trim()).filter(Boolean);
  return value;
};

const serializeItem = (item, fields) => fields.reduce((acc, field) => {
  const value = item?.[field.name];
  acc[field.name] = Array.isArray(value) ? value.join(", ") : value ?? (field.type === "checkbox" ? false : "");
  return acc;
}, {});

export default function CollectionManager({ collection, items, refresh }) {
  const config = collectionConfig[collection];
  const emptyState = useMemo(() => serializeItem({}, config.fields), [config.fields]);
  const [form, setForm] = useState(emptyState);
  const [editingId, setEditingId] = useState("");
  const [saving, setSaving] = useState(false);
  const reset = () => { setEditingId(""); setForm(emptyState); };
  const handleChange = (event) => {
    const { name, value, checked, type } = event.target;
    setForm((current) => ({ ...current, [name]: type === "checkbox" ? checked : value }));
  };
  const handleUpload = async (fieldName, folder, file) => {
    try {
      const uploaded = await uploadFile(folder, file);
      setForm((current) => ({ ...current, [fieldName]: uploaded.fileUrl }));
      toast.success("File uploaded");
    } catch (error) {
      toast.error(error.response?.data?.message || "Upload failed");
    }
  };
  const handleSubmit = async (event) => {
    event.preventDefault();
    setSaving(true);
    const payload = config.fields.reduce((acc, field) => {
      acc[field.name] = parseValue(field, form[field.name]);
      return acc;
    }, {});
    try {
      if (editingId) await updateItem(collection, editingId, payload);
      else await createItem(collection, payload);
      toast.success(`${config.title.slice(0, -1)} saved`);
      reset();
      refresh();
    } catch (error) {
      toast.error(error.response?.data?.message || "Save failed");
    } finally {
      setSaving(false);
    }
  };
  const startEdit = (item) => { setEditingId(item._id); setForm(serializeItem(item, config.fields)); };
  const handleDelete = async (id) => {
    try {
      await deleteItem(collection, id);
      toast.success("Deleted successfully");
      if (editingId === id) reset();
      refresh();
    } catch (error) {
      toast.error(error.response?.data?.message || "Delete failed");
    }
  };

  return (
    <div className="grid gap-6 xl:grid-cols-[0.95fr_1.05fr]">
      <div className="rounded-[2rem] border border-white/10 bg-slate-900/60 p-6">
        <div className="mb-5 flex items-center justify-between"><h2 className="font-display text-2xl font-semibold text-white">{config.title}</h2>{editingId ? <button onClick={reset} className="text-sm text-cyan-300">Clear</button> : null}</div>
        <div className="space-y-4">{items.map((item) => <div key={item._id} className="rounded-2xl border border-white/10 bg-white/5 p-4"><div className="flex items-start justify-between gap-4"><div><p className="font-semibold text-white">{item.title || item.name}</p><p className="mt-1 text-sm text-slate-400">{item.category || item.provider || item.organization || item.type}</p></div><div className="flex gap-3 text-sm"><button onClick={() => startEdit(item)} className="text-cyan-300">Edit</button><button onClick={() => handleDelete(item._id)} className="text-rose-300">Delete</button></div></div></div>)}</div>
      </div>
      <form onSubmit={handleSubmit} className="rounded-[2rem] border border-white/10 bg-slate-900/60 p-6">
        <div className="mb-5 flex items-center justify-between"><h2 className="font-display text-2xl font-semibold text-white">{editingId ? `Edit ${config.title.slice(0, -1)}` : `Add ${config.title.slice(0, -1)}`}</h2><span className="text-sm text-slate-500">Admin CRUD</span></div>
        <div className="grid gap-4 md:grid-cols-2">
          {config.fields.map((field) => <label key={field.name} className={field.type === "textarea" ? "md:col-span-2" : ""}><span className="mb-2 block text-sm font-medium text-slate-200">{field.label}</span>{field.type === "textarea" ? <textarea name={field.name} value={form[field.name]} onChange={handleChange} rows="4" className="w-full rounded-[1.25rem] border border-white/10 bg-slate-950/60 px-4 py-3 text-sm text-white outline-none" /> : field.type === "checkbox" ? <input type="checkbox" name={field.name} checked={Boolean(form[field.name])} onChange={handleChange} className="h-5 w-5 rounded border-white/10 bg-slate-950/60" /> : <input type={field.type === "number" ? "number" : "text"} name={field.name} value={form[field.name]} onChange={handleChange} className="w-full rounded-[1.25rem] border border-white/10 bg-slate-950/60 px-4 py-3 text-sm text-white outline-none" />}{field.type === "fileUrl" ? <input type="file" onChange={(event) => event.target.files?.[0] && handleUpload(field.name, config.folder, event.target.files[0])} className="mt-2 block w-full text-xs text-slate-400" /> : null}</label>)}
        </div>
        <button type="submit" disabled={saving} className="mt-6 rounded-full bg-gradient-to-r from-cyan-400 to-blue-500 px-6 py-3 font-semibold text-slate-950 disabled:opacity-50">{saving ? "Saving..." : editingId ? "Update" : "Create"}</button>
      </form>
    </div>
  );
}
