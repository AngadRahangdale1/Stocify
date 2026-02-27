import { useEffect, useState } from "react";
import API from "../api/axios";

function Settings() {
  const [formData, setFormData] = useState({
    name: "",
    username: "",
    email: "",
    address: "",
    photoUrl: "",
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");

  const readFileAsDataUrl = (file) =>
    new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onloadend = () => resolve(String(reader.result || ""));
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });

  const compressImage = (file) =>
    new Promise((resolve, reject) => {
      const img = new Image();
      const objectUrl = URL.createObjectURL(file);

      img.onload = () => {
        const maxSize = 600;
        const ratio = Math.min(maxSize / img.width, maxSize / img.height, 1);
        const width = Math.max(1, Math.round(img.width * ratio));
        const height = Math.max(1, Math.round(img.height * ratio));

        const canvas = document.createElement("canvas");
        canvas.width = width;
        canvas.height = height;

        const context = canvas.getContext("2d");
        if (!context) {
          URL.revokeObjectURL(objectUrl);
          reject(new Error("Image processing failed"));
          return;
        }

        context.drawImage(img, 0, 0, width, height);
        const compressed = canvas.toDataURL("image/jpeg", 0.75);
        URL.revokeObjectURL(objectUrl);
        resolve(compressed);
      };

      img.onerror = () => {
        URL.revokeObjectURL(objectUrl);
        reject(new Error("Invalid image file"));
      };

      img.src = objectUrl;
    });

  const handlePhotoFileChange = async (event) => {
    const file = event.target.files?.[0];
    if (!file) return;

    setMessage("");

    try {
      const maxBytes = 8 * 1024 * 1024;
      if (file.size > maxBytes) {
        setMessage("Image too large. Please choose an image smaller than 8MB.");
        return;
      }

      const imageData = file.size > 1024 * 1024 ? await compressImage(file) : await readFileAsDataUrl(file);
      setFormData((prev) => ({ ...prev, photoUrl: imageData }));
      setMessage("Image selected. Click Save Changes to update profile.");
    } catch {
      setMessage("Could not read selected image. Please try another file.");
    }
  };

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const { data } = await API.get("/auth/me");
        setFormData({
          name: data.name || "",
          username: data.username || "",
          email: data.email || "",
          address: data.address || "",
          photoUrl: data.photoUrl || "",
        });
      } catch (error) {
        setMessage(error.response?.data?.message || "Could not load profile settings");
      } finally {
        setLoading(false);
      }
    };

    fetchUser();
  }, []);

  const handleChange = (event) => {
    setFormData((prev) => ({ ...prev, [event.target.name]: event.target.value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSaving(true);
    setMessage("");

    try {
      const payload = {
        ...formData,
        username: formData.username.trim() || undefined,
        address: formData.address.trim() || "",
        photoUrl: formData.photoUrl || "",
      };

      const { data } = await API.put("/auth/me", payload);
      localStorage.setItem("user", JSON.stringify(data.user));
      window.dispatchEvent(new Event("user-updated"));
      setMessage("Profile updated successfully");
    } catch (error) {
      const errorMessage =
        error.response?.data?.message ||
        error.response?.data?.error ||
        error.message ||
        "Failed to update profile";
      console.error("Profile update failed:", error.response?.data || error);
      setMessage(errorMessage);
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return <div className="ui-panel p-6 text-neutral-300">Loading settings...</div>;
  }

  return (
    <div className="space-y-6">
      <section className="ui-panel shine-line card-3d p-6">
        <h2 className="text-2xl font-bold text-white">Settings</h2>
        <p className="mt-1 text-sm text-neutral-300">Update your profile, username, and photo.</p>
      </section>

      <section className="ui-panel card-3d p-6">
        <div className="mb-6 flex items-center gap-4">
          {formData.photoUrl ? (
            <img
              src={formData.photoUrl}
              alt="User profile"
              className="h-16 w-16 rounded-full border border-white/30 object-cover"
            />
          ) : (
            <div className="flex h-16 w-16 items-center justify-center rounded-full border border-white/30 bg-black text-xl font-semibold text-white">
              {(formData.name || "U").charAt(0).toUpperCase()}
            </div>
          )}
          <div>
            <p className="text-lg font-semibold text-white">{formData.name || "User"}</p>
            <p className="text-sm text-neutral-400">@{formData.username || "username"}</p>
          </div>
        </div>

        <div className="mb-4">
          <label className="mb-2 block text-sm font-medium text-slate-200">Upload Profile Image</label>
          <input
            type="file"
            accept="image/*"
            onChange={handlePhotoFileChange}
            className="block w-full rounded-lg border border-slate-400/40 bg-slate-800/40 px-3 py-2 text-sm text-slate-200 file:mr-3 file:rounded-md file:border-0 file:bg-blue-500 file:px-3 file:py-1.5 file:text-sm file:font-medium file:text-white hover:file:bg-blue-600"
          />
        </div>

        <form onSubmit={handleSubmit} className="grid gap-4 md:grid-cols-2">
          <input
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Name"
            className="rounded-lg border border-white/20 bg-black/50 px-3 py-2 text-sm text-white outline-none transition focus:border-white/50"
            required
          />
          <input
            name="username"
            value={formData.username}
            onChange={handleChange}
            placeholder="Username"
            className="rounded-lg border border-white/20 bg-black/50 px-3 py-2 text-sm text-white outline-none transition focus:border-white/50"
          />
          <input
            name="email"
            type="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Email"
            className="rounded-lg border border-white/20 bg-black/50 px-3 py-2 text-sm text-white outline-none transition focus:border-white/50"
            required
          />
          <input
            name="photoUrl"
            value={formData.photoUrl}
            onChange={handleChange}
            placeholder="Photo URL"
            className="rounded-lg border border-white/20 bg-black/50 px-3 py-2 text-sm text-white outline-none transition focus:border-white/50"
          />
          <input
            name="address"
            value={formData.address}
            onChange={handleChange}
            placeholder="Address"
            className="rounded-lg border border-white/20 bg-black/50 px-3 py-2 text-sm text-white outline-none transition focus:border-white/50 md:col-span-2"
          />

          <div className="md:col-span-2">
            <button
              type="submit"
              disabled={saving}
			  className="rounded-md border border-blue-500 bg-blue-500 px-4 py-2 text-sm font-medium text-white transition hover:bg-blue-600 disabled:cursor-not-allowed disabled:opacity-70"
            >
              {saving ? "Saving..." : "Save Changes"}
            </button>
          </div>
        </form>

        {message && <p className="mt-4 text-sm text-neutral-300">{message}</p>}
      </section>
    </div>
  );
}

export default Settings;
