"use client";
import { useEffect, useState } from "react";

export type Member = {
  phone: string;
  name: string;
  city: string;
  foundingNo: number;
  joinedAt: string;
};
export type Enquiry = {
  id: string;
  name: string;
  phone: string;
  interest: string;
  budget: string;
  time: string;
  message: string;
  at: string;
};

const read = <T,>(key: string, fallback: T): T => {
  try {
    const v = localStorage.getItem(key);
    return v ? (JSON.parse(v) as T) : fallback;
  } catch {
    return fallback;
  }
};
const write = (key: string, v: unknown) => {
  try {
    localStorage.setItem(key, JSON.stringify(v));
  } catch {}
};

export function useHouse() {
  const [member, setMember] = useState<Member | null>(null);
  const [saved, setSaved] = useState<string[]>([]);
  const [enquiries, setEnquiries] = useState<Enquiry[]>([]);
  const [groups, setGroups] = useState<string[]>([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setMember(read<Member | null>("holr_member", null));
    setSaved(read<string[]>("holr_saved", []));
    setEnquiries(read<Enquiry[]>("holr_enquiries", []));
    setGroups(read<string[]>("holr_groups", []));
    setReady(true);
  }, []);

  const login = (m: Member) => {
    setMember(m);
    write("holr_member", m);
  };
  const logout = () => {
    setMember(null);
    try {
      localStorage.removeItem("holr_member");
    } catch {}
  };
  const toggleSaved = (id: string) => {
    setSaved((s) => {
      const next = s.includes(id) ? s.filter((x) => x !== id) : [...s, id];
      write("holr_saved", next);
      return next;
    });
  };
  const toggleGroup = (id: string) => {
    setGroups((g) => {
      const next = g.includes(id) ? g.filter((x) => x !== id) : [...g, id];
      write("holr_groups", next);
      return next;
    });
  };
  const addEnquiry = (e: Enquiry) => {
    setEnquiries((list) => {
      const next = [e, ...list];
      write("holr_enquiries", next);
      return next;
    });
  };
  return {
    ready,
    member,
    saved,
    enquiries,
    groups,
    login,
    logout,
    toggleSaved,
    toggleGroup,
    addEnquiry,
  };
}

/**
 * OTP service.
 * Demo mode (no provider configured): generates a code client-side and
 * returns it so the UI can show it in a clearly-labelled demo note.
 * Production: set NEXT_PUBLIC_OTP_PROVIDER and implement sendOtp() to call
 * your SMS provider (MSG91 / Twilio / etc.) via a server route, and
 * verifyOtp() to check server-side. Never expose provider keys client-side.
 */
export const OTP_DEMO = !process.env.NEXT_PUBLIC_OTP_PROVIDER;

export async function sendOtp(phone: string): Promise<{ demoCode?: string }> {
  if (OTP_DEMO) {
    const code = String(Math.floor(100000 + Math.random() * 900000));
    try {
      sessionStorage.setItem(`holr_otp_${phone}`, code);
    } catch {}
    return { demoCode: code };
  }
  const res = await fetch("/api/otp/send", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ phone }),
  });
  if (!res.ok) throw new Error("OTP send failed");
  return {};
}

export async function verifyOtp(phone: string, code: string): Promise<boolean> {
  if (OTP_DEMO) {
    try {
      return sessionStorage.getItem(`holr_otp_${phone}`) === code.trim();
    } catch {
      return false;
    }
  }
  const res = await fetch("/api/otp/verify", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ phone, code }),
  });
  return res.ok;
}
