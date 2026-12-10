
# My system: DebateTanaw: Debate Tournament Pairing

**Developer:** Jamaica Fate Canane (BSIT-3C)

### The problem in my own words

Organizing a debate tournament with 24 teams is difficult because arranging opponents manually takes a lot of time. Recording team and speaker scores using spreadsheets can also cause errors or lost data. DebateTanaw will help organizers create debate pairings, record scores, and calculate rankings automatically.

### Roles

| Role | What they can do |
|---|---|
| Tab Director | Manage teams, create rounds, generate pairings, assign rooms and adjudicators, and release results. |
| Adjudicator | View assigned debate matches and submit winners and speaker scores for their assigned room. |

### Resources (my database tables)

| Resource | Fields |
|---|---|
| Teams | id, team_name, department_name, total_wins, created_at |
| Speakers | id, team_id, speaker_name, total_score |
| Rounds | id, round_number, round_status, created_at |
| Ballots | id, round_id, match_id, adjudicator_id, winner_team_id, speaker_scores, submitted_at |

### Key feature

DebateTanaw will randomly pair teams in the first round. In the next rounds, it will pair teams with the same number of wins while avoiding repeated opponents. Team and speaker rankings will update after every submitted ballot. PHP must check these rules on the server to prevent invalid pairings and scores, even if someone tries to bypass the React interface.

### Rules (who can do what)

- Only the Tab Director can register, edit, and delete teams.
- Only the Tab Director can generate debate pairings and manage rounds.
- Adjudicators can submit ballots only for the rooms assigned to them.
- Adjudicators cannot manage teams or generate pairings.
- The system must not allow teams to face the same opponent twice.

# My system: DebateTanaw: Debate Tournament Pairing

**Developer:** Jamaica Fate Canane (BSIT-3C)

### The problem in my own words

Organizing a debate tournament with 24 teams is difficult because arranging opponents manually takes a lot of time. Recording team and speaker scores using spreadsheets can also cause errors or lost data. DebateTanaw will help organizers create debate pairings, record scores, and calculate rankings automatically.

### Roles

| Role | What they can do |
|---|---|
| Tab Director | Manage teams, create rounds, generate pairings, assign rooms and adjudicators, and release results. |
| Adjudicator | View assigned debate matches and submit winners and speaker scores for their assigned room. |

### Resources (my database tables)

| Resource | Fields |
|---|---|
| Teams | id, team_name, department_name, total_wins, created_at |
| Speakers | id, team_id, speaker_name, total_score |
| Rounds | id, round_number, round_status, created_at |
| Ballots | id, round_id, match_id, adjudicator_id, winner_team_id, speaker_scores, submitted_at |

### Key feature

DebateTanaw will randomly pair teams in the first round. In the next rounds, it will pair teams with the same number of wins while avoiding repeated opponents. Team and speaker rankings will update after every submitted ballot. PHP must check these rules on the server to prevent invalid pairings and scores, even if someone tries to bypass the React interface.

### Rules (who can do what)

- Only the Tab Director can register, edit, and delete teams.
- Only the Tab Director can generate debate pairings and manage rounds.
- Adjudicators can submit ballots only for the rooms assigned to them.
- Adjudicators cannot manage teams or generate pairings.
- The system must not allow teams to face the same opponent twice.
- Rankings must update after every valid ballot submission.