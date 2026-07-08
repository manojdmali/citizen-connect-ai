import { createFileRoute } from "@tanstack/react-router";
import { useState, type ReactNode } from "react";
import { UserCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";
import { z } from "zod";

export const Route = createFileRoute("/profile")({
  head: () => ({
    meta: [
      { title: "My Profile — NEXTGEN CPGRAMS" },
      { name: "description", content: "View and update your citizen profile on the NEXTGEN CPGRAMS portal." },
    ],
  }),
  component: ProfilePage,
});

const LANGUAGES = [
  "English",
  "हिन्दी (Hindi)",
  "মराठी (Marathi)",
  "தமிழ் (Tamil)",
  "বাংলা (Bengali)",
  "తెలుగు (Telugu)",
  "ગુજરાતી (Gujarati)",
  "ಕನ್ನಡ (Kannada)",
  "മലയാളം (Malayalam)",
  "ਪੰਜਾਬੀ (Punjabi)",
];

const STATES = [
  "Andhra Pradesh","Assam","Bihar","Chhattisgarh","Delhi","Goa","Gujarat","Haryana","Himachal Pradesh","Jharkhand","Karnataka","Kerala","Madhya Pradesh","Maharashtra","Odisha","Punjab","Rajasthan","Tamil Nadu","Telangana","Uttar Pradesh","Uttarakhand","West Bengal",
];

const profileSchema = z.object({
  fullName: z.string().trim().min(2, "Enter your full name").max(80),
  email: z.string().trim().email("Invalid email address").max(120),
  mobile: z.string().trim().regex(/^\d{10}$/, "Mobile must be 10 digits"),
  language: z.string().min(1, "Select a language"),
  pincode: z.string().trim().regex(/^\d{6}$/, "PIN code must be 6 digits"),
  address: z.string().trim().min(5, "Enter your address").max(240),
  state: z.string().min(1, "Select your state"),
  city: z.string().trim().min(2, "Enter your city").max(80),
});

function ProfilePage() {
  const [values, setValues] = useState({
    fullName: "Manoj Mali",
    email: "manoj.mali@esds.co.in",
    mobile: "8888888888",
    language: "हिन्दी (Hindi)",
    pincode: "422012",
    address: "",
    state: "Maharashtra",
    city: "Nashik",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const set = (k: keyof typeof values) => (v: string) =>
    setValues((prev) => ({ ...prev, [k]: v }));

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = profileSchema.safeParse(values);
    if (!parsed.success) {
      const next: Record<string, string> = {};
      for (const issue of parsed.error.issues) next[issue.path[0] as string] = issue.message;
      setErrors(next);
      toast.error("Please fix the highlighted fields.");
      return;
    }
    setErrors({});
    toast.success("Profile updated successfully.");
  };

  return (
    <div className="min-h-[calc(100dvh-4rem)] bg-[oklch(0.985_0.01_290)] px-3 py-6 sm:px-6 md:py-10">
      <div className="mx-auto w-full max-w-6xl overflow-hidden rounded-2xl border border-border/70 bg-card shadow-sm">
        <header
          className="flex items-center gap-3 border-b px-5 py-4 md:px-8 md:py-5"
          style={{ background: "linear-gradient(90deg, oklch(0.95 0.06 300), oklch(0.97 0.03 290))" }}
        >
          <span className="grid h-10 w-10 place-items-center rounded-xl bg-primary/10 text-primary">
            <UserCircle2 className="h-5 w-5" />
          </span>
          <div>
            <h1 className="text-lg font-semibold text-primary md:text-xl">Profile Page</h1>
            <p className="text-[12px] text-muted-foreground">
              Keep your details up to date so departments can reach you.
            </p>
          </div>
        </header>

        <form onSubmit={onSubmit} className="grid gap-x-6 gap-y-5 px-5 py-6 md:grid-cols-2 md:px-8 md:py-8">
          <Field label="Full Name" required error={errors.fullName}>
            <Input value={values.fullName} onChange={(e) => set("fullName")(e.target.value)} placeholder="Full name" />
          </Field>
          <Field label="Email ID" required error={errors.email}>
            <Input type="email" value={values.email} onChange={(e) => set("email")(e.target.value)} placeholder="you@example.in" />
          </Field>

          <Field label="Mobile Number" required error={errors.mobile}>
            <Input inputMode="numeric" maxLength={10} value={values.mobile} onChange={(e) => set("mobile")(e.target.value.replace(/\D/g, ""))} placeholder="10-digit mobile" />
          </Field>
          <Field label="Language" required error={errors.language}>
            <Select value={values.language} onChange={(e) => set("language")(e.target.value)}>
              {LANGUAGES.map((l) => <option key={l}>{l}</option>)}
            </Select>
          </Field>

          <Field label="Pin Code" required error={errors.pincode}>
            <Input inputMode="numeric" maxLength={6} value={values.pincode} onChange={(e) => set("pincode")(e.target.value.replace(/\D/g, ""))} placeholder="6-digit PIN" />
          </Field>
          <Field label="Address" required error={errors.address}>
            <Input value={values.address} onChange={(e) => set("address")(e.target.value)} placeholder="House / Street / Locality" />
          </Field>

          <Field label="State" required error={errors.state}>
            <Select value={values.state} onChange={(e) => set("state")(e.target.value)}>
              {STATES.map((s) => <option key={s}>{s}</option>)}
            </Select>
          </Field>
          <Field label="City" required error={errors.city}>
            <Input value={values.city} onChange={(e) => set("city")(e.target.value)} placeholder="City" />
          </Field>

          <div className="md:col-span-2">
            <Button
              type="submit"
              className="rounded-md px-6 text-white shadow-md"
              style={{ background: "var(--gradient-brand)" }}
            >
              Submit
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}

function Field({ label, required, error, children }: { label: string; required?: boolean; error?: string; children: ReactNode }) {
  return (
    <div className="grid gap-1.5">
      <label className="text-[13px] font-medium text-foreground">
        {label}
        {required && <span className="ml-0.5 text-destructive">*</span>}
      </label>
      {children}
      {error && <p className="text-[11px] text-destructive">{error}</p>}
    </div>
  );
}

function Select(props: React.SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <select
      {...props}
      className="h-10 rounded-md border border-input bg-background px-3 text-sm shadow-sm focus:outline-none focus:ring-2 focus:ring-primary/30"
    />
  );
}