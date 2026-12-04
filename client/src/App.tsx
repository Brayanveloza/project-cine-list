import { Route, Routes } from 'react-router-dom';
import Layout from './components/Layout';
import ProtectedRoute from './components/ProtectedRoute';
import { CurrentUserContext } from './contexts/CurrentUserContext';
import { NoticeContext } from './contexts/NoticeContext';
import { WatchListContext } from './contexts/WatchListContext';
import { useAuth } from './hooks/useAuth';
import { useNoticeState } from './hooks/useNoticeState';
import { useWatchList } from './hooks/useWatchList';
import About from './pages/About';
import EntryDetail from './pages/EntryDetail';
import Explore from './pages/Explore';
import MyList from './pages/MyList';
import NotFound from './pages/NotFound';
import Profile from './pages/Profile';
import SignIn from './pages/SignIn';
import SignUp from './pages/SignUp';

function App() {
  const noticeState = useNoticeState();
  const currentUserState = useAuth(noticeState.showNotice);
  const watchList = useWatchList(currentUserState.currentUser?._id ?? null, noticeState.showNotice);

  return (
    <NoticeContext.Provider value={noticeState}>
      <CurrentUserContext.Provider value={currentUserState}>
        <WatchListContext.Provider value={watchList}>
          <Routes>
            <Route element={<Layout />}>
              <Route path="/" element={<Explore />} />
              <Route path="/about" element={<About />} />
              <Route path="/signin" element={<SignIn />} />
              <Route path="/signup" element={<SignUp />} />
              <Route element={<ProtectedRoute />}>
                <Route path="/my-list" element={<MyList />} />
                <Route path="/my-list/:entryId" element={<EntryDetail />} />
                <Route path="/profile" element={<Profile />} />
              </Route>
              <Route path="*" element={<NotFound />} />
            </Route>
          </Routes>
        </WatchListContext.Provider>
      </CurrentUserContext.Provider>
    </NoticeContext.Provider>
  );
}

export default App;