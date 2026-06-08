# 🎲 Hai Phòng & Một Quả Bom — Implementation Spec

> **Game:** Two Rooms and a Boom (Vietnamese: *Hai Phòng & Một Quả Bom*)
> **Project:** BoardHub
> **Status:** Spec — Ready for implementation

---

## 1. Overview

A social deduction party game where players are secretly assigned to two teams (Red vs Blue). Players are split into two physical rooms. Through timed rounds and hostage exchanges, the Blue Team wants the President and Bomber in **different rooms**, while the Red Team wants them in the **same room**.

---

## 2. Player Count & Room Distribution

| Total Players | Blue Team | Red Team |
|---------------|-----------|----------|
| 4             | 2         | 2        |
| 5             | 3         | 2        |
| 6             | 3         | 3        |
| 7             | 4         | 3        |
| 8             | 4         | 4        |

- **Min players:** 4
- **Max players:** 8

### Team Assignment Rules
- Blue Team always has the **President** (one specific blue player)
- Red Team always has the **Bomber** (one specific red player)
- Remaining players are generic teammates with no special powers
- Teams should be as balanced as possible (difference ≤ 1)

### Room Assignment Rules
- Players are randomly split into **Room A** and **Room B**
- Room sizes: as balanced as possible (difference ≤ 1)
- Room assignment is independent of team — a room can have mixed teams

---

## 3. Roles

### Core Roles (only ones in this spec)

| Role | Team | Icon | Description |
|------|------|------|-------------|
| **President** 🏛️ | Blue | `Shield` (blue) | The VIP. Blue wins if President ≠ Bomber's room |
| **Bomber** 💣 | Red | `Bomb` (red) | The threat. Red wins if President = Bomber's room |
| **Blue Agent** 🔵 | Blue | `User` (blue) | Regular blue team member. No special power |
| **Red Agent** 🔴 | Red | `User` (red) | Regular red team member. No special power |

All players know their own team and role. The President and Bomber have no special in-game actions — their identity only matters for the win condition at the end.

---

## 4. Rounds & Timing

**3 rounds** with decreasing durations:

| Round | Duration | Hostages Exchanged |
|-------|----------|--------------------|
| 1     | 4:00     | 1 per room         |
| 2     | 3:00     | 1 per room         |
| 3     | 2:00     | 1 per room         |

### Each Round Flow

```
ROUND START
  │
  ├─ [Discussion Phase] ─── Players talk within their room
  │    Timer counts down (no pause)
  │
  ├─ [Leader Election] ─── Players in each room pick a Leader
  │    (pass device within room → vote/nominate)
  │
  ├─ [Hostage Selection] ─── Leader picks 1 player to send away
  │    Leader CANNOT choose themselves
  │
  └─ [Room Swap] ─── Hostages move to other room
       Timer resets for next round
```

After round 3 ends → **Game Over** (no hostage exchange on round 3 end — actually, standard rules: hostage exchange happens at the end of round 3 too, then check win condition).

**Correction to above:** The hostage exchange happens at the end of EVERY round, including round 3. After the final hostage exchange, check the win condition.

---

## 5. Game Phases (Detailed)

### Phase A: Room Assignment (before round 1)
1. Game starts → players pass device around to see their **room assignment** + **role** + **team**
2. Show screen: "You are in ROOM A" or "You are in ROOM B"
3. Show role (President / Bomber / Blue Agent / Red Agent)
4. Show teammates in the same room (names only, no roles revealed)
5. After all players have seen their info → Round 1 begins

### Phase B: Discussion (per round)
1. App shows the current **Room tab** (Room A or Room B)
2. Timer starts counting down
3. Players within the same physical room pass the device to discuss
4. The app shows: current round number, room name, timer, list of players in this room

