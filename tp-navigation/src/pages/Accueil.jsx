import ListeTaches from '../ListeTaches';
import Logo from '../Logo';
import LecteurAudio from '../LecteurAudio';
import ListeCourses from '../ListeCourses';
import Galerie from '../Galerie';

function Accueil() {
    const mesCourses = ["backend", "frontend", "FullStuck"];
  return (
    <div>
      <h2>Page d’accueil</h2>
      <ListeCourses courses={mesCourses} />
<Galerie />
      <Logo />
      <LecteurAudio />

      <ListeTaches />
    </div>
  );
}

export default Accueil;