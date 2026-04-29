import { useEffect, useState } from "react";
import type { Profile } from "../types/Profile";
import { getMyProfile, patchMyProfile } from "../api/profile";
import type { ProfileDto } from "../types/ProfileDto";

export default function ProfilePage() {
  const [profile, setProfile] = useState<Profile>({} as Profile);

  const [editMode, setEditMode] = useState(false);
  const [form, setForm] = useState<Profile>(profile);

  useEffect(() => {
    getMyProfile().then((data) => {
      setProfile(data);
    });
  }, []);

  const handleChange = (field: keyof Profile, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleSave = () => {
    patchMyProfile(form as ProfileDto).then(() => {
      setProfile(form);
      setEditMode(false);
    });
  };

  const handleCancel = () => {
    setForm(profile);
    setEditMode(false);
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2>Profile</h2>

        {!editMode ? (
          <>
            <Field label="First name" value={profile.firstName || "-"} />
            <Field label="Last name" value={profile.lastName || "-"} />
            <Field label="Patronymic" value={profile.patronymic || "-"} />
            <Field label="Phone" value={profile.phone || "-"} />

            <button style={button} onClick={() => setEditMode(true)}>
              Edit
            </button>
          </>
        ) : (
          <>
            <Input
              label="First name"
              value={form.firstName}
              onChange={(v) => handleChange("firstName", v)}
            />
            <Input
              label="Last name"
              value={form.lastName}
              onChange={(v) => handleChange("lastName", v)}
            />
            <Input
              label="Patronymic"
              value={form.patronymic || ""}
              onChange={(v) => handleChange("patronymic", v)}
            />
            <Input
              label="Phone"
              value={form.phone}
              onChange={(v) => handleChange("phone", v)}
            />

            <div style={{ display: "flex", gap: "8px", marginTop: "16px" }}>
              <button style={button} onClick={handleSave}>
                Save
              </button>
              <button style={secondaryButton} onClick={handleCancel}>
                Cancel
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

function Field({ label, value }: { label: string; value: string }) {
  return (
    <div style={field}>
      <span style={labelStyle}>{label}</span>
      <span>{value}</span>
    </div>
  );
}

function Input({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <div style={field}>
      <span style={labelStyle}>{label}</span>
      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        style={input}
      />
    </div>
  );
}

const styles = {
  container: {
    height: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  },
  card: {
    background: "var(--card)",
    padding: "32px",
    borderRadius: "16px",
    width: "400px",
    boxShadow: "0 0 40px rgba(124, 58, 237, 0.2)",
  },
};

const field = {
  display: "flex",
  flexDirection: "column" as const,
  marginTop: "12px",
};

const labelStyle = {
  fontSize: "12px",
  color: "var(--muted)",
  marginBottom: "4px",
};

const input = {
  padding: "10px",
  borderRadius: "8px",
  border: "1px solid var(--border)",
  background: "#111827",
  color: "white",
};

const button = {
  marginTop: "16px",
  padding: "12px",
  width: "100%",
  borderRadius: "8px",
  border: "none",
  background: "var(--primary)",
  color: "white",
  cursor: "pointer",
};

const secondaryButton = {
  ...button,
  background: "#2a2a40",
};