"use client";

import { useRef, useState, type ReactNode } from "react";

import { submitLead, mintRef, waFallbackHref, type LeadValues } from "@/lib/lead-client";
import { HONEYPOT_FIELD, normalisePhone, normaliseInternationalPhone } from "@/lib/leads";
import { BUSINESS } from "@/lib/seo";
import { SOLUTIONS } from "@/lib/enterprise-solutions";
import type { EntFormSpec } from "@/lib/enterprise";

/**
 * The Ai Alerto enterprise and partner enquiry form (Dec 2026).
 *
 * ── Fields ──
 * The marketing playbook asks for name, company, business email, phone and
 * industry, with sites, cameras and current system optional; partners add
 * service area and business profile. Enterprise buyers expect to give a work
 * email and company, and the owner sells only to high-ticket customers, so
 * those four are required here. Everything else is optional and sits behind a
 * disclosure that stays in the DOM, so nothing typed is lost on a failed send.
 *
 * ── Where the extra answers go ──
 * Country, industry, role, sites, cameras, current system, business type and
 * service area have no ERP column. They travel in `context`, which the ERP
 * receives as "Project brief", starting with "Ai Alerto enterprise enquiry" or
 * "Ai Alerto partner application" so these leads can be routed to the owner
 * rather than to a dealer. `location` is left blank on purpose: it is the
 * dealer-routing key, and an enterprise enquiry is not a dealer lead.
 *
 * ── International numbers ──
 * `market: "global"` lets the server accept a number with a country code
 * (lib/leads.ts, normaliseInternationalPhone). Indian numbers are unchanged.
 */

const COUNTRIES = ["India", "United States", "United Arab Emirates", "United Kingdom", "Germany", "Other"] as const;
const INDUSTRIES = [
  "Manufacturing",
  "Logistics and warehousing",
  "Healthcare",
  "Commercial real estate, IT park or mall",
  "Data centre or critical infrastructure",
  "Retail chain",
  "Government or public sector",
  "Other",
] as const;
const ROLES = [
  "Security or facilities head",
  "Finance / CFO",
  "Operations or plant head",
  "IT / CIO",
  "EHS / safety",
  "Procurement",
  "Owner or director",
  "Other",
] as const;
const SITES = ["1 site", "2–10 sites", "11–50 sites", "51–100 sites", "More than 100 sites"] as const;
const CAMERAS = ["Under 50", "50–200", "201–1,000", "More than 1,000", "Not sure"] as const;
const BUSINESS_TYPES = [
  "CCTV installer",
  "ELV or security system integrator",
  "IT infrastructure reseller",
  "Distributor",
  "MEP or ELV consultant",
  "Facility-management company",
  "Other",
] as const;

type Status = "idle" | "sending" | "sent" | "error";

