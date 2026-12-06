import { useState } from 'react'
import { api } from './api.js'
import './App.css'

const isStaging = window.location.hostname.includes('-dev.')
const departments = ['BSIT', 'BSBA', 'EDUC', 'BSHM']

function roleLabel(role) {
  if (role === 'tab_director') return 'Tab Director'
  if (role === 'adjudicator') return 'Adjudicator'
  return role
}

export default function App() {
  const [user, setUser] = useState(null)
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)

  const [teams, setTeams] = useState([])
  const [speakers, setSpeakers] = useState([])
  const [rounds, setRounds] = useState([])
  const [activePage, setActivePage] = useState('dashboard')

  const [teamName, setTeamName] = useState('')
  const [department, setDepartment] = useState('BSIT')
  const [speakerName, setSpeakerName] = useState('')
  const [speakerTeam, setSpeakerTeam] = useState('')
  const [roundNumber, setRoundNumber] = useState('')

  const [editingId, setEditingId] = useState(null)
  const [editingSpeakerId, setEditingSpeakerId] = useState(null)
  const [editingRoundId, setEditingRoundId] = useState(null)

  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const canManageTeams = user?.role === 'tab_director'

  // LOAD DATA

  async function loadTeams() {
    try {
      const data = await api.get('teams.php')
      setTeams(data)
    } catch (e) {
      setError(e.message)
    }
  }

  async function loadSpeakers() {
    try {
      const data = await api.get('speakers.php')
      setSpeakers(data)
    } catch (e) {
      setError(e.message)
    }
  }

  async function loadRounds() {
    try {
      const data = await api.get('rounds.php')
      setRounds(data)
    } catch (e) {
      setError(e.message)
    }
  }

  // LOGIN AND LOGOUT

  function fillDemo(demoUser, demoPass) {
    setUsername(demoUser)
    setPassword(demoPass)
    setError('')
  }

  async function login(e) {
    e.preventDefault()

    try {
      setLoading(true)
      setError('')

      const data = await api.post('login.php', { username, password })
      setUser(data.user)
      setPassword('')
      setActivePage('dashboard')

      await Promise.all([
        loadTeams(),
        loadSpeakers(),
        loadRounds()
      ])
    } catch (e) {
      setError(e.message)
    } finally {
      setLoading(false)
    }
  }

  async function logout() {
    try {
      setLoading(true)
      setError('')

      await api.post('logout.php', {})

      setUser(null)
      setTeams([])
      setSpeakers([])
      setRounds([])
      setUsername('')
      setPassword('')
      setActivePage('dashboard')

      cancelTeamEdit()
      cancelSpeakerEdit()
      cancelRoundEdit()
    } catch (e) {
      setError(e.message)
    } finally {
      setLoading(false)
    }
  }

  // TEAM FUNCTIONS

  async function addTeam(e) {
    e.preventDefault()

    if (!teamName.trim()) {
      setError('Please enter a team name.')
      return
    }

    try {
      setLoading(true)
      setError('')

      await api.post('teams.php', {
        team_name: teamName.trim(),
        department_name: department
      })

      setTeamName('')
      await loadTeams()
    } catch (e) {
      setError(e.message)
    } finally {
      setLoading(false)
    }
  }

  function startTeamEdit(team) {
    setEditingId(team.id)
    setTeamName(team.team_name)
    setDepartment(team.department_name)
    setError('')
  }

  function cancelTeamEdit() {
    setEditingId(null)
    setTeamName('')
    setDepartment('BSIT')
  }

  async function updateTeam(e) {
    e.preventDefault()

    if (!teamName.trim()) {
      setError('Please enter a team name.')
      return
    }

    try {
      setLoading(true)
      setError('')

      await api.put(`teams.php?id=${editingId}`, {
        team_name: teamName.trim(),
        department_name: department
      })

      cancelTeamEdit()
      await loadTeams()
    } catch (e) {
      setError(e.message)
    } finally {
      setLoading(false)
    }
  }

  async function deleteTeam(id, name) {
    if (!window.confirm(`Are you sure you want to delete ${name}?`)) return

    try {
      setLoading(true)
      setError('')
      await api.del(`teams.php?id=${id}`)
      await loadTeams()
    } catch (e) {
      setError(e.message)
    } finally {
      setLoading(false)
    }
  }

  // SPEAKER FUNCTIONS

  async function addSpeaker(e) {
    e.preventDefault()

    if (!speakerName.trim() || !speakerTeam) {
      setError('Please enter a speaker name and select a team.')
      return
    }

    try {
      setLoading(true)
      setError('')

      await api.post('speakers.php', {
        name: speakerName.trim(),
        team_id: Number(speakerTeam)
      })

      setSpeakerName('')
      setSpeakerTeam('')
      await loadSpeakers()
    } catch (e) {
      setError(e.message)
    } finally {
      setLoading(false)
    }
  }

  function startSpeakerEdit(speaker) {
    setEditingSpeakerId(speaker.id)
    setSpeakerName(speaker.speaker_name)
    setSpeakerTeam(String(speaker.team_id))
    setError('')
  }

  function cancelSpeakerEdit() {
    setEditingSpeakerId(null)
    setSpeakerName('')
    setSpeakerTeam('')
  }

  async function updateSpeaker(e) {
    e.preventDefault()

    if (!speakerName.trim() || !speakerTeam) {
      setError('Please enter a speaker name and select a team.')
      return
    }

    try {
      setLoading(true)
      setError('')

      await api.put(`speakers.php?id=${editingSpeakerId}`, {
        name: speakerName.trim(),
        team_id: Number(speakerTeam)
      })

      cancelSpeakerEdit()
      await loadSpeakers()
    } catch (e) {
      setError(e.message)
    } finally {
      setLoading(false)
    }
  }

  async function deleteSpeaker(id, name) {
    if (!window.confirm(`Are you sure you want to delete ${name}?`)) return

    try {
      setLoading(true)
      setError('')
      await api.del(`speakers.php?id=${id}`)
      await loadSpeakers()
    } catch (e) {
      setError(e.message)
    } finally {
      setLoading(false)
    }
  }

  // ROUND FUNCTIONS

  async function addRound(e) {
    e.preventDefault()

    const number = Number(roundNumber)

    if (!Number.isInteger(number) || number <= 0) {
      setError('Please enter a valid round number.')
      return
    }

    try {
      setLoading(true)
      setError('')

      await api.post('rounds.php', {
        round_number: number
      })

      setRoundNumber('')
      await loadRounds()
    } catch (e) {
      setError(e.message)
    } finally {
      setLoading(false)
    }
  }

  function startRoundEdit(round) {
    setEditingRoundId(round.id)
    setRoundNumber(String(round.round_number))
    setError('')
  }

  function cancelRoundEdit() {
    setEditingRoundId(null)
    setRoundNumber('')
  }

  async function updateRound(e) {
    e.preventDefault()

    const number = Number(roundNumber)

    if (!Number.isInteger(number) || number <= 0) {
      setError('Please enter a valid round number.')
      return
    }

    try {
      setLoading(true)
      setError('')

      await api.put(`rounds.php?id=${editingRoundId}`, {
        round_number: number
      })

      cancelRoundEdit()
      await loadRounds()
    } catch (e) {
      setError(e.message)
    } finally {
      setLoading(false)
    }
  }

  async function deleteRound(id, number) {
    if (!window.confirm(`Are you sure you want to delete Round ${number}?`)) return

    try {
      setLoading(true)
      setError('')
      await api.del(`rounds.php?id=${id}`)
      await loadRounds()
    } catch (e) {
      setError(e.message)
    } finally {
      setLoading(false)
    }
  }

  function navigate(page) {
    setActivePage(page)
    setError('')
  }

  // DASHBOARD

  function renderDashboard() {
    return (
      <>
        <div className="page-heading">
          <div>
            <p className="eyebrow">OVERVIEW</p>
            <h1>Dashboard</h1>
            <p className="page-subtitle">
              Welcome to your DebateTanaw management dashboard.
            </p>
          </div>
        </div>

        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-icon blue-icon">T</div>
            <div>
              <p>Total Teams</p>
              <h2>{teams.length}</h2>
              <span>Registered debate teams</span>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon purple-icon">S</div>
            <div>
              <p>Total Speakers</p>
              <h2>{speakers.length}</h2>
              <span>Registered speakers</span>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon green-icon">R</div>
            <div>
              <p>Total Rounds</p>
              <h2>{rounds.length}</h2>
              <span>Created tournament rounds</span>
            </div>
          </div>
        </div>

        <section className="content-card">
          <div className="section-heading">
            <div>
              <h2>Quick Access</h2>
              <p>Choose a section to manage your tournament data.</p>
            </div>
          </div>

          <div className="quick-grid">
            {canManageTeams && (
              <button className="quick-card" onClick={() => navigate('teams')}>
                <span className="quick-icon">T</span>
                <strong>Team Management</strong>
                <span>Register and manage debate teams</span>
              </button>
            )}

            <button className="quick-card" onClick={() => navigate('speakers')}>
              <span className="quick-icon purple-icon">S</span>
              <strong>Speaker Management</strong>
              <span>View registered speakers</span>
            </button>

            {canManageTeams && (
              <button className="quick-card" onClick={() => navigate('rounds')}>
                <span className="quick-icon green-icon">R</span>
                <strong>Rounds Management</strong>
                <span>Create and manage tournament rounds</span>
              </button>
            )}
          </div>
        </section>

        <section className="content-card">
          <div className="section-heading">
            <div>
              <h2>Recent Teams</h2>
              <p>Overview of registered teams.</p>
            </div>
            <button className="text-button" onClick={() => navigate('teams')}>
              View all
            </button>
          </div>

          {teams.length === 0 ? (
            <p className="empty-state">No teams registered yet.</p>
          ) : (
            <div className="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>Team Name</th>
                    <th>Department</th>
                    <th>Total Wins</th>
                  </tr>
                </thead>
                <tbody>
                  {teams.slice(0, 5).map(team => (
                    <tr key={team.id}>
                      <td className="primary-cell">{team.team_name}</td>
                      <td>
                        <span className="department-tag">{team.department_name}</span>
                      </td>
                      <td>{team.total_wins}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </>
    )
  }

  // TEAM PAGE

  function renderTeams() {
    return (
      <>
        <div className="page-heading">
          <div>
            <p className="eyebrow">TOURNAMENT DATA</p>
            <h1>Team Management</h1>
            <p className="page-subtitle">
              Register, update, and manage participating debate teams.
            </p>
          </div>
          <span className="count-badge">{teams.length} Teams</span>
        </div>

        {canManageTeams && (
          <section className="content-card form-card">
            <div className="section-heading">
              <div>
                <h2>{editingId ? 'Edit Team' : 'Add New Team'}</h2>
                <p>Enter the details of the debate team.</p>
              </div>
            </div>

            <form onSubmit={editingId ? updateTeam : addTeam} className="data-form">
              <label>
                Team Name
                <input
                  value={teamName}
                  onChange={e => setTeamName(e.target.value)}
                  placeholder="Enter team name"
                  required
                />
              </label>

              <label>
                Department
                <select
                  value={department}
                  onChange={e => setDepartment(e.target.value)}
                >
                  {departments.map(dept => (
                    <option key={dept} value={dept}>{dept}</option>
                  ))}
                </select>
              </label>

              <div className="form-actions">
                <button className="primary-button" disabled={loading}>
                  {editingId ? 'Save Changes' : 'Add Team'}
                </button>
                {editingId && (
                  <button
                    type="button"
                    className="secondary-button"
                    onClick={cancelTeamEdit}
                  >
                    Cancel
                  </button>
                )}
              </div>
            </form>
          </section>
        )}

        <section className="content-card">
          <div className="section-heading">
            <div>
              <h2>Registered Teams</h2>
              <p>All teams currently recorded in the system.</p>
            </div>
          </div>

          {teams.length === 0 ? (
            <p className="empty-state">No teams registered yet.</p>
          ) : (
            <div className="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>Team Name</th>
                    <th>Department</th>
                    <th>Total Wins</th>
                    {canManageTeams && <th>Actions</th>}
                  </tr>
                </thead>
                <tbody>
                  {teams.map(team => (
                    <tr key={team.id}>
                      <td className="primary-cell">{team.team_name}</td>
                      <td>
                        <span className="department-tag">{team.department_name}</span>
                      </td>
                      <td>{team.total_wins}</td>
                      {canManageTeams && (
                        <td>
                          <div className="table-actions">
                            <button
                              className="edit-button"
                              onClick={() => startTeamEdit(team)}
                              disabled={loading}
                            >
                              Edit
                            </button>
                            <button
                              className="delete-button"
                              onClick={() => deleteTeam(team.id, team.team_name)}
                              disabled={loading}
                            >
                              Delete
                            </button>
                          </div>
                        </td>
                      )}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </>
    )
  }

  // SPEAKER PAGE

  function renderSpeakers() {
    return (
      <>
        <div className="page-heading">
          <div>
            <p className="eyebrow">TOURNAMENT DATA</p>
            <h1>Speaker Management</h1>
            <p className="page-subtitle">
              View and manage speakers assigned to debate teams.
            </p>
          </div>
          <span className="count-badge">{speakers.length} Speakers</span>
        </div>

        {canManageTeams && (
          <section className="content-card form-card">
            <div className="section-heading">
              <div>
                <h2>{editingSpeakerId ? 'Edit Speaker' : 'Add New Speaker'}</h2>
                <p>Enter the speaker details and select their team.</p>
              </div>
            </div>

            <form
              onSubmit={editingSpeakerId ? updateSpeaker : addSpeaker}
              className="data-form"
            >
              <label>
                Speaker Name
                <input
                  value={speakerName}
                  onChange={e => setSpeakerName(e.target.value)}
                  placeholder="Enter speaker name"
                  required
                />
              </label>

              <label>
                Assigned Team
                <select
                  value={speakerTeam}
                  onChange={e => setSpeakerTeam(e.target.value)}
                  required
                >
                  <option value="">Select Team</option>
                  {teams.map(team => (
                    <option key={team.id} value={team.id}>
                      {team.team_name}
                    </option>
                  ))}
                </select>
              </label>

              <div className="form-actions">
                <button
                  className="primary-button"
                  disabled={loading || teams.length === 0}
                >
                  {editingSpeakerId ? 'Save Changes' : 'Add Speaker'}
                </button>
                {editingSpeakerId && (
                  <button
                    type="button"
                    className="secondary-button"
                    onClick={cancelSpeakerEdit}
                  >
                    Cancel
                  </button>
                )}
              </div>
            </form>

            {teams.length === 0 && (
              <p className="form-note">Register a team first before adding speakers.</p>
            )}
          </section>
        )}

        <section className="content-card">
          <div className="section-heading">
            <div>
              <h2>Registered Speakers</h2>
              <p>All speakers currently recorded in the system.</p>
            </div>
          </div>

          {speakers.length === 0 ? (
            <p className="empty-state">No speakers registered yet.</p>
          ) : (
            <div className="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>Speaker Name</th>
                    <th>Assigned Team</th>
                    <th>Total Score</th>
                    {canManageTeams && <th>Actions</th>}
                  </tr>
                </thead>
                <tbody>
                  {speakers.map(speaker => (
                    <tr key={speaker.id}>
                      <td className="primary-cell">{speaker.speaker_name}</td>
                      <td>{speaker.team_name || 'No team'}</td>
                      <td>{speaker.total_score}</td>
                      {canManageTeams && (
                        <td>
                          <div className="table-actions">
                            <button
                              className="edit-button"
                              onClick={() => startSpeakerEdit(speaker)}
                              disabled={loading}
                            >
                              Edit
                            </button>
                            <button
                              className="delete-button"
                              onClick={() => deleteSpeaker(speaker.id, speaker.speaker_name)}
                              disabled={loading}
                            >
                              Delete
                            </button>
                          </div>
                        </td>
                      )}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </>
    )
  }

  // ROUNDS PAGE

  function renderRounds() {
    return (
      <>
        <div className="page-heading">
          <div>
            <p className="eyebrow">TOURNAMENT DATA</p>
            <h1>Rounds Management</h1>
            <p className="page-subtitle">
              Create and manage the rounds of your debate tournament.
            </p>
          </div>
          <span className="count-badge">{rounds.length} Rounds</span>
        </div>

        {canManageTeams && (
          <section className="content-card form-card">
            <div className="section-heading">
              <div>
                <h2>{editingRoundId ? 'Edit Round' : 'Add New Round'}</h2>
                <p>Enter the round number for your tournament.</p>
              </div>
            </div>

            <form
              onSubmit={editingRoundId ? updateRound : addRound}
              className="data-form"
            >
              <label>
                Round Number
                <input
                  type="number"
                  min="1"
                  step="1"
                  value={roundNumber}
                  onChange={e => setRoundNumber(e.target.value)}
                  placeholder="Enter round number"
                  required
                />
              </label>

              <div className="form-actions">
                <button className="primary-button" disabled={loading}>
                  {editingRoundId ? 'Save Changes' : 'Add Round'}
                </button>

                {editingRoundId && (
                  <button
                    type="button"
                    className="secondary-button"
                    onClick={cancelRoundEdit}
                    disabled={loading}
                  >
                    Cancel
                  </button>
                )}
              </div>
            </form>
          </section>
        )}

        <section className="content-card">
          <div className="section-heading">
            <div>
              <h2>Tournament Rounds</h2>
              <p>All rounds currently recorded in the system.</p>
            </div>
          </div>

          {rounds.length === 0 ? (
            <p className="empty-state">No rounds created yet.</p>
          ) : (
            <div className="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>Round Number</th>
                    <th>Status</th>
                    {canManageTeams && <th>Actions</th>}
                  </tr>
                </thead>
                <tbody>
                  {rounds.map(round => (
                    <tr key={round.id}>
                      <td className="primary-cell">
                        Round {round.round_number}
                      </td>
                      <td>
                        <span className="department-tag">
                          {round.status || 'Not specified'}
                        </span>
                      </td>
                      {canManageTeams && (
                        <td>
                          <div className="table-actions">
                            <button
                              className="edit-button"
                              onClick={() => startRoundEdit(round)}
                              disabled={loading}
                            >
                              Edit
                            </button>
                            <button
                              className="delete-button"
                              onClick={() => deleteRound(round.id, round.round_number)}
                              disabled={loading}
                            >
                              Delete
                            </button>
                          </div>
                        </td>
                      )}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </>
    )
  }

  // LOGIN PAGE

  if (!user) {
    return (
      <main className="auth-page">
        {isStaging && <div className="auth-staging">STAGING: Development version</div>}

        {/* LEFT: BRAND PANEL */}
        <section className="auth-hero" aria-hidden="false">
          <span className="swoosh swoosh-a" aria-hidden="true" />
          <span className="swoosh swoosh-b" aria-hidden="true" />
          <span className="swoosh swoosh-c" aria-hidden="true" />
          <span className="spark spark-a" aria-hidden="true" />
          <span className="spark spark-b" aria-hidden="true" />
          <span className="spark spark-c" aria-hidden="true" />

          <div className="auth-logo">
            <LogoMark />
            <span className="auth-logo-text">Debate<em>Tanaw</em></span>
          </div>

          <svg className="quote-mark quote-open" viewBox="0 0 64 48" aria-hidden="true">
            <path d="M0 48V28C0 10 10 1 28 0v10c-9 1-13 6-13 13h13v25H0Zm36 0V28C36 10 46 1 64 0v10c-9 1-13 6-13 13h13v25H36Z" />
          </svg>

          <div className="auth-hero-copy">
            <p className="auth-eyebrow"><span /> DEBATE TOURNAMENT SYSTEM</p>
            <h1>
              Every round.
              <em>Every voice.</em>
            </h1>
            <p className="auth-tagline">Manage your debate tournament in one place.</p>
          </div>

          <svg className="quote-mark quote-close" viewBox="0 0 64 48" aria-hidden="true">
            <path d="M64 0v20c0 18-10 27-28 28V38c9-1 13-6 13-13H36V0h28ZM28 0v20C28 38 18 47 0 48V38c9-1 13-6 13-13H0V0h28Z" />
          </svg>

          <Podium />
        </section>

        {/* RIGHT: SIGN IN CARD */}
        <section className="auth-panel">
          <div className="auth-card">
            <p className="auth-welcome">WELCOME BACK</p>
            <h2>Sign in to <em>DebateTanaw</em></h2>
            <p className="auth-sub">Access your tournament workspace.</p>

            <form onSubmit={login} className="auth-form">
              <label htmlFor="username">
                <UserIcon /> Username
              </label>
              <input
                id="username"
                value={username}
                onChange={e => setUsername(e.target.value)}
                placeholder="Enter your username"
                autoComplete="username"
                required
              />

              <label htmlFor="password">
                <LockIcon /> Password
              </label>
              <div className="auth-password">
                <input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  autoComplete="current-password"
                  required
                />
                <button
                  type="button"
                  className="auth-eye"
                  onClick={() => setShowPassword(v => !v)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  <EyeIcon off={showPassword} />
                </button>
              </div>

              {error && <p className="auth-error">{error}</p>}

              <button className="auth-submit" disabled={loading}>
                <span>{loading ? 'Signing in...' : 'Sign In'}</span>
                {!loading && (
                  <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 12h14M13 6l6 6-6 6" />
                  </svg>
                )}
              </button>
            </form>

            <div className="auth-divider"><span>DEMO ACCOUNTS</span></div>

            <div className="auth-demos">
              <button
                type="button"
                className="auth-demo"
                onClick={() => fillDemo('admin', 'admin123')}
              >
                <CrownIcon />
                <span>
                  <strong>Tab Director</strong>
                  <small>Admin Account</small>
                </span>
              </button>

              <button
                type="button"
                className="auth-demo"
                onClick={() => fillDemo('adjudicator', 'judge123')}
              >
                <GroupIcon />
                <span>
                  <strong>Adjudicator</strong>
                  <small>Judge Account</small>
                </span>
              </button>
            </div>
          </div>
        </section>
      </main>
    )
  }

  // MAIN APPLICATION

  return (
    <div className="app-layout">
      <aside className="sidebar">
        <div className="sidebar-brand">
          <LogoMark />
          <div>
            <h2>Debate<em>Tanaw</em></h2>
            <span>Management System</span>
          </div>
        </div>

        <div className="sidebar-label">MAIN MENU</div>

        <nav className="sidebar-nav">
          <button
            className={activePage === 'dashboard' ? 'nav-item active' : 'nav-item'}
            onClick={() => navigate('dashboard')}
          >
            <span className="nav-icon"><NavIcon name="grid" /></span>
            Dashboard
          </button>

          {canManageTeams && (
            <button
              className={activePage === 'teams' ? 'nav-item active' : 'nav-item'}
              onClick={() => navigate('teams')}
            >
              <span className="nav-icon"><NavIcon name="teams" /></span>
              Team Management
            </button>
          )}

          <button
            className={activePage === 'speakers' ? 'nav-item active' : 'nav-item'}
            onClick={() => navigate('speakers')}
          >
            <span className="nav-icon"><NavIcon name="speaker" /></span>
            Speaker Management
          </button>

          {canManageTeams && (
            <button
              className={activePage === 'rounds' ? 'nav-item active' : 'nav-item'}
              onClick={() => navigate('rounds')}
            >
              <span className="nav-icon"><NavIcon name="rounds" /></span>
              Rounds Management
            </button>
          )}
        </nav>

        <div className="sidebar-bottom">
          <div className="profile-card">
            <div className="avatar">
              {user.username?.charAt(0).toUpperCase()}
            </div>
            <div className="profile-info">
              <strong>{user.username}</strong>
              <span>{roleLabel(user.role)}</span>
            </div>
          </div>

          <button
            className="sidebar-logout"
            onClick={logout}
            disabled={loading}
          >
            <LogoutIcon /> {loading ? 'Logging out...' : 'Logout'}
          </button>
        </div>
      </aside>

      <main className="main-area">
        <header className="topbar">
          <div>
            <span className="topbar-label">DEBATE TOURNAMENT</span>
            <strong>Management Portal</strong>
          </div>
          <div className="topbar-user">
            <span className="role-pill">{roleLabel(user.role)}</span>
            <span className="online-dot"></span>
            {user.username}
          </div>
        </header>

        <div className="page-content">
          {isStaging && (
            <div className="staging">STAGING: Development version</div>
          )}

          {error && (
            <div className="error-banner">
              <span>{error}</span>
              <button onClick={() => setError('')} aria-label="Dismiss error">
                ×
              </button>
            </div>
          )}

          {activePage === 'dashboard' && renderDashboard()}
          {activePage === 'teams' && renderTeams()}
          {activePage === 'speakers' && renderSpeakers()}
          {activePage === 'rounds' && renderRounds()}
        </div>
      </main>
    </div>
  )
}

// LOGIN PAGE ICONS AND ARTWORK

function LogoMark() {
  return (
    <svg className="auth-logo-mark" viewBox="0 0 64 60" aria-hidden="true">
      <defs>
        <linearGradient id="lg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ffa43a" />
          <stop offset="1" stopColor="#e8590c" />
        </linearGradient>
      </defs>
      <path
        d="M10 4h44a7 7 0 0 1 7 7v26a7 7 0 0 1-7 7H34L18 57V44h-8a7 7 0 0 1-7-7V11a7 7 0 0 1 7-7Z"
        fill="none" stroke="url(#lg)" strokeWidth="4" strokeLinejoin="round"
      />
      <path d="M32 12 17 19v3h30v-3L32 12Z" fill="#fff" />
      <rect x="19" y="25" width="4.5" height="12" rx="1" fill="#fff" />
      <rect x="29.75" y="25" width="4.5" height="12" rx="1" fill="#fff" />
      <rect x="40.5" y="25" width="4.5" height="12" rx="1" fill="#fff" />
      <rect x="15" y="38" width="34" height="3" rx="1.5" fill="#fff" />
    </svg>
  )
}

const iconProps = {
  viewBox: '0 0 24 24', width: 20, height: 20, fill: 'none',
  stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round',
  strokeLinejoin: 'round', 'aria-hidden': true
}

function UserIcon() {
  return (
    <svg {...iconProps}>
      <circle cx="12" cy="8" r="4" />
      <path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7" />
    </svg>
  )
}

function LockIcon() {
  return (
    <svg {...iconProps}>
      <rect x="4.5" y="10.5" width="15" height="10" rx="2.5" />
      <path d="M8 10.5V7.5a4 4 0 0 1 8 0v3" />
    </svg>
  )
}

function EyeIcon({ off }) {
  return (
    <svg {...iconProps} width={22} height={22}>
      <path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z" />
      <circle cx="12" cy="12" r="3" />
      {off && <path d="M4 4l16 16" />}
    </svg>
  )
}

function CrownIcon() {
  return (
    <svg className="demo-icon" viewBox="0 0 32 32" width="30" height="30" aria-hidden="true">
      <path d="M4 11l6 5 6-9 6 9 6-5-2.5 13h-19L4 11Z" fill="#f08a24" />
      <rect x="7" y="25.5" width="18" height="2.5" rx="1.2" fill="#d9690c" />
    </svg>
  )
}

function GroupIcon() {
  return (
    <svg className="demo-icon" viewBox="0 0 36 32" width="34" height="30" aria-hidden="true">
      <circle cx="18" cy="9" r="5" fill="#f08a24" />
      <circle cx="7" cy="12" r="3.6" fill="#f5a04a" />
      <circle cx="29" cy="12" r="3.6" fill="#f5a04a" />
      <path d="M8 27c0-5.5 4.5-9 10-9s10 3.500 10 9v1H8v-1Z" fill="#f08a24" />
      <path d="M0 26c0-3.800 3-6.500 7-6.500 1.300 0 2.500.3 3.500.9C8.600 22.400 7.500 24.600 7.400 27H0v-1Zm36 0c0-3.800-3-6.500-7-6.500-1.300 0-2.500.3-3.500.9 1.900 2 3 4.200 3.100 6.600H36v-1Z" fill="#f5a04a" />
    </svg>
  )
}

function Podium() {
  // one laurel branch: pairs of pointed leaves along a curved stem
  const leaves = []
  for (let i = 0; i < 9; i++) {
    const y = -i * 27
    const x = -Math.sin(i * 0.32) * 26
    const lean = 8 + i * 4.5
    leaves.push(
      <path key={`l${i}`} d="M0 0C9-9 9-26 0-40C-9-26-9-9 0 0Z"
        transform={`translate(${x} ${y}) rotate(${lean - 38})`} />,
      <path key={`r${i}`} d="M0 0C9-9 9-26 0-40C-9-26-9-9 0 0Z"
        transform={`translate(${x} ${y}) rotate(${lean + 34})`} />
    )
  }
  return (
    <svg className="auth-podium" viewBox="0 0 640 400" aria-hidden="true">
      <defs>
        <linearGradient id="pd-top" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#f08a24" />
          <stop offset="1" stopColor="#7a431f" />
        </linearGradient>
        <linearGradient id="pd-body" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#202f66" />
          <stop offset="1" stopColor="#0b1130" />
        </linearGradient>
      </defs>

      <g fill="#8a86b3" opacity=".38" transform="translate(95 400)">{leaves}</g>
      <g fill="#8a86b3" opacity=".38" transform="translate(545 400) scale(-1 1)">{leaves}</g>

      <g fill="none" stroke="#18204d" strokeWidth="8" strokeLinecap="round">
        <path d="M236 178C220 128 238 92 292 76" />
        <path d="M400 178C410 136 396 106 356 92" />
      </g>
      <g fill="#10173b" stroke="#303d78" strokeWidth="2">
        <rect x="282" y="58" width="48" height="20" rx="10" transform="rotate(-20 306 68)" />
        <rect x="342" y="72" width="40" height="18" rx="9" transform="rotate(26 362 81)" />
      </g>

      <path d="M196 190h248l28 26H168l28-26Z" fill="url(#pd-top)" />
      <path d="M168 216h304v14H168z" fill="#f08a24" opacity=".85" />
      <path d="M184 230h272l-20 170H204L184 230Z" fill="url(#pd-body)" />
      <path d="M308 230h24v170h-24z" fill="#0a0f2b" opacity=".55" />
      <path d="M184 230h272" stroke="#f08a24" strokeWidth="2" opacity=".6" />
    </svg>
  )
}

function NavIcon({ name }) {
  const p = { viewBox: '0 0 24 24', width: 19, height: 19, fill: 'none', stroke: 'currentColor',
    strokeWidth: 1.9, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true }
  if (name === 'grid') return (
    <svg {...p}><rect x="3" y="3" width="7.5" height="7.5" rx="2" /><rect x="13.5" y="3" width="7.5" height="7.5" rx="2" /><rect x="3" y="13.5" width="7.5" height="7.5" rx="2" /><rect x="13.5" y="13.5" width="7.5" height="7.5" rx="2" /></svg>
  )
  if (name === 'teams') return (
    <svg {...p}><circle cx="9" cy="8" r="3.5" /><path d="M2.5 20c0-3.6 2.9-6 6.500-6s6.500 2.400 6.500 6" /><circle cx="17.500" cy="9" r="2.600" /><path d="M17.500 14.200c2.500.2 4 2 4 4.800" /></svg>
  )
  if (name === 'speaker') return (
    <svg {...p}><rect x="9" y="2.500" width="6" height="11" rx="3" /><path d="M5.500 11a6.500 6.500 0 0 0 13 0M12 17.500V21M8.500 21h7" /></svg>
  )
  return (
    <svg {...p}><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3.500 2" /></svg>
  )
}

function LogoutIcon() {
  return (
    <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M9 4H5a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h4M16 8l4 4-4 4M20 12H9" />
    </svg>
  )
}