### Phase C: Leader Election (per round)
1. When timer expires → enter Leader Election phase
2. App shows list of players in the current room
3. Each player (passing device within the room) taps to vote for who should be Leader
4. After all have voted → player with most votes becomes Leader
5. Tie? Both tied players are highlighted — the device passes between them for a runoff vote

### Phase D: Hostage Selection (per round)
1. Leader sees the screen: "You are the Leader! Choose 1 player to send to the other room"
2. List of all players in the current room, except the Leader themselves (disabled)
3. Leader picks 1 player → confirmed
4. App shows: "[Player] is being sent to the other room!"

### Phase E: Room Swap
1. App shows transition screen: "🔄 Round [N] complete! Exchanging hostages..."
2. The selected player's room assignment flips
3. Next round begins (back to Phase B with updated rooms)

### Phase F: Game Over
After round 3's hostage exchange is complete:
1. **Check win condition:**
   - **Blue Team wins** if President and Bomber are in **different rooms**
   - **Red Team wins** if President and Bomber are in the **same room**
2. **Full role reveal:** Show every player's:
   - Name
   - Team (Blue/Red)
   - Role (President/Bomber/Agent)
   - Final room (Room A or Room B)
3. Highlight the President and Bomber's final rooms with dramatic animation

---

## 6. UI Flow (Single Device, Pass Device)

### Room Tab System
- **The app has two tabs:** "Room A" and "Room B"
- Players physically separate into rooms IRL
- Each room's group passes the device among themselves
- Tap a tab to see info for that room

### What Each Tab Shows
```
┌─ [Room A] ── [Room B] ──────────────────┐
│                                          │
│  🏠 ROOM A                                │
│  Round: 1/3  ·  ⏱️ 3:42                  │
│                                          │
│  👥 Players in this room:                │
│  ┌─────────────────────────────────┐     │
│  │  🟢  Alice                       │     │
│  │  🔴  Bob                         │     │
│  │  🔵  Charlie                     │     │
│  └─────────────────────────────────┘     │
│                                          │
│  When timer ends → [Elect Leader]        │
│                                          │
└──────────────────────────────────────────┘
```

- Each player's dot shows their team color (🟢 = doesn't know yet, will be hidden until reveal)
- Actually: during the game, team colors should NOT be visible on the room screen! Players shouldn't know who's on their team just from looking at the app. The room screen should show neutral player cards.

### Player Card Design (during game)
```
┌─────────────────────┐
│  👤 Alice            │
│  Status: In Room A   │
└─────────────────────┘
```
- No team color visible during the game
- Only role/team visible during the initial assignment screen and the final reveal

### Vote Screen (Leader Election)
```
┌────────────────────────────┐
│  🗳️ VOTE FOR LEADER        │
│  Room A                    │
│                            │
│  Who should be the Leader? │
│                            │
│  ┌──────────────────┐      │
│  │  👤 Alice    [Vote]│    │
│  ├──────────────────┤      │
│  │  👤 Bob      [Vote]│    │
│  ├──────────────────┤      │
│  │  👤 Charlie  [Vote]│    │
│  └──────────────────┘      │
│                            │
│  2/3 voted                 │
└────────────────────────────┘
```

### Hostage Selection Screen (Leader Only)
```
┌────────────────────────────┐
│  👑 YOU ARE THE LEADER     │
│                            │
│  Choose 1 player to send   │
│  to the other room:        │
│                            │
│  ┌──────────────────┐      │
│  │  👤 Alice    [Send]│    │
│  ├──────────────────┤      │
│  │  👤 Bob      [Send]│    │
│  └──────────────────┘      │
│                            │
│  ⛔ You cannot send        │
│     yourself               │
└────────────────────────────┘
```

---

## 7. Color Palette (Game-Specific)

Building on the existing BoardHub dark theme:

