"use client";

import { useState } from "react";
import { LearnerProfile } from "@/core/domain/puzzle";

interface OnboardingModalProps {
  profile: LearnerProfile;
  onComplete: (profile: LearnerProfile) => void;
}

const AGE_OPTIONS: Array<{ value: LearnerProfile["ageBand"]; label: string }> =
  [
    { value: "6-8", label: "6–8" },
    { value: "9-10", label: "9–10" },
    { value: "11-12", label: "11–12" },
  ];

export function OnboardingModal({
  profile,
  onComplete,
}: OnboardingModalProps) {
  const [name, setName] = useState(profile.name === "Explorer" ? "" : profile.name);
  const [ageBand, setAgeBand] = useState(profile.ageBand);
  const [avatar, setAvatar] = useState(profile.avatar);

  return (
    <div className="modal-scrim onboarding-scrim">
      <section
        className="onboarding-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="welcome-title"
      >
        <div className="onboarding-art" aria-hidden="true">
          <span className="onboarding-orbit orbit-a" />
          <span className="onboarding-orbit orbit-b" />
          <span className="onboarding-planet">🌎</span>
          <span className="onboarding-star star-a">✦</span>
          <span className="onboarding-star star-b">✧</span>
          <span className="onboarding-letter letter-a">A</span>
          <span className="onboarding-letter letter-b">W</span>
        </div>
        <div className="onboarding-content">
          <span className="eyebrow">Welcome to Word Trails</span>
          <h1 id="welcome-title">A little adventure for every word.</h1>
          <p>
            Set up a cozy learner profile. Nothing leaves this device, and you
            can change these choices any time in the grown-ups corner.
          </p>

          <label className="field-label" htmlFor="learner-name">
            What should we call you?
          </label>
          <input
            id="learner-name"
            className="text-input"
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder="Your first name"
            autoFocus
          />

          <span className="field-label">Pick a trail buddy</span>
          <div className="avatar-picker" role="radiogroup" aria-label="Trail buddy">
            {["🦊", "🦉", "🐼", "🐙", "🚀"].map((option) => (
              <button
                type="button"
                role="radio"
                aria-checked={avatar === option}
                className={avatar === option ? "is-selected" : ""}
                key={option}
                onClick={() => setAvatar(option)}
              >
                {option}
              </button>
            ))}
          </div>

          <span className="field-label">Choose your age trail</span>
          <div className="age-picker" role="radiogroup" aria-label="Age trail">
            {AGE_OPTIONS.map((option) => (
              <button
                type="button"
                role="radio"
                aria-checked={ageBand === option.value}
                className={ageBand === option.value ? "is-selected" : ""}
                key={option.value}
                onClick={() => setAgeBand(option.value)}
              >
                Ages {option.label}
              </button>
            ))}
          </div>

          <button
            type="button"
            className="primary-button onboarding-button"
            disabled={!name.trim()}
            onClick={() =>
              onComplete({ name: name.trim(), ageBand, avatar })
            }
          >
            Start my first trail <span>→</span>
          </button>
          <small className="privacy-note">Private by design · Offline after first load</small>
        </div>
      </section>
    </div>
  );
}
