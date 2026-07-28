"use client";

import { FormEvent, useState } from "react";
import {
  AccessibilitySettings,
  LearnerProfile,
  LearnerProgress,
} from "@/core/domain/puzzle";
import { Icon } from "@/shared/components/Icon";

interface ParentHubProps {
  profile: LearnerProfile;
  progress: LearnerProgress;
  settings: AccessibilitySettings;
  parentPin: string;
  onSettingsChange: (settings: AccessibilitySettings) => void;
  onPinChange: (pin: string) => void;
}

export function ParentHub({
  profile,
  progress,
  settings,
  parentPin,
  onSettingsChange,
  onPinChange,
}: ParentHubProps) {
  const [pin, setPin] = useState("");
  const [unlocked, setUnlocked] = useState(false);
  const [pinError, setPinError] = useState("");
  const [newPin, setNewPin] = useState(parentPin);
  const [saved, setSaved] = useState(false);

  const submitPin = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (pin === parentPin) {
      setUnlocked(true);
      setPinError("");
    } else {
      setPinError("That PIN did not match. Try again.");
      setPin("");
    }
  };

  if (!unlocked) {
    return (
      <section className="parent-gate-page">
        <div className="parent-gate-art" aria-hidden="true">
          <span>🛡️</span>
          <i>✦</i>
          <i>✦</i>
          <i>✦</i>
        </div>
        <div className="parent-gate-copy">
          <span className="eyebrow">Grown-ups corner</span>
          <h1>A calm view of all the learning.</h1>
          <p>
            Progress reports and settings are tucked behind a tiny grown-up
            check so solving stays kid-safe.
          </p>
          <form className="pin-form" onSubmit={submitPin}>
            <label htmlFor="parent-pin">Enter your parent PIN</label>
            <div className="pin-input-row">
              <input
                id="parent-pin"
                type="password"
                inputMode="numeric"
                autoComplete="off"
                maxLength={8}
                value={pin}
                onChange={(event) => setPin(event.target.value)}
                placeholder="••••"
                aria-describedby={pinError ? "pin-error" : undefined}
              />
              <button type="submit" className="primary-button">
                Open
              </button>
            </div>
            {pinError ? (
              <span className="form-error" id="pin-error">
                {pinError}
              </span>
            ) : null}
          </form>
          <span className="helper-copy">
            The starter PIN is 2468. Change it once you are inside.
          </span>
        </div>
      </section>
    );
  }

  const averageAccuracy = progress.results.length
    ? Math.round(
        progress.results.reduce((sum, result) => sum + result.accuracy, 0) /
          progress.results.length,
      )
    : 0;

  const updateSetting = (key: keyof AccessibilitySettings, value: boolean) => {
    onSettingsChange({ ...settings, [key]: value });
  };

  const savePin = () => {
    if (/^\d{4,8}$/.test(newPin)) {
      onPinChange(newPin);
      setSaved(true);
      window.setTimeout(() => setSaved(false), 1800);
    }
  };

  return (
    <section className="content-page parent-hub">
      <div className="page-heading parent-heading">
        <div>
          <span className="eyebrow">Grown-ups corner</span>
          <h1>A clear view of {profile.name}&apos;s progress.</h1>
          <p>Everything here is private to this device and easy to understand.</p>
        </div>
        <div className="parent-shield" aria-hidden="true">
          🛡️
        </div>
      </div>

      <div className="parent-stat-grid">
        <article>
          <span>Trails completed</span>
          <strong>{progress.completedPuzzleIds.length}</strong>
          <small>of the starter library</small>
        </article>
        <article>
          <span>Words practiced</span>
          <strong>{progress.learnedWords.length}</strong>
          <small>and growing every trail</small>
        </article>
        <article>
          <span>Average accuracy</span>
          <strong>{averageAccuracy ? `${averageAccuracy}%` : "—"}</strong>
          <small>across completed trails</small>
        </article>
        <article>
          <span>Current streak</span>
          <strong>{progress.streak} days</strong>
          <small>gentle, never pressured</small>
        </article>
      </div>

      <div className="parent-layout">
        <article className="parent-report-card">
          <div className="card-heading">
            <div>
              <span className="eyebrow">This week</span>
              <h2>Learning snapshot</h2>
            </div>
            <button
              type="button"
              className="secondary-button"
              onClick={() => window.print()}
            >
              Print report
            </button>
          </div>
          <div className="report-bar-chart" aria-label="Weekly practice chart">
            {["M", "T", "W", "T", "F", "S", "S"].map((day, index) => {
              const height =
                index < Math.min(progress.results.length + 2, 6)
                  ? [42, 62, 52, 78, 64, 36, 18][index]
                  : 10;
              return (
                <div key={`${day}-${index}`}>
                  <span>
                    <i style={{ height: `${height}%` }} />
                  </span>
                  <small>{day}</small>
                </div>
              );
            })}
          </div>
          <div className="report-callout">
            <span>💡</span>
            <p>
              {progress.learnedWords.length
                ? `${profile.name} is building a strong vocabulary habit. Ask them to teach you one new word from their backpack.`
                : "A short trail is a great way to start a vocabulary habit together."}
            </p>
          </div>
        </article>

        <article className="settings-card">
          <div className="card-heading">
            <div>
              <span className="eyebrow">Comfort & access</span>
              <h2>Make it feel right</h2>
            </div>
            <Icon name="settings" />
          </div>
          <label className="setting-row">
            <span>
              <b>Large text</b>
              <small>Roomier reading everywhere</small>
            </span>
            <input
              type="checkbox"
              checked={settings.largeText}
              onChange={(event) =>
                updateSetting("largeText", event.target.checked)
              }
            />
          </label>
          <label className="setting-row">
            <span>
              <b>High contrast</b>
              <small>Stronger color boundaries</small>
            </span>
            <input
              type="checkbox"
              checked={settings.highContrast}
              onChange={(event) =>
                updateSetting("highContrast", event.target.checked)
              }
            />
          </label>
          <label className="setting-row">
            <span>
              <b>Reduce motion</b>
              <small>Quieter celebrations</small>
            </span>
            <input
              type="checkbox"
              checked={settings.reducedMotion}
              onChange={(event) =>
                updateSetting("reducedMotion", event.target.checked)
              }
            />
          </label>
          <label className="setting-row">
            <span>
              <b>Clue audio</b>
              <small>Read clues aloud</small>
            </span>
            <input
              type="checkbox"
              checked={settings.soundEnabled}
              onChange={(event) =>
                updateSetting("soundEnabled", event.target.checked)
              }
            />
          </label>
        </article>
      </div>

      <article className="pin-settings-card">
        <div>
          <span className="eyebrow">Safety gate</span>
          <h2>Change parent PIN</h2>
          <p>Use 4–8 numbers that only the grown-ups in your family know.</p>
        </div>
        <div className="change-pin-row">
          <label className="sr-only" htmlFor="new-parent-pin">
            New parent PIN
          </label>
          <input
            id="new-parent-pin"
            type="password"
            inputMode="numeric"
            maxLength={8}
            value={newPin}
            onChange={(event) => setNewPin(event.target.value)}
          />
          <button type="button" className="secondary-button" onClick={savePin}>
            {saved ? "Saved ✓" : "Save PIN"}
          </button>
        </div>
      </article>
    </section>
  );
}
