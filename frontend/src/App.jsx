
import { useState } from 'react'
import { api } from './api.js'
import './App.css'

const isStaging = window.location.hostname.includes('-dev.')
const departments = ['BSIT', 'BSBA', 'EDUC', 'BSHM']

export default function App() {
  const [user, setUser] = useState(null)
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')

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
      <main className="login-page">
        {isStaging && <div className="staging">STAGING: Development version</div>}

        <section className="login-card">
          <div className="login-brand">
            <div className="brand-mark">DT</div>
            <p className="eyebrow">DEBATE TOURNAMENT SYSTEM</p>
            <h1>DebateTanaw</h1>
            <p className="page-subtitle">Debate Tournament Pairing System</p>
          </div>

          <form onSubmit={login} className="login-form">
            <h2>Welcome back</h2>
            <p>Sign in to access your dashboard.</p>

            <label>
              Username
              <input
                value={username}
                onChange={e => setUsername(e.target.value)}
                placeholder="Enter your username"
                required
              />
            </label>

            <label>
              Password
              <input
                type="password"
                value={password}
                onChange={e => setPassword(e.target.value)}
                placeholder="Enter your password"
                required
              />
            </label>

            {error && <p className="error-message">{error}</p>}

            <button className="primary-button login-button" disabled={loading}>
              {loading ? 'Logging in...' : 'Sign In'}
            </button>
          </form>

          {/* DEMO ACCOUNTS */}
          <div className="demo-accounts">
            <h3>DEMO ACCOUNTS</h3>

            <div className="demo-account">
              <div className="demo-account-heading">
                <strong>Admin / Tab Director</strong>
                <span>ADMIN</span>
              </div>
              <p>Username: <strong>admin</strong></p>
              <p>Password: <strong>admin123</strong></p>
            </div>

            <div className="demo-account">
              <div className="demo-account-heading">
                <strong>Adjudicator</strong>
                <span>JUDGE</span>
              </div>
              <p>Username: <strong>adjudicator</strong></p>
              <p>Password: <strong>judge123</strong></p>
            </div>
          </div>

          <p className="login-footer">DebateTanaw · Tournament Management</p>
        </section>
      </main>
    )
  }

  // MAIN APPLICATION

  return (
    <div className="app-layout">
      <aside className="sidebar">
        <div className="sidebar-brand">
          <div className="brand-mark">DT</div>
          <div>
            <h2>DebateTanaw</h2>
            <span>Management System</span>
          </div>
        </div>

        <div className="sidebar-label">MAIN MENU</div>

        <nav className="sidebar-nav">
          <button
            className={activePage === 'dashboard' ? 'nav-item active' : 'nav-item'}
            onClick={() => navigate('dashboard')}
          >
            <span className="nav-icon">▦</span>
            Dashboard
          </button>

          {canManageTeams && (
            <button
              className={activePage === 'teams' ? 'nav-item active' : 'nav-item'}
              onClick={() => navigate('teams')}
            >
              <span className="nav-icon">♧</span>
              Team Management
            </button>
          )}

          <button
            className={activePage === 'speakers' ? 'nav-item active' : 'nav-item'}
            onClick={() => navigate('speakers')}
          >
            <span className="nav-icon">♙</span>
            Speaker Management
          </button>

          {canManageTeams && (
            <button
              className={activePage === 'rounds' ? 'nav-item active' : 'nav-item'}
              onClick={() => navigate('rounds')}
            >
              <span className="nav-icon">◷</span>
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
              <span>{user.role}</span>
            </div>
          </div>

          <button
            className="sidebar-logout"
            onClick={logout}
            disabled={loading}
          >
            ↪ {loading ? 'Logging out...' : 'Logout'}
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
