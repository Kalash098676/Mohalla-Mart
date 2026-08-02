import React from "react";
import { Package, CheckCircle2, Truck, Home as HomeIcon } from "lucide-react";
import { STATUS_STEPS } from "../../constants";

export function OrderStepper({ status }) {
  const idx = STATUS_STEPS.indexOf(status);
  const icons = [Package, CheckCircle2, Truck, HomeIcon];
  return (
    <div className="stepper">
      {STATUS_STEPS.map((step, i) => {
        const Icon = icons[i];
        const state = i < idx ? "done" : i === idx ? "active" : "todo";
        return (
          <div className={`step step-${state}`} key={step}>
            <div className="step-dot"><Icon size={14} /></div>
            <div className="step-label">{step}</div>
            {i < STATUS_STEPS.length - 1 && <div className="step-line" />}
          </div>
        );
      })}
    </div>
  );
}
