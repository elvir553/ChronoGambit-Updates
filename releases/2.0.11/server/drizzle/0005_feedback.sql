CREATE TABLE feedback_suggestions (
    id INTEGER PRIMARY KEY,
    request_id TEXT NOT NULL UNIQUE,
    topic TEXT NOT NULL,
    message TEXT NOT NULL,
    submitted_at INTEGER NOT NULL,
    rate_tag TEXT
);

CREATE INDEX feedback_recent ON feedback_suggestions (submitted_at);
CREATE INDEX feedback_rate ON feedback_suggestions (rate_tag, submitted_at) WHERE rate_tag IS NOT NULL;
CREATE INDEX feedback_topic ON feedback_suggestions (topic, id DESC);
