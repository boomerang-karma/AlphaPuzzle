import { LearnerProfile, LearnerProgress, Puzzle } from "@/core/domain/puzzle";
import { Icon } from "@/shared/components/Icon";

interface ProgressDashboardProps {
  profile: LearnerProfile;
  progress: LearnerProgress;
  puzzles: Puzzle[];
}

export function ProgressDashboard({
  profile,
  progress,
  puzzles,
}: ProgressDashboardProps) {
  const latest = progress.results[progress.results.length - 1];
  const averageAccuracy = progress.results.length
    ? Math.round(
        progress.results.reduce((sum, result) => sum + result.accuracy, 0) /
          progress.results.length,
      )
    : 0;
  const practicedWords = progress.learnedWords.slice(-8).reverse();

  return (
    <section className="content-page">
      <div className="page-heading">
        <div>
          <span className="eyebrow">Learning journey</span>
          <h1>{profile.name}&apos;s growing word garden</h1>
          <p>
            Tiny wins add up. Here is what your practice has grown so far.
          </p>
        </div>
        <div className="profile-medallion" aria-hidden="true">
          {profile.avatar}
        </div>
      </div>

      <div className="stat-card-grid">
        <article className="stat-card coral">
          <span className="stat-icon">
            <Icon name="star" />
          </span>
          <div>
            <strong>{progress.stars}</strong>
            <span>Stars collected</span>
          </div>
          <small>Keep shining</small>
        </article>
        <article className="stat-card teal">
          <span className="stat-icon">
            <Icon name="book" />
          </span>
          <div>
            <strong>{progress.learnedWords.length}</strong>
            <span>Words practiced</span>
          </div>
          <small>Vocabulary power</small>
        </article>
        <article className="stat-card violet">
          <span className="stat-icon">
            <Icon name="trophy" />
          </span>
          <div>
            <strong>{averageAccuracy || "—"}</strong>
            <span>{averageAccuracy ? "% average accuracy" : "Play to begin"}</span>
          </div>
          <small>Careful solving</small>
        </article>
        <article className="stat-card mango">
          <span className="stat-icon">
            <Icon name="box" />
          </span>
          <div>
            <strong>{progress.wordHunt.totalWordsFound}</strong>
            <span>Puzzle Box finds</span>
          </div>
          <small>
            Best {progress.wordHunt.bestScore.toLocaleString()}
          </small>
        </article>
        <article className="stat-card teal">
          <span className="stat-icon">✦</span>
          <div>
            <strong>{progress.freeForm.totalWordsFound}</strong>
            <span>Word Wilds finds</span>
          </div>
          <small>Best {progress.freeForm.bestScore.toLocaleString()}</small>
        </article>
      </div>

      <div className="progress-layout">
        <article className="insight-card">
          <div className="card-heading">
            <div>
              <span className="eyebrow">Trail map</span>
              <h2>Theme progress</h2>
            </div>
            <span className="muted-label">
              {progress.completedPuzzleIds.length}/{puzzles.length} complete
            </span>
          </div>
          <div className="theme-progress-list">
            {puzzles.map((puzzle) => {
              const result = [...progress.results]
                .reverse()
                .find((item) => item.puzzleId === puzzle.id);
              const completed = progress.completedPuzzleIds.includes(puzzle.id);
              return (
                <div key={puzzle.id} className="theme-progress-row">
                  <span
                    className="theme-progress-icon"
                    style={{ background: `${puzzle.accent}22` }}
                  >
                    {puzzle.emoji}
                  </span>
                  <div>
                    <b>{puzzle.title}</b>
                    <span>
                      {completed
                        ? `${result?.accuracy ?? 100}% accuracy`
                        : "Ready to explore"}
                    </span>
                  </div>
                  <div className="row-progress">
                    <span
                      style={{
                        width: completed
                          ? `${result?.accuracy ?? 100}%`
                          : "8%",
                        background: puzzle.accent,
                      }}
                    />
                  </div>
                  <strong>{completed ? "✓" : "•"}</strong>
                </div>
              );
            })}
          </div>
        </article>

        <article className="insight-card word-card">
          <div className="card-heading">
            <div>
              <span className="eyebrow">Word backpack</span>
              <h2>Recently practiced</h2>
            </div>
          </div>
          <div className="word-cloud">
            {practicedWords.length ? (
              practicedWords.map((word, index) => (
                <span className={`word-chip tone-${index % 4}`} key={word}>
                  {word}
                </span>
              ))
            ) : (
              <p className="empty-message">
                Finish a trail and your new words will appear here.
              </p>
            )}
          </div>
          {latest ? (
            <div className="latest-result">
              <span>Last trail</span>
              <b>{latest.score.toLocaleString()} points</b>
              <small>
                {latest.stars} stars · {Math.ceil(latest.elapsedSeconds / 60)} min
              </small>
            </div>
          ) : null}
        </article>
      </div>

      <article className="badge-shelf">
        <div>
          <span className="eyebrow">Sticker shelf</span>
          <h2>Badges earned</h2>
        </div>
        <div className="badges">
          {progress.badges.map((badge, index) => (
            <span key={badge}>
              <i>{["🌱", "🧭", "📚", "🏆"][index % 4]}</i>
              <b>{badge}</b>
            </span>
          ))}
          <span className="locked-badge">
            <i>?</i>
            <b>Next surprise</b>
          </span>
        </div>
      </article>
    </section>
  );
}
