import type { CSSProperties } from "react";
import { LearnerProgress, Puzzle } from "@/core/domain/puzzle";
import { WordHuntBox } from "@/core/domain/word-hunt";
import { Icon } from "@/shared/components/Icon";

interface HomeDashboardProps {
  name: string;
  avatar: string;
  progress: LearnerProgress;
  dailyPuzzle: Puzzle;
  dailyCompleted: boolean;
  onStartDaily: () => void;
  wordHuntBox: WordHuntBox;
  onStartWordHunt: () => void;
  onStartFreeForm: () => void;
  onExplore: () => void;
}

export function HomeDashboard({
  name,
  avatar,
  progress,
  dailyPuzzle,
  dailyCompleted,
  onStartDaily,
  wordHuntBox,
  onStartWordHunt,
  onStartFreeForm,
  onExplore,
}: HomeDashboardProps) {
  const firstName = name.trim().split(" ")[0] || "Explorer";
  const weeklyGoal = Math.min(5, Math.max(1, progress.results.length));

  return (
    <section className="home-dashboard">
      <div className="welcome-row">
        <div>
          <span className="eyebrow">Monday&apos;s word adventure</span>
          <h1>
            Hey {firstName}! Ready to
            <br /> discover something new?
          </h1>
          <p>
            Your next trail is short, smart, and packed with words worth
            knowing.
          </p>
        </div>
        <div className="welcome-character" aria-hidden="true">
          <span className="character-spark spark-one">✦</span>
          <span className="character-spark spark-two">✧</span>
          <span className="character-orbit" />
          <span className="character-avatar">{avatar}</span>
        </div>
      </div>

      <div className="home-grid">
        <article
          className="daily-hero-card"
          style={{ "--accent": dailyPuzzle.accent } as CSSProperties}
        >
          <div className="daily-card-copy">
            <span className="pill-label">
              <Icon name="calendar" /> Daily trail
            </span>
            <span className="daily-time">
              <Icon name="clock" /> About 6 minutes
            </span>
            <div>
              <span className="theme-kicker">
                {dailyPuzzle.emoji} {dailyPuzzle.theme}
              </span>
              <h2>{dailyPuzzle.title}</h2>
              <p>{dailyPuzzle.description}</p>
            </div>
            <button
              type="button"
              className="hero-button"
              onClick={onStartDaily}
            >
              {dailyCompleted ? "Play again" : "Start today's trail"}{" "}
              <Icon name="forward" />
            </button>
          </div>
          <div className="daily-card-art" aria-hidden="true">
            <span className="art-blob" />
            <span className="art-emoji">{dailyPuzzle.emoji}</span>
            <span className="floating-tile tile-a">A</span>
            <span className="floating-tile tile-b">R</span>
            <span className="floating-tile tile-c">D</span>
          </div>
        </article>

        <aside className="weekly-goal-card">
          <div className="goal-heading">
            <div>
              <span className="eyebrow">Weekly quest</span>
              <h2>Keep the trail glowing</h2>
            </div>
            <span className="goal-flame">🔥</span>
          </div>
          <div className="week-dots" aria-label={`${weeklyGoal} of 5 days done`}>
            {["M", "T", "W", "T", "F"].map((day, index) => (
              <div key={`${day}-${index}`}>
                <span className={index < weeklyGoal ? "is-done" : ""}>
                  {index < weeklyGoal ? "✓" : day}
                </span>
                <small>{index < weeklyGoal ? day : ""}</small>
              </div>
            ))}
          </div>
          <p>
            <strong>{Math.max(0, 5 - weeklyGoal)} trails to go</strong> for a
            shiny Explorer badge.
          </p>
          <div className="goal-progress">
            <span style={{ width: `${(weeklyGoal / 5) * 100}%` }} />
          </div>
        </aside>
      </div>

      <article className="puzzle-box-banner">
        <div className="puzzle-box-banner-copy">
          <span className="new-mode-pill">New game mode</span>
          <span className="eyebrow">Fast fingers · growing vocabulary</span>
          <h2>{wordHuntBox.title}</h2>
          <p>
            {wordHuntBox.description} Find them before the timer runs out.
          </p>
          <button
            type="button"
            className="puzzle-box-banner-button"
            onClick={onStartWordHunt}
          >
            Play Puzzle Box <Icon name="forward" />
          </button>
        </div>
        <div className="puzzle-box-banner-art" aria-hidden="true">
          <span className="banner-timer">
            <Icon name="clock" /> 1:30
          </span>
          <span className="banner-grid">
            {wordHuntBox.tiles.slice(0, 9).map(
              (letter, index) => (
                <i className={index < 3 ? "is-lit" : ""} key={`${letter}-${index}`}>
                  {letter}
                </i>
              ),
            )}
          </span>
        </div>
      </article>

      <div className="section-heading">
        <div>
          <span className="eyebrow">Choose your path</span>
          <h2>More worlds to explore</h2>
        </div>
        <button type="button" className="text-button" onClick={onExplore}>
          See all themes <Icon name="forward" />
        </button>
      </div>

      <div className="path-cards">
        <button type="button" className="path-card animal" onClick={onExplore}>
          <span className="path-icon">🐾</span>
          <span>
            <b>Wild words</b>
            <small>Animal adventures</small>
          </span>
          <Icon name="forward" />
        </button>
        <button type="button" className="path-card ocean" onClick={onExplore}>
          <span className="path-icon">≋</span>
          <span>
            <b>Deep blue</b>
            <small>Ocean discoveries</small>
          </span>
          <Icon name="forward" />
        </button>
        <button type="button" className="path-card space" onClick={onExplore}>
          <span className="path-icon">✦</span>
          <span>
            <b>Cosmic clues</b>
            <small>Space missions</small>
          </span>
          <Icon name="forward" />
        </button>
        <button type="button" className="path-card free-play" onClick={onStartFreeForm}>
          <span className="path-icon">✦</span>
          <span>
            <b>Word Wilds</b>
            <small>Make any word you find</small>
          </span>
          <Icon name="forward" />
        </button>
      </div>
    </section>
  );
}
