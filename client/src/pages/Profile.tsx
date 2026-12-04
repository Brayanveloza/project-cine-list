import AboutMe from '../components/AboutMe';
import ProfileCard from '../components/ProfileCard';
import { useCurrentUser } from '../hooks/useCurrentUser';

function Profile() {
  const { currentUser, updateProfile } = useCurrentUser();

  if (!currentUser) return null;

  return (
    <section className="page">
      <h1 className="page__title">Mi perfil</h1>
      <ProfileCard profile={currentUser} onUpdate={updateProfile} />
      <AboutMe bio={currentUser.bio} onSave={(bio) => updateProfile({ bio })} />
    </section>
  );
}

export default Profile;