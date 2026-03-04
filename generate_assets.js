const fs = require('fs');
const path = require('path');

const DATA_FILE = 'data.json';
const FOLDERS = {
    bride: 'bride',
    groom: 'groom',
    gallery: 'gallery',
    bg_video: 'bg_video',
    bg_audio: 'bg_audio'
};

// Valid file extensions
const IMAGE_EXTENSIONS = ['.jpg', '.jpeg', '.png', '.webp', '.gif'];
const VIDEO_EXTENSIONS = ['.mp4', '.webm', '.mov', '.avi'];
const AUDIO_EXTENSIONS = ['.mp3', '.mpeg', '.wav', '.ogg', '.m4a'];

function getFilesInFolder(folderName, extensions) {
    const dirPath = path.join(__dirname, folderName);
    if (!fs.existsSync(dirPath)) {
        console.warn(`Warning: Folder '${folderName}' not found.`);
        return [];
    }

    return fs.readdirSync(dirPath)
        .filter(file => {
            const ext = path.extname(file).toLowerCase();
            // Exclude Zone.Identifier files
            return extensions.includes(ext) && !file.includes('Zone.Identifier');
        })
        .map(file => `${folderName}/${file}`); // Relative path for web
}

function updateData() {
    if (!fs.existsSync(DATA_FILE)) {
        console.error(`Error: ${DATA_FILE} not found.`);
        return;
    }

    const data = JSON.parse(fs.readFileSync(DATA_FILE, 'utf8'));

    // 1. Update Bride Images
    const brideImages = getFilesInFolder(FOLDERS.bride, IMAGE_EXTENSIONS);
    if (brideImages.length > 0) {
        console.log(`Found ${brideImages.length} bride images.`);
        // Assuming first image is the main profile
        data.couple.bride.image = brideImages[0];
    }

    // 2. Update Groom Images
    const groomImages = getFilesInFolder(FOLDERS.groom, IMAGE_EXTENSIONS);
    if (groomImages.length > 0) {
        console.log(`Found ${groomImages.length} groom images.`);
        data.couple.groom.image = groomImages[0];
    }

    // 3. Update Gallery Images
    const galleryImages = getFilesInFolder(FOLDERS.gallery, IMAGE_EXTENSIONS);
    if (galleryImages.length > 0) {
        console.log(`Found ${galleryImages.length} gallery images.`);
        data.gallery = galleryImages;
    }

    // 4. Update Background Video
    const bgVideos = getFilesInFolder(FOLDERS.bg_video, VIDEO_EXTENSIONS);
    if (bgVideos.length > 0) {
        console.log(`Found ${bgVideos.length} background video(s).`);
        // Use the first video file found
        data.media.background_video = bgVideos[0];
    }

    // 5. Update Background Audio
    const bgAudios = getFilesInFolder(FOLDERS.bg_audio, AUDIO_EXTENSIONS);
    if (bgAudios.length > 0) {
        console.log(`Found ${bgAudios.length} background audio(s).`);
        // Use the first audio file found
        data.media.audio = bgAudios[0];
    }

    fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 4));
    console.log('✅ data.json updated successfully!');
}

updateData();
