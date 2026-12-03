
//change imports to include ionfab
import { IonContent, IonHeader, IonPage, IonTitle, IonToolbar, IonFab, IonFabButton, IonIcon } from '@ionic/react';
// add icons import to {camera}
import { camera } from 'ionicons/icons';

//below import commented out per tutorial for photo gallery
//import ExploreContainer from '../components/ExploreContainer';
import './Tab2.css';


//ionheader is the top navigation and toolbar
// tab 2 is the title

// ion content is for visual aspects
// add floating camera button with ionicon and ion fab
const Tab2: React.FC = () => {
  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>Photo Gallery</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent fullscreen>
        <IonHeader collapse="condense">
          <IonToolbar>
            <IonTitle size="large">Tab 2</IonTitle>
          </IonToolbar>
        </IonHeader>


        <IonFab vertical="bottom" horizontal="center" slot="fixed">
          <IonFabButton>
            <IonIcon icon={camera}></IonIcon>
          </IonFabButton>
        </IonFab>


      </IonContent>
    </IonPage>
  );
};

export default Tab2;
