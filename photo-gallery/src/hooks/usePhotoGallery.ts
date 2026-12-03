import type { Photo } from '@capacitor/camera'; // Import the type describing a photo returned by the camera.
import { Camera, CameraResultType, CameraSource } from '@capacitor/camera'; // Import the camera API and its result/source options.
import { Filesystem, Directory } from '@capacitor/filesystem'; // Import APIs for saving and reading photo files.
import { Preferences } from '@capacitor/preferences'; // Import key-value storage for saving the photo list.
import { useState, useEffect } from 'react'; // Import React hooks for state and lifecycle behavior.

export function usePhotoGallery(): { // Define the hook and the shape of the object it returns.
  addNewToGallery: () => Promise<void>; // Declare an async function that adds a photo to the gallery.
  photos: UserPhoto[]; // Declare the list of photos returned by the hook.
} { // Begin the body of the custom hook.
  const [photos, setPhotos] = useState<UserPhoto[]>([]); // Store the gallery photos in React state, starting with an empty list.

  const PHOTO_STORAGE = 'photos'; // Set the Preferences key used to store the photo list.

  useEffect(() => { // Run this effect after the component using the hook first renders.
    const loadSaved = async () => { // Define an async function to restore previously saved photos.
      const { value: photoList } = await Preferences.get({ key: PHOTO_STORAGE }); // Read the saved photo-list JSON from Preferences.
      const photosInPreferences = (photoList ? JSON.parse(photoList) : []) as UserPhoto[]; // Parse saved JSON, or use an empty list if none exists.

      for (const photo of photosInPreferences) { // Process each saved photo so it can be displayed again.
        const file = await Filesystem.readFile({ // Read the photo's image data from the device filesystem.
          path: photo.filepath, // Use the saved file path to locate this photo.
          directory: Directory.Data, // Look for the file in the app's data directory.
        }); // Finish reading the file.
        photo.webviewPath = `data:image/jpeg;base64,${file.data}`; // Make the file data usable as an image source in the web view.
      } // Finish restoring the display path for every saved photo.

      setPhotos(photosInPreferences); // Put the restored photos into React state.
    }; // Finish defining the saved-photo loader.

    loadSaved(); // Start loading saved photos when the effect runs.
  }, []); // Use an empty dependency list so the effect runs only on mount.

  const addNewToGallery = async () => { // Define the function that captures and saves a new photo.
    // Take a photo with the device camera.
    const capturedPhoto = await Camera.getPhoto({ // Open the camera and wait for the user to take a photo.
      resultType: CameraResultType.Uri, // Request a URI for the captured image.
      source: CameraSource.Camera, // Capture a new image using the camera.
      quality: 100, // Request the highest image quality.
    }); // Finish the camera request and receive the captured photo.

    const fileName = new Date().getTime() + '.jpeg'; // Create a unique filename using the current timestamp.
    // Save the picture and add it to photo collection.
    const savedImageFile = await savePicture(capturedPhoto, fileName); // Persist the image file and get its gallery metadata.

    const newPhotos = [savedImageFile, ...photos]; // Add the new photo before the existing photos.
    setPhotos(newPhotos); // Update the visible gallery with the new list.

    Preferences.set({ key: PHOTO_STORAGE, value: JSON.stringify(newPhotos) }); // Save the updated photo list as JSON in Preferences.
  }; // Finish defining the add-to-gallery function.

  const savePicture = async (photo: Photo, fileName: string): Promise<UserPhoto> => { // Define a helper that writes a captured photo and returns its metadata.
    const base64Data = await base64FromPath(photo.webPath!); // Convert the photo's web path to base64; ! asserts the path is present.

    const savedFile = await Filesystem.writeFile({ // Write the image data to persistent app storage.
      path: fileName, // Save the image under the generated filename.
      data: base64Data, // Store the image contents as base64 data.
      directory: Directory.Data, // Store the file in the app's data directory.
    }); // Finish writing the image file.


    return { // Return the identifying and display information for the saved photo.
      filepath: fileName, // Keep the filename so the image can be read from storage later.
      webviewPath: photo.webPath, // Keep the camera URI for displaying the image now.
    }; // Finish the photo metadata object.
  }; // Finish defining the photo-saving helper.

  const base64FromPath = async (path: string): Promise<string> => { // Define a helper that converts an image URI to a base64 data URL.
    const response = await fetch(path); // Fetch the image data from its URI.
    const blob = await response.blob(); // Convert the response into a binary Blob.
    return new Promise((resolve, reject) => { // Wrap FileReader's event-based API in a Promise.
      const reader = new FileReader(); // Create a reader to convert the Blob to a data URL.
      reader.onerror = reject; // Reject the Promise if reading the image fails.
      reader.onload = () => { // Handle the result when reading finishes.
        if (typeof reader.result === 'string') { // Check that FileReader returned a string data URL.
          resolve(reader.result); // Fulfill the Promise with the base64 data URL.
        } else { // Handle an unexpected non-string FileReader result.
          reject('method did not return a string'); // Reject because the result cannot be used as a data URL.
        } // Finish checking the FileReader result type.
      }; // Finish setting the FileReader completion handler.
      reader.readAsDataURL(blob); // Begin reading the Blob as a base64 data URL.
    }); // Finish constructing and return the conversion Promise.
  }; // Finish defining the URI-to-base64 helper.

  return { // Return the hook's public values to the component using it.
    addNewToGallery, // Expose the function that captures and saves a photo.
    photos, // Expose the current list of photos.
  }; // Finish the object returned by the hook.
} // Finish the custom hook.

export interface UserPhoto { // Define the data stored for each gallery photo.
  filepath: string; // Store the photo's filename in the app's filesystem.
  webviewPath?: string; // Optionally store a URI or data URL used to display the photo.
} // Finish the UserPhoto interface.