# 🦎 The Chameleon — Implementation Spec

> **Game:** The Chameleon (Vietnamese: *Tắc Kè Hoa*)
> **Project:** BoardHub
> **Status:** Spec — Ready for implementation

---

## 1. Overview

A social deduction word game where one player is the **Chameleon** — they don't know the secret word. Everyone else knows the word and takes turns giving **one-word clues**. The Chameleon listens and tries to blend in. After the clue round, players vote on who the Chameleon is. If caught, the Chameleon gets one final chance to guess the secret word and escape.

> **Inspired by:** Big Potato Games' *The Chameleon*

---

## 2. Player Count

| Total Players | Chameleons | Non-Chameleons |
|---------------|------------|----------------|
| 3             | 1          | 2              |
| 4             | 1          | 3              |
| 5             | 1          | 4              |
| 6             | 1          | 5              |
| 7             | 1          | 6              |
| 8             | 1          | 7              |

- **Min players:** 3
- **Max players:** 8
- Always exactly **1 Chameleon** per round

---

## 3. Roles

| Role | Icon | Description |
|------|------|-------------|
| **🦎 Chameleon** | `Eye` (purple) | Does NOT know the secret word. Must bluff through 1-word clues, then either avoid being caught or guess the word correctly |
| **👤 Player** | `User` (green) | Knows the secret word. Gives a 1-word clue that hints at the word without being too obvious |

### Role Assignment
- Chameleon is chosen **randomly** at the start of each game
- All non-Chameleon players see the **secret word** displayed during role assignment
- The Chameleon sees a message like: **"Bạn là TẮC KÈ HOA! 🦎\n\nBạn KHÔNG biết từ bí mật. Hãy lắng nghe gợi ý của mọi người và cố gắng hòa nhập!"**
- Non-Chameleons see: **"📍 Từ bí mật: [word]\n\nHãy đưa ra 1 từ gợi ý liên quan đến từ này khi đến lượt bạn!"**

---

## 4. Word Bank

A new word bank with **5 categories** (as chosen):

| Category | Words (at least 12 each) |
|----------|-------------------------|
| 🍔 **Food & Drink** | Pizza, Sushi, Coffee, Burger, Ice Cream, Chocolate, Pasta, Pancake, Smoothie, Barbecue, Taco, Pho, Salad, Curry, Ramen |
| 🐾 **Animals** | Elephant, Penguin, Dolphin, Eagle, Tiger, Octopus, Koala, Chameleon, Butterfly, Crocodile, Flamingo, Panda, Cheetah, Jellyfish, Owl |
| ⚽ **Sports** | Football, Basketball, Swimming, Tennis, Boxing, Cycling, Skiing, Yoga, Surfing, Archery, Fencing, Badminton, Wrestling, Golf, Volleyball |
| 💼 **Jobs** | Doctor, Pilot, Chef, Firefighter, Detective, Astronaut, Teacher, Artist, Engineer, Musician, Journalist, Athlete, Scientist, Lawyer, Nurse |
| 🤖 **Technology** | Robot, Internet, Smartphone, Drone, Keyboard, Headphone, Camera, Microchip, Solar Panel, Video Game, Rocket, Printer, Scanner, Database, Drone |

- **Total:** ~75+ words
- Each game: **1 random word** is chosen from the entire bank
- The word is **only shown at role assignment** — non-Chameleons must remember it
- No timer for clue-giving — players discuss at their own pace

---

## 5. Game Flow

```
GAME START
  │
  ├─ [1. Role Assignment] ─── Pass device around
  │    Each player sees: secret word (if not Chameleon) or Chameleon status
  │    Click "Tôi là [name]" → Click "Xem vai trò" → See role → Pass to next
  │
  ├─ [2. Clue Phase] ─── Pass device clockwise
  │    No timer. Each player gives exactly ONE word.
  │    App shows: "Đến lượt [player name]! Hãy đưa ra 1 từ gợi ý."
  │    Player types their 1-word clue → Confirms → Pass to next
  │    The secret word is NOT shown on screen during this phase
  │
  ├─ [3. Discussion] ─── Group discusses freely (no device needed)
  │    App shows: all clues given so players can reference them
  │    No timer — discuss until ready to vote
  │
  ├─ [4. Voting] ─── Pass device, each player votes
  │    App shows list of all players (excluding the voter)
  │    "Ai là Tắc Kè Hoa?" → Vote for 1 person or "Bỏ qua"
  │
  ├─ [5. Verdict] ─── Person with most votes is revealed
  │    If votes tied → runoff between tied players
  │    → If correct (Chameleon caught): Go to Final Guess
  │    → If incorrect (innocent caught): Chameleon wins immediately
  │
  └─ [6. Final Guess] ─── (only if Chameleon is caught)
       Chameleon sees a list of words (the full word bank)
       → Guesses correctly: Chameleon escapes and wins
       → Guesses wrong: Non-Chameleons win
```

