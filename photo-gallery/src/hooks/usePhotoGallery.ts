import { Camera, CameraResultType, CameraSource } from '@capacitor/camera';

export function usePhotoGallery(): {
    addNewToGallery: () => Promise<void>;
} {
    const addNewToGallery = async () => {
        const capturedPhoto = await Camera.getPhoto( { 
            resultType: CameraResultType.Uri, // file base results
            source: CameraSource.Camera, // take new photo
            quality: 100, // set quality
        
        })

    };
    return {
        addNewToGallery,
    };
    
}