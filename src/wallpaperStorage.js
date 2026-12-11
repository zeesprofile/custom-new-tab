
const DB_NAME = 'custom-new-tab-db';
const STORE_NAME = 'wallpapers';
const DB_VERSION = 1;

// Open the IndexedDB database
function openDatabase() {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, DB_VERSION);

    request.onupgradeneeded = () => {
      const db = request.result;

      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME, {
          keyPath: 'id',
        });
      }
    };

    request.onsuccess = () => resolve(request.result);

    request.onerror = () => {
      reject(request.error || new Error('Could not open wallpaper database.'));
    };
  });
}

// Save a wallpaper
export async function saveWallpaper(file) {
  const db = await openDatabase();

  try {
    return await new Promise((resolve, reject) => {
      const transaction = db.transaction(STORE_NAME, 'readwrite');
      const store = transaction.objectStore(STORE_NAME);

      const wallpaper = {
        id: crypto.randomUUID(),
        name: file.name,
        image: file,
        createdAt: Date.now(),
      };

      store.add(wallpaper);

      transaction.oncomplete = () => resolve(wallpaper);
      transaction.onerror = () => {
        reject(transaction.error || new Error('Could not save wallpaper.'));
      };
      transaction.onabort = () => {
        reject(transaction.error || new Error('Wallpaper save was cancelled.'));
      };
    });
  } finally {
    db.close();
  }
}

// Retrieve all saved wallpapers
export async function getWallpapers() {
  const db = await openDatabase();

  try {
    return await new Promise((resolve, reject) => {
      const transaction = db.transaction(STORE_NAME, 'readonly');
      const request = transaction.objectStore(STORE_NAME).getAll();

      request.onsuccess = () => {
        resolve(request.result);
      };

      request.onerror = () => {
        reject(request.error || new Error('Could not retrieve wallpapers.'));
      };
    });
  } finally {
    db.close();
  }
}

// Delete a saved wallpaper
export async function deleteWallpaper(id) {
  const db = await openDatabase();

  try {
    return await new Promise((resolve, reject) => {
      const transaction = db.transaction(STORE_NAME, 'readwrite');

      transaction.objectStore(STORE_NAME).delete(id);

      transaction.oncomplete = () => resolve();
      transaction.onerror = () => {
        reject(transaction.error || new Error('Could not delete wallpaper.'));
      };
      transaction.onabort = () => {
        reject(transaction.error || new Error('Wallpaper deletion was cancelled.'));
      };
    });
  } finally {
    db.close();
  }
}