---

## 6. Game Phases (Detailed)

### Phase 1: Role Assignment
- Same pass-device pattern as existing games (PassDeviceCover or custom reveal)
- **Non-Chameleon sees:** Secret word displayed prominently + instructions to give 1-word clues
- **Chameleon sees:** "Bạn là TẮC KÈ HOA!" message + instructions to bluff
- All players must tap to reveal, then pass to next player

### Phase 2: Clue Phase
- No timer — players pass the device around at their own pace
- The app shows: current player's name + prompt "Hãy nhập 1 từ gợi ý"
- Text input field — ONLY 1 word allowed (enforce with validation)
- After typing → confirm → the clue is recorded
- **The secret word is NOT visible during this phase** on any screen
- App shows a running list of given clues so far:
  ```
  📋 Các gợi ý đã đưa ra:
  1. Huy: 🍕
  2. Lan: 🇮🇹
  3. Minh: 🔥 (đang đến lượt)
  ```
- After all players have given their clue → proceed to Discussion

### Phase 3: Discussion
- The app shows the full list of all clues given (player name → clue word)
- No timer — players discuss freely without the device
- When ready, tap "⏳ Sẵn sàng bỏ phiếu" → enters Voting phase
- Players can reference the clue list during discussion

### Phase 4: Voting
- Pass the device around — each player votes for who they think is the Chameleon
- App shows: list of all OTHER players (voter cannot vote for themselves)
- Also: "Bỏ qua" option if truly unsure
- After all have voted → go to Verdict

### Phase 5: Verdict
- App shows the voting results:
  - Who got the most votes
  - Reveal that player's role (Chameleon or not)
- **If the accused IS the Chameleon:** Enter Final Guess phase
- **If the accused is NOT the Chameleon:** Chameleon wins immediately

### Phase 6: Final Guess (conditional)
- Only activates if the Chameleon was correctly identified
- Chameleon sees a grid/list of words from the current game's category (or a subset of the word bank)
- Chameleon taps one word to guess
- **If correct:** Chameleon escapes → Chameleon wins
- **If wrong:** Chameleon loses → Non-Chameleons win

### Phase 7: Game Over — Full Reveal
- Show: secret word, who the Chameleon was, all players' roles
- Show all the clues given with player names
- Win message:
  - **🦎 Chameleon wins:** "Tắc Kè Hoa chiến thắng!" 
  - **👥 Non-Chameleons win:** "Mọi người chiến thắng!"

---

## 7. UI/UX Details

### Device Passing Pattern
Follows the same pattern as existing games (PassDeviceCover):
1. **Cover screen:** "Đưa máy cho [player name]" → "Tôi là [name]" button
2. **Role reveal:** Blurred → tap "Xem vai trò" → show role
3. **Pass:** "Đã nhớ, chuyển máy" → next player

### Clue Input Screen
```
┌─────────────────────────────┐
│  🦎 TẮC KÈ HOA              │
│                             │
│  Đến lượt: Minh             │
│                             │
│  Nhập 1 từ gợi ý:           │
│  ┌─────────────────────┐    │
│  │                     │    │
│  └─────────────────────┘    │
│                             │
│  📋 Các gợi ý trước:        │
│  Huy: 🍕                    │
│  Lan: 🇮🇹                    │
│                             │
│  [    Xác nhận    ]         │
└─────────────────────────────┘
```

### Voting Screen
```
┌─────────────────────────────┐
│  🗳️ BỎ PHIẾU                │
│                             │
│  Đến lượt: Minh             │
│                             │
│  Ai là Tắc Kè Hoa?          │
│                             │
│  ┌─────────────────────┐    │
│  │  👤 Huy             │    │
│  │  👤 Lan             │    │
│  │  👤 Nam             │    │
│  └─────────────────────┘    │
│                             │
│  [  Bỏ qua  ] [  Vote  ]   │
└─────────────────────────────┘
```

### Voting Results / Verdict Screen
- Dramatic reveal with animation
- "🔍 Kết quả bỏ phiếu: [player name]!" 
- Flip card animation to reveal role

