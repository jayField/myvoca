import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import App from './App';
import { AuthProvider } from './auth';
import { RequireAuth } from './components/RequireAuth';
import Account from './pages/Account';
import DeckDetail from './pages/DeckDetail';
import Daily from './pages/Daily';
import DailyDay from './pages/DailyDay';
import DailyTest from './pages/DailyTest';
import Feedback from './pages/Feedback';
import Decks from './pages/Decks';
import Home from './pages/Home';
import Grammar from './pages/Grammar';
import GrammarPoint from './pages/GrammarPoint';
import Kana from './pages/Kana';
import Patterns from './pages/Patterns';
import Numbers from './pages/Numbers';
import Login from './pages/Login';
import Quiz from './pages/Quiz';
import Signup from './pages/Signup';
import Song from './pages/Song';
import Songs from './pages/Songs';
import Speed from './pages/Speed';
import Log from './pages/Log';
import Stats from './pages/Stats';
import Study from './pages/Study';
import PhraseDeck from './pages/PhraseDeck';
import TalkNotes from './pages/TalkNotes';
import './styles.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="login" element={<Login />} />
          <Route path="signup" element={<Signup />} />
          <Route
            element={
              <RequireAuth>
                <App />
              </RequireAuth>
            }
          >
            <Route index element={<Home />} />
            <Route path="study" element={<Study />} />
            <Route path="decks" element={<Decks />} />
            <Route path="daily" element={<Daily />} />
            <Route path="daily/:day" element={<DailyDay />} />
            <Route path="daily/:day/test" element={<DailyTest />} />
            <Route path="daily/:day/today" element={<DailyTest only />} />
            <Route path="talk" element={<TalkNotes />} />
            <Route path="decks/talk" element={<PhraseDeck />} />
            <Route path="decks/:deckId" element={<DeckDetail />} />
            <Route path="kana" element={<Kana />} />
            <Route path="numbers" element={<Numbers />} />
            <Route path="patterns" element={<Patterns />} />
            <Route path="grammar" element={<Grammar />} />
            <Route path="grammar/:id" element={<GrammarPoint />} />
            <Route path="songs" element={<Songs />} />
            <Route path="songs/:songId" element={<Song />} />
            <Route path="quiz" element={<Quiz />} />
            <Route path="speed" element={<Speed />} />
            <Route path="log" element={<Log />} />
            <Route path="stats" element={<Stats />} />
            <Route path="account" element={<Account />} />
            <Route path="feedback" element={<Feedback />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  </StrictMode>,
);