export default function EnterpriseLeadForm({ spec, cta }: { spec: EntFormSpec; cta: string }) {
  const partner = spec.variant === "partner";
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Record<string, ReactNode>>({});
  const [values, setValues] = useState<LeadValues | null>(null);
  const ref = useRef<string>(mintRef());
  const idp = `ent-${spec.formName}`;

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const d = new FormData(form);
    const get = (k: string) => String(d.get(k) ?? "").trim();

    const next: Record<string, ReactNode> = {};
    if (!get("name")) next.name = "Please enter your name.";
    if (!get("company")) next.company = "Please enter your company name.";
    if (!/^[^\s@]+@[^\s@.]+(\.[^\s@.]+)*\.[a-z]{2,}$/i.test(get("email"))) next.email = "Please enter a valid work email.";
    const phone = get("phone");
    if (!normalisePhone(phone) && !normaliseInternationalPhone(phone)) {
      next.phone = "Please enter a valid phone number. Outside India, start with your country code, for example +1 or +971.";
    }
    setErrors(next);
    const first = Object.keys(next)[0];
    if (first) {
      form.querySelector<HTMLInputElement>(`[name="${first}"]`)?.focus();
      return;
    }
    setStatus("sending");

    const interest = get("interest");
    const interestName = SOLUTIONS.find((s) => s.slug === interest)?.name;
    const sites = get("sites");
    const industry = get("industry");
    const brief = partner
      ? [
          "Ai Alerto partner application",
          `Country: ${get("country")}`,
          get("businessType") && `Business type: ${get("businessType")}`,
          get("serviceArea") && `Service area: ${get("serviceArea")}`,
        ]
      : [
          "Ai Alerto enterprise enquiry",
          interestName && `Interest: ${interestName}`,
          `Country: ${get("country")}`,
          industry && `Industry: ${industry}`,
          get("role") && `Role: ${get("role")}`,
          sites && `Sites: ${sites}`,
          get("cameraEstate") && `Cameras: ${get("cameraEstate")}`,
          get("currentSystem") && `Current system: ${get("currentSystem")}`,
        ];

    const payload: LeadValues = {
      phone,
      name: get("name"),
      company: get("company"),
      email: get("email"),
      // Dealer-routing key: deliberately blank, see the note above.
      location: "",
      protecting: partner
        ? ""
        : sites && sites !== "1 site"
          ? "Multiple sites"
          : industry === "Manufacturing" || industry === "Logistics and warehousing"
            ? "Factory / Warehouse"
            : "",
      cameras: "",
      requirement: get("requirement"),
      context: brief.filter(Boolean).join(" · "),
      honeypot: get(HONEYPOT_FIELD),
      market: "global",
    };
    setValues(payload);

    const outcome = await submitLead(payload, {
      ref: ref.current,
      cta,
      formName: spec.formName,
      leadType: partner ? "partner" : "enterprise",
      interest: interest || undefined,
    });

    if (outcome.kind === "done") {
      setStatus("sent");
      return;
    }
    if (outcome.kind === "fieldErrors") {
      setStatus("idle");
      setErrors({
        phone: outcome.fieldErrors.phone,
        email: outcome.fieldErrors.email,
      });
      form.querySelector<HTMLInputElement>('input[name="phone"]')?.focus();
      return;
    }
    setStatus("error");
  }

  if (status === "sent") {
    return (
      <div className="h-card ent-form" role="status" aria-live="polite">
        <h3>Thank you. Your {partner ? "application" : "request"} is received.</h3>
        <p className="h-body">
          Reference <strong>{ref.current.slice(0, 8).toUpperCase()}</strong>. Quote it if you call or email us.
        </p>
        <p className="h-body">
          {partner
            ? "Our partner team will review your business details and contact you to arrange a partner call and demo."
            : "Our enterprise team will review what you have told us and contact you to agree the next step."}{" "}
          You can also reach us at <a href={`mailto:${BUSINESS.email}`} className="underline">{BUSINESS.email}</a>.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={onSubmit}
      noValidate
      className="h-card ent-form"
      data-lead-form={spec.formName}
      aria-labelledby={`${idp}-title`}
    >
      <h3 id={`${idp}-title`}>{spec.heading}</h3>
      <div className="h-form">
        <Field idp={idp} label="Your name" name="name" autoComplete="name" required error={errors.name} />
        <Field idp={idp} label="Company" name="company" autoComplete="organization" required error={errors.company} />
        <Field idp={idp} label="Work email" name="email" type="email" inputMode="email" autoComplete="email" required error={errors.email} />
        <Field
          idp={idp}
          label="Phone"
          name="phone"
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          required
          error={errors.phone}
          placeholder="+91 or your country code"
        />
        <Select idp={idp} label="Country" name="country" defaultValue="India" options={COUNTRIES} />
        {partner ? (
          <Select idp={idp} label="Business type" name="businessType" placeholder="Choose one" options={BUSINESS_TYPES} />
        ) : (
          <Select idp={idp} label="Industry" name="industry" placeholder="Choose one" options={INDUSTRIES} />
        )}

        <details className="h-field h-field--wide h-more">
          <summary>{partner ? "Add business details (optional)" : "Add site details (optional): helps us come prepared"}</summary>
          <div className="h-form" style={{ marginTop: 16 }}>
            {partner ? (
              <Field idp={idp} label="Cities, states or countries you cover" name="serviceArea" wide />
            ) : (
              <>
                <div className="h-field">
                  <label htmlFor={`${idp}-interest`}>Solution of interest</label>
                  <select id={`${idp}-interest`} name="interest" defaultValue={spec.interest ?? ""}>
                    <option value="">Not sure yet</option>
                    {SOLUTIONS.map((s) => (
                      <option key={s.slug} value={s.slug}>
                        {s.name}
                        {s.status === "pilot" ? " (pilot)" : ""}
                      </option>
                    ))}
                  </select>
                </div>
                <Select idp={idp} label="Your role" name="role" placeholder="Choose one" options={ROLES} />
                <Select idp={idp} label="Number of sites" name="sites" placeholder="Choose one" options={SITES} />
                <Select idp={idp} label="Cameras across all sites" name="cameraEstate" placeholder="Choose one" options={CAMERAS} />
                <Field idp={idp} label="Current cameras, NVR or VMS" name="currentSystem" wide placeholder="For example: Hikvision NVRs at each site, Milestone at head office" />
              </>
            )}
            <div className="h-field h-field--wide">
              <label htmlFor={`${idp}-requirement`}>
                {partner ? "About your business" : "What do you want to solve?"}
              </label>
              <textarea
                id={`${idp}-requirement`}
                name="requirement"
                rows={4}
                placeholder={
                  partner
                    ? "For example: 12 engineers, we install CCTV for factories and hospitals across Punjab and Haryana."
                    : "For example: short shipments from two warehouses, and after-hours access to a stores area."
                }
              />
            </div>
          </div>
        </details>

        <input
          type="text"
          name={HONEYPOT_FIELD}
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
          style={{ position: "absolute", left: "-9999px", width: 1, height: 1 }}
        />
      </div>

      <div className="h-actions">
        <button type="submit" className="h-btn h-btn--primary" data-cta={cta} disabled={status === "sending"}>
          {status === "sending" ? "Sending…" : spec.submitLabel}
        </button>
      </div>

      {status === "error" && (
        <p className="h-note" role="alert">
          <strong style={{ color: "#a4341f" }}>That did not reach us.</strong> Nothing was lost: email{" "}
          <a href={`mailto:${BUSINESS.email}`} className="underline">
            {BUSINESS.email}
          </a>
          , send the same details on{" "}
          <a
            href={values ? waFallbackHref(values) : BUSINESS.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="underline"
            data-cta={`${cta}-wa-fallback`}
          >
            WhatsApp
          </a>{" "}
          or call{" "}
          <a href={`tel:${BUSINESS.phoneE164}`} className="underline">
            {BUSINESS.phone}
          </a>
          .
        </p>
      )}

      <p className="h-note">
        We use these details only to respond to your {partner ? "application" : "enquiry"} and follow it up. See our{" "}
        <a href="/privacy" className="underline">
          privacy policy
        </a>
        .
      </p>
    </form>
  );
}

function Field({
  idp,
  label,
  name,
  type = "text",
  required,
  error,
  wide,
  ...rest
}: {
  idp: string;
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  error?: ReactNode;
  wide?: boolean;
  autoComplete?: string;
  inputMode?: "tel" | "text" | "email";
  placeholder?: string;
}) {
  const id = `${idp}-${name}`;
  return (
    <div className={wide ? "h-field h-field--wide" : "h-field"}>
      <label htmlFor={id}>
        {label}
        {required && (
          <>
            {" "}
            <span className="h-req" aria-hidden="true">
              *
            </span>
            <span className="sr-only">(required)</span>
          </>
        )}
      </label>
      <input
        id={id}
        name={name}
        type={type}
        required={required}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${id}-error` : undefined}
        {...rest}
      />
      {error && (
        <span id={`${id}-error`} role="alert" className="h-note" style={{ color: "#a4341f" }}>
          {error}
        </span>
      )}
    </div>
  );
}

function Select({
  idp,
  label,
  name,
  placeholder,
  defaultValue = "",
  options,
}: {
  idp: string;
  label: string;
  name: string;
  placeholder?: string;
  defaultValue?: string;
  options: readonly string[];
}) {
  const id = `${idp}-${name}`;
  return (
    <div className="h-field">
      <label htmlFor={id}>{label}</label>
      <select id={id} name={name} defaultValue={defaultValue}>
        {placeholder !== undefined && <option value="">{placeholder}</option>}
        {options.map((o) => (
          <option key={o} value={o}>
            {o}
          </option>
        ))}
      </select>
    </div>
  );
}