| Element | Color | Hex |
|---------|-------|-----|
| Blue Team role icon/text | `#3B82F6` | Blue-500 |
| Blue Team card bg | `#1E3A5F` | Dark blue |
| Blue Team glow | `#3B82F6 15%` | Subtle glow |
| Red Team role icon/text | `#EF4444` | Red-500 |
| Red Team card bg | `#5F1E1E` | Dark red |
| Red Team glow | `#EF4444 15%` | Subtle glow |
| Room A tab accent | `#6366F1` | Indigo (existing accent) |
| Room B tab accent | `#A855F7` | Purple |
| Neutral room player card | `#1A1A24` | Existing bg-tertiary |

---

## 8. Edge Cases

### Ties in Leader Vote
- If two players have equal votes → runoff vote between just those two
- App highlights both tied players and re-polls the room
- Max 3 runoff attempts; if still tied, random pick

### Player Disconnect / Dropout
- Player drops out → mark them as disconnected, they're removed from the game
- Rooms rebalance if needed (optional: just continue with uneven rooms)

### Leader Leaves Before Selecting Hostage
- If the Leader exits the app or can't choose → auto-re-elect a new Leader
- Random pick from remaining room members if needed

### Same Team All in One Room (Edge Case)
- It's possible (and valid!) for all Red players to end up in the same room
- Game continues normally — the win condition still depends on President and Bomber's locations

---

## 9. State Shape

```javascript
{
  gameType: 'tworooms',
  phase: 'room_assignment' | 'discussion' | 'leader_election' | 'hostage_selection' | 'room_swap' | 'game_over',
  round: 1 | 2 | 3,
  players: [
    {
      id: string,
      name: string,
      role: 'president' | 'bomber' | 'blue_agent' | 'red_agent',
      team: 'blue' | 'red',
      room: 'A' | 'B',
      isLeader: boolean,
      leaderVote: string | null,  // playerId they voted for
    }
  ],
  rooms: {
    A: { leader: string | null, players: string[] },  // player IDs
    B: { leader: string | null, players: string[] },
  },
  hostageExchanges: [
    { round: 1, fromRoom: 'A', playerId: string, toRoom: 'B' },
    // ...
  ],
  winner: null | 'blue' | 'red',
  isActive: boolean,
  log: [],
}
```

---

## 10. Files to Create/Modify

### New Files
| File | Purpose |
|------|---------|
| `src/games/tworooms/config.js` | Config: min/max players, round timers, role distribution |
| `src/games/tworooms/engine.js` | Engine: createGame, assignRooms, electLeader, selectHostage, swapRooms, checkWin |
| `src/games/tworooms/components/RoomView.jsx` | Tab-based room view showing players in that room + timer |
| `src/games/tworooms/components/LeaderElection.jsx` | Vote screen for electing a room Leader |
| `src/games/tworooms/components/HostageSelection.jsx` | Leader's hostage pick screen |
| `src/games/tworooms/components/RoomAssignmentReveal.jsx` | Initial room + role reveal (pass device) |

### Modified Files
| File | Change |
|------|--------|
| `src/pages/RoleAssignmentPage.jsx` | Add `tworooms` case to create game + pass room/role info to PassDeviceCover |
| `src/pages/GamePage.jsx` | Add `tworooms` phase handlers and import components |
| `src/pages/GameOverPage.jsx` | Add `tworooms` win message mapping |
| `src/constants/games.js` | Update minPlayers to 4, maxPlayers to 8, update description |
| `src/data/game-rules.js` | Add `tworooms` rules section |

---

## 11. Implementation Order

1. **Config** — `config.js`: role distribution by player count, phase list, timers
2. **Engine** — `engine.js`: core game logic (create, assign, elect, select, swap, check win)
3. **Components** — RoomView, LeaderElection, HostageSelection, RoomAssignmentReveal
4. **RoleAssignmentPage** — Add tworooms support
5. **GamePage** — Add phase handling for tworooms
6. **GameOverPage** — Add win messages
7. **Constants & Data** — Update game config and rules text
8. **Polish** — Animations, transitions, edge case handling
