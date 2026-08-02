import React from "react";
import { Badge } from "./Badge";

export function StatusPill({ status }) {
  const tones = {
    Placed: "neutral",
    Confirmed: "info",
    "Out for Delivery": "accent",
    Delivered: "success",
    Rejected: "danger",
    Suspended: "danger",
    pending: "neutral",
    approved: "success",
    suspended: "danger",
    rejected: "danger",
  };
  return <Badge tone={tones[status] || "neutral"}>{status}</Badge>;
}