### Final Guess Screen (Chameleon only)
```
┌─────────────────────────────┐
│  🦎 Bạn là TẮC KÈ HOA!      │
│                             │
│  Mọi người đã tìm ra bạn!   │
│  Hãy đoán từ bí mật:        │
│                             │
│  ┌──────┐ ┌──────┐ ┌──────┐│
│  │ Pizza│ │Tennis│ │Doctor││
│  ├──────┤ ├──────┤ ├──────┤│
│  │ Robot│ │ Sushi│ │ Eagle││
│  └──────┘ └──────┘ └──────┘│
│         ...                │
└─────────────────────────────┘
```

### Game Over Screen
- Full player list with role reveal:
  - Show each player's name, role (Chameleon or Player), their clue word
  - Highlight the Chameleon
- Show the secret word prominently
- Show win/loss message

---

## 8. Color Palette

| Element | Color | Hex |
|---------|-------|-----|
| Chameleon theme | Green/Purple | `#22C55E` / `#A855F7` |
| Chameleon role text | Purple | `#A855F7` |
| Player role text | Green | `#22C55E` |
| Secret word highlight | Gold | `#F59E0B` |
| Clue cards bg | Subtle gray | `#1A1A24` |
| Category badge | Per category | Varies |

---

## 9. Edge Cases

### Tie in Voting
- If two or more players get the same number of votes → **runoff vote** between just those tied players
- Pass device among those tied players for a revote
- Max 2 runoff attempts; if still tied → no one is accused → Chameleon wins

### Only 3 Players
- Works fine — 2 non-Chameleons, 1 Chameleon
- Clue phase is quick (2 clues)
- Voting has only 2 suspects

### Player Gives No Clue
- They must give exactly 1 word — the app enforces this with validation
- If they try to skip, the button is disabled until they type something

### Chameleon as First Voter
- They can vote for anyone — strategically vote for someone else to avoid suspicion
- Chameleon might also vote "Bỏ qua" to stay under the radar

### Player Count of 3
- 2 non-Chameleons give clues, then the Chameleon gives a bluff clue
- Works naturally — minimal but playable

---

## 10. State Shape

```javascript
{
  gameType: 'chameleon',
  phase: 'role_assignment' | 'clue' | 'discussion' | 'voting' | 'verdict' | 'final_guess' | 'game_over',
  round: 1,
  players: [
    {
      id: string,
      name: string,
      role: 'chameleon' | 'player',
      isChameleon: boolean,
      isAlive: true,
      clue: string | null,  // their 1-word clue
      vote: string | null,  // playerId they voted for
    }
  ],
  secretWord: {
    text: string,
    category: string,
  },
  wordBank: [...all words for the final guess screen],
  currentClueIndex: number,  // whose turn it is to give clue
  currentVoterIndex: number,  // whose turn it is to vote
  clues: [
    { playerId: string, playerName: string, word: string }
  ],
  voteTally: { playerId: count },
  accusedPlayerId: string | null,
  winner: null | 'chameleon' | 'players',
  isActive: boolean,
  log: [],
}
```

---

## 11. Files to Create

### Config
| File | Purpose |
|------|---------|
| `src/games/chameleon/config.js` | Config: min/max players, word bank with categories and words |

### Engine
| File | Purpose |
|------|---------|
| `src/games/chameleon/engine.js` | createChameleonGame, recordClue, recordVote, resolveVerdict, checkFinalGuess, checkWin |

### Components
| File | Purpose |
|------|---------|
| `src/games/chameleon/components/ClueInput.jsx` | 1-word text input screen with clue history |
| `src/games/chameleon/components/ChameleonVoting.jsx` | Pass-device voting screen |
| `src/games/chameleon/components/FinalGuessGrid.jsx` | Word grid for Chameleon's final guess |
| `src/games/chameleon/components/VerdictReveal.jsx` | Dramatic vote result + role reveal |

### Modifications to Existing Files
| File | Change |
|------|--------|
| `src/constants/games.js` | Add chameleon game entry (3-8 players) |
| `src/data/game-rules.js` | Add chameleon rules section |
| `src/pages/RoleAssignmentPage.jsx` | Add `chameleon` case with secret word |
| `src/pages/GamePage.jsx` | Add chameleon phase handlers |
| `src/pages/GameOverPage.jsx` | Add chameleon win result + clue display |

---

## 12. Implementation Order

1. **Config** — `config.js`: word bank with 5 categories × 15 words, role assignment table
2. **Engine** — `engine.js`: createGame, recordClue, recordVote (pass device), resolveVerdict, checkFinalGuess
3. **Components** — ClueInput, ChameleonVoting, FinalGuessGrid, VerdictReveal
4. **RoleAssignmentPage** — Add chameleon support (show secret word to non-Chameleons)
5. **GamePage** — Add all chameleon phase handling
6. **GameOverPage** — Add chameleon win messages + full reveal
7. **Constants & Data** — Update game config and rules text
