import { useEffect, useState } from "react";
import API from "../api/axios";

function UserInfo() {
  const [user, setUser] = useState(() => {
    try {
      const cached = localStorage.getItem("user");
      return cached ? JSON.parse(cached) : null;
    } catch {
      return null;
    }
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchUser = async () => {
    setLoading(true);
    setError("");

    try {
      const { data } = await API.get("/auth/me");
      setUser(data);
      localStorage.setItem("user", JSON.stringify(data));
    } catch (err) {
      setError(err.response?.data?.message || "Could not load user info.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUser();
  }, []);

  if (loading && !user) {
    return (
      <div className="ui-panel p-6 text-sm text-neutral-300">
        Loading user info...
      </div>
    );
  }

  if (!user) {
    return (
      <div className="ui-panel border-dashed p-8 text-center text-neutral-300 space-y-3">
        <p>{error || "Could not load user info."}</p>
        <button
          onClick={fetchUser}
		  className="rounded-md border border-white bg-white px-4 py-2 text-sm font-medium text-black hover:bg-neutral-200"
        >
          Retry
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
    <section className="ui-panel shine-line card-3d p-6">
    <h2 className="text-2xl font-bold text-white">User Information</h2>
    <p className="mt-1 text-sm text-neutral-300">Your profile details are shown below.</p>
      </section>

    <section className="ui-panel card-3d p-6">
    <div className="mb-6 flex items-center gap-4 border-b border-white/10 pb-4">
      {user.photoUrl ? (
      <img
        src={user.photoUrl}
        alt="User profile"
        className="h-14 w-14 rounded-full border border-white/30 object-cover"
      />
      ) : (
      <div className="flex h-14 w-14 items-center justify-center rounded-full border border-white/30 bg-black text-xl font-semibold text-white">
        {(user.name || "U").charAt(0).toUpperCase()}
      </div>
      )}
          <div>
      <p className="text-lg font-semibold text-white">{user.name || "-"}</p>
      <p className="text-sm text-neutral-300">{user.username ? `@${user.username}` : user.email || "-"}</p>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
      <p className="text-sm text-neutral-400">Name</p>
      <p className="text-base font-medium text-white">{user.name || "-"}</p>
          </div>

          <div>
      <p className="text-sm text-neutral-400">Email</p>
      <p className="text-base font-medium text-white">{user.email || "-"}</p>
          </div>

          <div>
      <p className="text-sm text-neutral-400">Role</p>
      <p className="text-base font-medium text-white">{user.role || "-"}</p>
          </div>

          <div>
          <p className="text-sm text-neutral-400">Username</p>
          <p className="text-base font-medium text-white">{user.username || "-"}</p>
          </div>

          <div>
          <p className="text-sm text-neutral-400">Address</p>
          <p className="text-base font-medium text-white">{user.address || "-"}</p>
          </div>

          <div>
      <p className="text-sm text-neutral-400">Joined</p>
      <p className="text-base font-medium text-white">
              {user.createdAt ? new Date(user.createdAt).toLocaleDateString() : "-"}
            </p>
          </div>
        </div>

        {error && (
      <div className="mt-6 rounded-lg border border-white/20 bg-black/40 px-3 py-2 text-sm text-neutral-300">
            Showing cached data. {error}
          </div>
        )}

        <div className="mt-4">
          <button
            onClick={fetchUser}
      className="rounded-md border border-white bg-white px-4 py-2 text-sm font-medium text-black hover:bg-neutral-200"
          >
            Refresh Profile
          </button>
        </div>
      </section>
    </div>
  );
}

export default UserInfo;