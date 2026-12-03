
//change imports to include ionfab
import { IonContent,
   IonHeader,
   IonPage, 
   IonTitle, 
   IonToolbar, 
   IonFab, 
   IonFabButton, 
   IonIcon, 
  IonGrid,
  IonRow,
  IonCol,
  
  } from '@ionic/react';
// add icons import to {camera}
import { camera } from 'ionicons/icons';

// This imports the custom hook created in custom folder /hooks
import {usePhotoGallery } from '../hooks/usePhotoGallery';
import './tab2.css';

//below import commented out per tutorial for photo gallery
//import ExploreContainer from '../components/ExploreContainer';
import './Tab2.css';


//ionheader is the top navigation and toolbar
// tab 2 is the title

// ion content is for visual aspects
// add floating camera button with ionicon and ion fab
const Tab2: React.FC = () => {

  const { photos, addNewToGallery } = usePhotoGallery(); 

  // call the custom hook to use the addNewToGallery function   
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

        //add a grid component
        <IonGrid>
          <IonRow>
            {photos.map((photo, index) => (
              <IonCol size="6" key={index}>
                 <img src={photo.webviewPath} alt={`Photo ${index + 1}`} loading="lazy" />
              </IonCol>

                ))}

              </IonRow>
              </IonGrid>


        <IonFab vertical="bottom" horizontal="center" slot="fixed">
          <IonFabButton onClick={() => addNewToGallery()}>
            <IonIcon icon={camera}></IonIcon>
          </IonFabButton>
        </IonFab>


      </IonContent>
    </IonPage>
  );
};

export default Tab2;
