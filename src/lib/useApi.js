const API_BASE = 'http://localhost:8888/api/zume';


export function Token() {
    return localStorage.getItem('token');
}

export function setToken(token) {
    localStorage.setItem('token', token);
}


export async function getUser() {
    const token = Token();
    if (!token) return null;
    const url = `${API_BASE}/me`;
    
    const response  = await fetch(url, {
        headers: {
            'X-API-KEY': token,
        }
    });

    if (!response.ok) {
        return {
            success: false,
            response: await response?.json(),
            status: response.status,
            statusText: response.statusText,
        };
    }

    return {
        success: true,
        response: await response?.json(),
        status: response.status,
        statusText: response.statusText,
    }
}

export async function getMe() {
    const token = Token();
    if (!token) return { success: false, error: 'No token found' };
    
    const url = `${API_BASE}/me`;
    
    const response = await fetch(url, {
        headers: {
            'X-API-KEY': token,
        }
    });

    if (!response.ok) {
        return {
            success: false,
            response: await response?.json(),
            status: response.status,
            statusText: response.statusText,
        };
    }

    return {
        success: true,
        response: await response?.json(),
        status: response.status,
        statusText: response.statusText,
    }
}

export async function getDriveUrl() {
    const token = Token();
    if (!token) return { success: false, error: 'No token found' };
    
    const url = `${API_BASE}/google-drive`;
    
    const response = await fetch(url, {
        headers: {
            'X-API-KEY': token,
        }
    });

    if (!response.ok) {
        return {
            success: false,
            response: await response?.json(),
            status: response.status,
            statusText: response.statusText,
        };
    }

    return {
        success: true,
        response: await response?.json(),
        status: response.status,
        statusText: response.statusText,
    }
}

export async function handleGoogleCallback(code, state) {
    const url = `${API_BASE}/google-callback?code=${encodeURIComponent(code)}&state=${encodeURIComponent(state)}`;
    
    const response = await fetch(url, {
        method: 'GET',
        headers: {
            'Accept': 'application/json, application/problem+json'
        }
    });

    const data = await response.json();

    if (!response.ok) {
        return {
            success: false,
            response: data,
            status: response.status,
            statusText: response.statusText,
        };
    }

    return {
        success: true,
        response: data,
        status: response.status,
        statusText: response.statusText,
    }
}

export async function handleDriveCallback(code, state) {
    const url = `${API_BASE}/drive-callback?code=${encodeURIComponent(code)}&state=${encodeURIComponent(state)}`;
    
    const response = await fetch(url, {
        method: 'GET',
        headers: {
            'Accept': 'application/json, application/problem+json'
        }
    });

    const data = await response.json();

    if (!response.ok) {
        return {
            success: false,
            response: data,
            status: response.status,
            statusText: response.statusText,
        };
    }

    return {
        success: true,
        response: data,
        status: response.status,
        statusText: response.statusText,
    }
}

export async function getLoginUrl() {
    const url = `${API_BASE}/google`;
    const response  = await fetch(url);
    
    if (!response.ok) {
        return {
            success: false,
            response: await response?.json(),
            status: response.status,
            statusText: response.statusText,
        };
    }
    return {
        success: true,
        response: await response?.json(),
        status: response.status,
        statusText: response.statusText,
    }
}

// Google Drive API functions - directly to Google Drive APIs using access token

export async function getDriveAccessToken() {
    const user = await getMe();
    if (!user.success || !user.response.drive_access_token) {
        return null;
    }
    return user.response.drive_access_token;
}

export async function listDriveFiles(query = '', parentId = 'root') {
    const accessToken = await getDriveAccessToken();
    if (!accessToken) {
        return { success: false, error: 'No drive access token' };
    }

    const searchQuery = query ? `${query} and ` : '';
    const fullQuery = `${searchQuery}parents in '${parentId}' and trashed=false`;

    try {
        const response = await fetch(`https://www.googleapis.com/drive/v3/files?q=${encodeURIComponent(fullQuery)}&fields=files(id,name,mimeType,createdTime,modifiedTime)`, {
            headers: {
                'Authorization': `Bearer ${accessToken}`,
            }
        });

        const data = await response.json();

        if (!response.ok) {
            return {
                success: false,
                error: data.error?.message || 'Failed to list files',
                status: response.status
            };
        }

        return {
            success: true,
            files: data.files
        };
    } catch (error) {
        return {
            success: false,
            error: error.message
        };
    }
}

export async function createDriveFolder(name, parentId = 'root') {
    const accessToken = await getDriveAccessToken();
    if (!accessToken) {
        return { success: false, error: 'No drive access token' };
    }

    try {
        const response = await fetch('https://www.googleapis.com/drive/v3/files', {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${accessToken}`,
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                name: name,
                mimeType: 'application/vnd.google-apps.folder',
                parents: [parentId]
            })
        });

        const data = await response.json();

        if (!response.ok) {
            return {
                success: false,
                error: data.error?.message || 'Failed to create folder',
                status: response.status
            };
        }

        return {
            success: true,
            folder: data
        };
    } catch (error) {
        return {
            success: false,
            error: error.message
        };
    }
}

export async function createOrUpdateDriveFile(name, content, parentId = 'root', fileId = null) {
    const accessToken = await getDriveAccessToken();
    if (!accessToken) {
        return { success: false, error: 'No drive access token' };
    }

    try {
        const isUpdate = !!fileId;
        const url = isUpdate 
            ? `https://www.googleapis.com/upload/drive/v3/files/${fileId}?uploadType=media`
            : 'https://www.googleapis.com/upload/drive/v3/files?uploadType=multipart';

        let body, headers;

        if (isUpdate) {
            // For updates, just send the content
            body = content;
            headers = {
                'Authorization': `Bearer ${accessToken}`,
                'Content-Type': 'application/json',
            };
        } else {
            // For new files, use multipart upload
            const boundary = '-------314159265358979323846';
            const delimiter = "\r\n--" + boundary + "\r\n";
            const close_delim = "\r\n--" + boundary + "--";

            const metadata = {
                'name': name,
                'parents': [parentId]
            };

            body = delimiter +
                'Content-Type: application/json\r\n\r\n' +
                JSON.stringify(metadata) + delimiter +
                'Content-Type: application/json\r\n\r\n' +
                content +
                close_delim;

            headers = {
                'Authorization': `Bearer ${accessToken}`,
                'Content-Type': 'multipart/related; boundary="' + boundary + '"',
            };
        }

        const response = await fetch(url, {
            method: isUpdate ? 'PATCH' : 'POST',
            headers: headers,
            body: body
        });

        const data = await response.json();

        if (!response.ok) {
            return {
                success: false,
                error: data.error?.message || 'Failed to create/update file',
                status: response.status
            };
        }

        return {
            success: true,
            file: data
        };
    } catch (error) {
        return {
            success: false,
            error: error.message
        };
    }
}

export async function downloadDriveFile(fileId) {
    const accessToken = await getDriveAccessToken();
    if (!accessToken) {
        return { success: false, error: 'No drive access token' };
    }

    try {
        const response = await fetch(`https://www.googleapis.com/drive/v3/files/${fileId}?alt=media`, {
            headers: {
                'Authorization': `Bearer ${accessToken}`,
            }
        });

        if (!response.ok) {
            const errorData = await response.json();
            return {
                success: false,
                error: errorData.error?.message || 'Failed to download file',
                status: response.status
            };
        }

        const content = await response.text();
        return {
            success: true,
            content: content
        };
    } catch (error) {
        return {
            success: false,
            error: error.message
        };
    }
}

// ZUME-specific functions for managing profile data

const ZUME_FOLDER_NAME = 'ZUME - DO NOT REMOVE';
const INDEX_FILE_NAME = 'index.json';

export async function checkZumeFolder() {
    try {
        const result = await listDriveFiles(`name='${ZUME_FOLDER_NAME}' and mimeType='application/vnd.google-apps.folder'`);
        
        if (!result.success) {
            return result;
        }

        const zumeFolder = result.files.find(file => file.name === ZUME_FOLDER_NAME);
        
        if (zumeFolder) {
            return {
                success: true,
                exists: true,
                folder: zumeFolder
            };
        } else {
            return {
                success: true,
                exists: false,
                folder: null
            };
        }
    } catch (error) {
        return {
            success: false,
            error: error.message
        };
    }
}

export async function createZumeFolder() {
    try {
        const result = await createDriveFolder(ZUME_FOLDER_NAME);
        return result;
    } catch (error) {
        return {
            success: false,
            error: error.message
        };
    }
}

export async function getOrCreateZumeFolder() {
    try {
        // First, check if the folder exists
        const checkResult = await checkZumeFolder();
        
        if (!checkResult.success) {
            return checkResult;
        }

        if (checkResult.exists) {
            return {
                success: true,
                folder: checkResult.folder,
                created: false
            };
        }

        // Folder doesn't exist, create it
        const createResult = await createZumeFolder();
        
        if (!createResult.success) {
            return createResult;
        }

        return {
            success: true,
            folder: createResult.folder,
            created: true
        };
    } catch (error) {
        return {
            success: false,
            error: error.message
        };
    }
}

export async function checkIndexFile(folderId) {
    try {
        const result = await listDriveFiles(`name='${INDEX_FILE_NAME}' and mimeType='application/json'`, folderId);
        
        if (!result.success) {
            return result;
        }

        const indexFile = result.files.find(file => file.name === INDEX_FILE_NAME);
        
        if (indexFile) {
            return {
                success: true,
                exists: true,
                file: indexFile
            };
        } else {
            return {
                success: true,
                exists: false,
                file: null
            };
        }
    } catch (error) {
        return {
            success: false,
            error: error.message
        };
    }
}

export async function createDefaultProfileData() {
    const timestamp = Math.floor(Date.now() / 1000);
    
    return {
        app_metadata: {
            schema_version: "2.0",
            last_saved_timestamp: timestamp
        },
        profile: {
            basics: {
                name: "",
                label: "",
                email: "",
                phone: "",
                url: "",
                location: {
                    city: "",
                    country_code: "",
                    region: ""
                },
                profiles: []
            },
            education: [],
            skills: {
                languages: [],
                frameworks_libraries: [],
                databases: [],
                devops: [],
                platforms: [],
                other: []
            },
            work_experience: []
        },
        integrations: {
            github: {
                username: "",
                last_synced_timestamp: null,
                repositories: []
            }
        },
        resume_projects: []
    };
}

export async function createOrUpdateIndexFile(folderId, profileData = null) {
    try {
        // Check if index file exists
        const checkResult = await checkIndexFile(folderId);
        
        if (!checkResult.success) {
            return checkResult;
        }

        let data;
        let fileId = null;

        if (checkResult.exists) {
            // File exists, download current content
            fileId = checkResult.file.id;
            const downloadResult = await downloadDriveFile(fileId);
            
            if (downloadResult.success) {
                try {
                    const existingData = JSON.parse(downloadResult.content);
                    data = profileData ? { ...existingData, ...profileData } : existingData;
                    data.app_metadata.last_saved_timestamp = Math.floor(Date.now() / 1000);
                } catch (parseError) {
                    // If existing file is corrupted, create new default data
                    data = profileData || await createDefaultProfileData();
                }
            } else {
                data = profileData || await createDefaultProfileData();
            }
        } else {
            // File doesn't exist, create new
            data = profileData || await createDefaultProfileData();
        }

        const content = JSON.stringify(data, null, 2);
        const result = await createOrUpdateDriveFile(INDEX_FILE_NAME, content, folderId, fileId);

        if (result.success) {
            return {
                success: true,
                file: result.file,
                data: data,
                updated: !!fileId,
                created: !fileId
            };
        }

        return result;
    } catch (error) {
        return {
            success: false,
            error: error.message
        };
    }
}

export async function downloadAndSyncProfileData() {
    try {
        // Get or create ZUME folder
        const folderResult = await getOrCreateZumeFolder();
        
        if (!folderResult.success) {
            return folderResult;
        }

        // Check for index file
        const indexResult = await checkIndexFile(folderResult.folder.id);
        
        if (!indexResult.success) {
            return indexResult;
        }

        if (indexResult.exists) {
            // Download the file
            const downloadResult = await downloadDriveFile(indexResult.file.id);
            
            if (!downloadResult.success) {
                return downloadResult;
            }

            try {
                const profileData = JSON.parse(downloadResult.content);
                return {
                    success: true,
                    data: profileData,
                    file: indexResult.file,
                    folder: folderResult.folder
                };
            } catch (parseError) {
                return {
                    success: false,
                    error: 'Failed to parse profile data from Drive'
                };
            }
        } else {
            // No index file exists, return default structure
            const defaultData = await createDefaultProfileData();
            return {
                success: true,
                data: defaultData,
                file: null,
                folder: folderResult.folder,
                isDefault: true
            };
        }
    } catch (error) {
        return {
            success: false,
            error: error.message
        };
    }
}

export async function saveProfileToCloud(profileData) {
    try {
        // Get or create ZUME folder
        const folderResult = await getOrCreateZumeFolder();
        
        if (!folderResult.success) {
            return folderResult;
        }

        // Create or update index file
        const result = await createOrUpdateIndexFile(folderResult.folder.id, profileData);
        
        return result;
    } catch (error) {
        return {
            success: false,
            error: error.message
        };
    }
}