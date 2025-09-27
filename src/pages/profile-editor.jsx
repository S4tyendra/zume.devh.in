import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Save, Plus, X, ArrowLeft, Loader2, CheckCircle2, AlertCircle } from 'lucide-react';
import { getProfileData, saveProfileData } from '../lib/indexedDB';
import { saveProfileToCloud } from '../lib/useApi';
import { Button } from '@/components/animate-ui/components/buttons/button';
import { Input } from '@/components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/animate-ui/components/radix/tabs';
import { 
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
    AlertDialogTrigger,
} from '@/components/animate-ui/components/radix/alert-dialog';
import { Separator } from '@/components/ui/separator';

const ProfileEditor = () => {
    const [profileData, setProfileData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [saveStatus, setSaveStatus] = useState('idle'); // idle, success, error
    const [saveError, setSaveError] = useState(null);
    const navigate = useNavigate();

    useEffect(() => {
        loadProfileData();
    }, []);

    const loadProfileData = async () => {
        try {
            const result = await getProfileData();
            if (result.success) {
                setProfileData(result.data);
            } else {
                // Create default profile structure
                const defaultProfile = await createDefaultProfile();
                setProfileData(defaultProfile);
            }
        } catch (error) {
            console.error('Error loading profile data:', error);
            const defaultProfile = await createDefaultProfile();
            setProfileData(defaultProfile);
        } finally {
            setLoading(false);
        }
    };

    const createDefaultProfile = async () => {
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
    };

    const updateBasicInfo = (field, value) => {
        setProfileData(prev => ({
            ...prev,
            profile: {
                ...prev.profile,
                basics: {
                    ...prev.profile.basics,
                    [field]: value
                }
            }
        }));
    };

    const updateLocationInfo = (field, value) => {
        setProfileData(prev => ({
            ...prev,
            profile: {
                ...prev.profile,
                basics: {
                    ...prev.profile.basics,
                    location: {
                        ...prev.profile.basics.location,
                        [field]: value
                    }
                }
            }
        }));
    };

    const updateSkills = (category, skills) => {
        setProfileData(prev => ({
            ...prev,
            profile: {
                ...prev.profile,
                skills: {
                    ...prev.profile.skills,
                    [category]: skills
                }
            }
        }));
    };

    const addEducation = () => {
        const newEducation = {
            id: Date.now().toString(),
            institution: "",
            degree: "",
            start_date: "",
            end_date: "",
            gpa: ""
        };

        setProfileData(prev => ({
            ...prev,
            profile: {
                ...prev.profile,
                education: [...prev.profile.education, newEducation]
            }
        }));
    };

    const updateEducation = (index, field, value) => {
        setProfileData(prev => ({
            ...prev,
            profile: {
                ...prev.profile,
                education: prev.profile.education.map((edu, i) =>
                    i === index ? { ...edu, [field]: value } : edu
                )
            }
        }));
    };

    const removeEducation = (index) => {
        setProfileData(prev => ({
            ...prev,
            profile: {
                ...prev.profile,
                education: prev.profile.education.filter((_, i) => i !== index)
            }
        }));
    };

    const addWorkExperience = () => {
        const newWork = {
            id: Date.now().toString(),
            company: "",
            position: "",
            start_date: "",
            end_date: null,
            summary: ""
        };

        setProfileData(prev => ({
            ...prev,
            profile: {
                ...prev.profile,
                work_experience: [...prev.profile.work_experience, newWork]
            }
        }));
    };

    const updateWorkExperience = (index, field, value) => {
        setProfileData(prev => ({
            ...prev,
            profile: {
                ...prev.profile,
                work_experience: prev.profile.work_experience.map((work, i) =>
                    i === index ? { ...work, [field]: value } : work
                )
            }
        }));
    };

    const removeWorkExperience = (index) => {
        setProfileData(prev => ({
            ...prev,
            profile: {
                ...prev.profile,
                work_experience: prev.profile.work_experience.filter((_, i) => i !== index)
            }
        }));
    };

    const addProfile = () => {
        const newProfile = {
            id: Date.now().toString(),
            network: "",
            usernames: [],
            link: "",
            data: ""
        };

        setProfileData(prev => ({
            ...prev,
            profile: {
                ...prev.profile,
                basics: {
                    ...prev.profile.basics,
                    profiles: [...prev.profile.basics.profiles, newProfile]
                }
            }
        }));
    };

    const updateProfile = (index, field, value) => {
        setProfileData(prev => ({
            ...prev,
            profile: {
                ...prev.profile,
                basics: {
                    ...prev.profile.basics,
                    profiles: prev.profile.basics.profiles.map((profile, i) =>
                        i === index ? { ...profile, [field]: value } : profile
                    )
                }
            }
        }));
    };

    const removeProfile = (index) => {
        setProfileData(prev => ({
            ...prev,
            profile: {
                ...prev.profile,
                basics: {
                    ...prev.profile.basics,
                    profiles: prev.profile.basics.profiles.filter((_, i) => i !== index)
                }
            }
        }));
    };

    const handleSave = async () => {
        setSaving(true);
        setSaveStatus('idle');
        setSaveError(null);

        try {
            // Update timestamp
            const updatedData = {
                ...profileData,
                app_metadata: {
                    ...profileData.app_metadata,
                    last_saved_timestamp: Math.floor(Date.now() / 1000)
                }
            };

            // Save locally first
            await saveProfileData(updatedData);
            
            // Then save to cloud
            const cloudResult = await saveProfileToCloud(updatedData);
            
            if (cloudResult.success) {
                setSaveStatus('success');
                setProfileData(updatedData);
                setTimeout(() => setSaveStatus('idle'), 3000);
            } else {
                throw new Error(cloudResult.error);
            }
        } catch (error) {
            console.error('Error saving profile:', error);
            setSaveError(error.message);
            setSaveStatus('error');
        } finally {
            setSaving(false);
        }
    };

    const SkillsEditor = ({ category, skills, title, placeholder }) => {
        const [inputValue, setInputValue] = useState('');

        const addSkill = () => {
            if (inputValue.trim()) {
                const newSkills = [...skills, inputValue.trim()];
                updateSkills(category, newSkills);
                setInputValue('');
            }
        };

        const removeSkill = (index) => {
            const newSkills = skills.filter((_, i) => i !== index);
            updateSkills(category, newSkills);
        };

        return (
            <div className="space-y-3">
                <h4 className="text-sm font-medium">{title}</h4>
                <div className="flex gap-2">
                    <Input
                        placeholder={placeholder}
                        value={inputValue}
                        onChange={(e) => setInputValue(e.target.value)}
                        onKeyPress={(e) => {
                            if (e.key === 'Enter') {
                                e.preventDefault();
                                addSkill();
                            }
                        }}
                    />
                    <Button type="button" size="sm" onClick={addSkill}>
                        <Plus className="h-4 w-4" />
                    </Button>
                </div>
                <div className="flex flex-wrap gap-2">
                    {skills.map((skill, index) => (
                        <div key={index} className="bg-secondary text-secondary-foreground px-3 py-1 rounded-full text-sm flex items-center gap-2">
                            {skill}
                            <button
                                onClick={() => removeSkill(index)}
                                className="hover:text-destructive"
                            >
                                <X className="h-3 w-3" />
                            </button>
                        </div>
                    ))}
                </div>
            </div>
        );
    };

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="text-center">
                    <Loader2 className="h-8 w-8 animate-spin text-primary mx-auto mb-4" />
                    <p className="text-muted-foreground">Loading profile data...</p>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-background to-muted p-4">
            <div className="max-w-5xl mx-auto">
                {/* Header */}
                <div className="bg-card text-card-foreground rounded-xl shadow-lg p-6 mb-6 border">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4">
                            <Button 
                                variant="outline" 
                                size="sm"
                                onClick={() => navigate('/dashboard')}
                            >
                                <ArrowLeft className="h-4 w-4 mr-2" />
                                Back to Dashboard
                            </Button>
                            <div>
                                <h1 className="text-2xl font-bold">Edit Profile</h1>
                                <p className="text-muted-foreground">Manage your professional profile data</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-3">
                            {saveStatus === 'success' && <CheckCircle2 className="h-5 w-5 text-green-500" />}
                            {saveStatus === 'error' && <AlertCircle className="h-5 w-5 text-red-500" />}
                            <Button 
                                onClick={handleSave}
                                disabled={saving}
                            >
                                {saving ? (
                                    <>
                                        <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                                        Saving...
                                    </>
                                ) : (
                                    <>
                                        <Save className="h-4 w-4 mr-2" />
                                        Save Changes
                                    </>
                                )}
                            </Button>
                        </div>
                    </div>
                    
                    {saveError && (
                        <div className="mt-4 bg-destructive/10 border border-destructive/20 text-destructive rounded p-3">
                            <p className="text-sm">{saveError}</p>
                        </div>
                    )}
                </div>

                {/* Profile Editor */}
                <div className="bg-card text-card-foreground rounded-xl shadow-lg border">
                    <Tabs defaultValue="basics" className="w-full">
                        <TabsList className="grid w-full grid-cols-5 rounded-none rounded-t-xl">
                            <TabsTrigger value="basics">Basics</TabsTrigger>
                            <TabsTrigger value="education">Education</TabsTrigger>
                            <TabsTrigger value="experience">Experience</TabsTrigger>
                            <TabsTrigger value="skills">Skills</TabsTrigger>
                            <TabsTrigger value="profiles">Profiles</TabsTrigger>
                        </TabsList>

                        <div className="p-6">
                            {/* Basic Information */}
                            <TabsContent value="basics" className="space-y-6">
                                <div className="grid md:grid-cols-2 gap-6">
                                    <div className="space-y-4">
                                        <div>
                                            <label className="text-sm font-medium mb-2 block">Full Name *</label>
                                            <Input
                                                placeholder="e.g. Bongi Satyendra"
                                                value={profileData.profile.basics.name}
                                                onChange={(e) => updateBasicInfo('name', e.target.value)}
                                            />
                                        </div>
                                        <div>
                                            <label className="text-sm font-medium mb-2 block">Professional Label *</label>
                                            <Input
                                                placeholder="e.g. Software Engineer | DevOps & Security"
                                                value={profileData.profile.basics.label}
                                                onChange={(e) => updateBasicInfo('label', e.target.value)}
                                            />
                                        </div>
                                        <div>
                                            <label className="text-sm font-medium mb-2 block">Email (optional)</label>
                                            <Input
                                                placeholder="you@example.com"
                                                type="email"
                                                value={profileData.profile.basics.email}
                                                onChange={(e) => updateBasicInfo('email', e.target.value)}
                                            />
                                        </div>
                                        <div>
                                            <label className="text-sm font-medium mb-2 block">Phone (optional)</label>
                                            <Input
                                                placeholder="+91-xxxxxxxxxx"
                                                value={profileData.profile.basics.phone}
                                                onChange={(e) => updateBasicInfo('phone', e.target.value)}
                                            />
                                        </div>
                                        <div>
                                            <label className="text-sm font-medium mb-2 block">Website (optional)</label>
                                            <Input
                                                placeholder="https://yourwebsite.com"
                                                value={profileData.profile.basics.url}
                                                onChange={(e) => updateBasicInfo('url', e.target.value)}
                                            />
                                        </div>
                                    </div>
                                    <div className="space-y-4">
                                        <h3 className="text-lg font-semibold">Location (optional)</h3>
                                        <div>
                                            <label className="text-sm font-medium mb-2 block">City</label>
                                            <Input
                                                placeholder="e.g. Kota"
                                                value={profileData.profile.basics.location.city}
                                                onChange={(e) => updateLocationInfo('city', e.target.value)}
                                            />
                                        </div>
                                        <div>
                                            <label className="text-sm font-medium mb-2 block">Region/State</label>
                                            <Input
                                                placeholder="e.g. Rajasthan"
                                                value={profileData.profile.basics.location.region}
                                                onChange={(e) => updateLocationInfo('region', e.target.value)}
                                            />
                                        </div>
                                        <div>
                                            <label className="text-sm font-medium mb-2 block">Country Code</label>
                                            <Input
                                                placeholder="e.g. IN"
                                                value={profileData.profile.basics.location.country_code}
                                                onChange={(e) => updateLocationInfo('country_code', e.target.value)}
                                            />
                                        </div>
                                    </div>
                                </div>
                            </TabsContent>

                            {/* Education */}
                            <TabsContent value="education" className="space-y-6">
                                <div className="flex items-center justify-between">
                                    <h3 className="text-lg font-semibold">Education</h3>
                                    <Button onClick={addEducation} size="sm">
                                        <Plus className="h-4 w-4 mr-2" />
                                        Add Education
                                    </Button>
                                </div>
                                
                                <div className="space-y-6">
                                    {profileData.profile.education.map((edu, index) => (
                                        <div key={edu.id || index} className="border rounded-lg p-4">
                                            <div className="flex justify-between items-start mb-4">
                                                <h4 className="font-medium">Education #{index + 1}</h4>
                                                <Button 
                                                    variant="outline" 
                                                    size="sm"
                                                    onClick={() => removeEducation(index)}
                                                >
                                                    <X className="h-4 w-4" />
                                                </Button>
                                            </div>
                                            <div className="grid md:grid-cols-2 gap-4">
                                                <div>
                                                    <label className="text-sm font-medium mb-2 block">Institution</label>
                                                    <Input
                                                        placeholder="e.g. IIIT Kota"
                                                        value={edu.institution}
                                                        onChange={(e) => updateEducation(index, 'institution', e.target.value)}
                                                    />
                                                </div>
                                                <div>
                                                    <label className="text-sm font-medium mb-2 block">Degree</label>
                                                    <Input
                                                        placeholder="e.g. Bachelor of Technology - B.Tech"
                                                        value={edu.degree}
                                                        onChange={(e) => updateEducation(index, 'degree', e.target.value)}
                                                    />
                                                </div>
                                                <div>
                                                    <label className="text-sm font-medium mb-2 block">Start Date</label>
                                                    <Input
                                                        type="date"
                                                        value={edu.start_date}
                                                        onChange={(e) => updateEducation(index, 'start_date', e.target.value)}
                                                    />
                                                </div>
                                                <div>
                                                    <label className="text-sm font-medium mb-2 block">End Date</label>
                                                    <Input
                                                        type="date"
                                                        value={edu.end_date}
                                                        onChange={(e) => updateEducation(index, 'end_date', e.target.value)}
                                                    />
                                                </div>
                                                <div>
                                                    <label className="text-sm font-medium mb-2 block">GPA (optional)</label>
                                                    <Input
                                                        placeholder="e.g. 8.5"
                                                        value={edu.gpa}
                                                        onChange={(e) => updateEducation(index, 'gpa', e.target.value)}
                                                    />
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                    
                                    {profileData.profile.education.length === 0 && (
                                        <div className="text-center py-8 text-muted-foreground">
                                            <p>No education entries yet. Click "Add Education" to get started.</p>
                                        </div>
                                    )}
                                </div>
                            </TabsContent>

                            {/* Work Experience */}
                            <TabsContent value="experience" className="space-y-6">
                                <div className="flex items-center justify-between">
                                    <h3 className="text-lg font-semibold">Work Experience</h3>
                                    <Button onClick={addWorkExperience} size="sm">
                                        <Plus className="h-4 w-4 mr-2" />
                                        Add Experience
                                    </Button>
                                </div>
                                
                                <div className="space-y-6">
                                    {profileData.profile.work_experience.map((work, index) => (
                                        <div key={work.id || index} className="border rounded-lg p-4">
                                            <div className="flex justify-between items-start mb-4">
                                                <h4 className="font-medium">Experience #{index + 1}</h4>
                                                <Button 
                                                    variant="outline" 
                                                    size="sm"
                                                    onClick={() => removeWorkExperience(index)}
                                                >
                                                    <X className="h-4 w-4" />
                                                </Button>
                                            </div>
                                            <div className="space-y-4">
                                                <div className="grid md:grid-cols-2 gap-4">
                                                    <div>
                                                        <label className="text-sm font-medium mb-2 block">Company</label>
                                                        <Input
                                                            placeholder="e.g. IIIT Kota"
                                                            value={work.company}
                                                            onChange={(e) => updateWorkExperience(index, 'company', e.target.value)}
                                                        />
                                                    </div>
                                                    <div>
                                                        <label className="text-sm font-medium mb-2 block">Position</label>
                                                        <Input
                                                            placeholder="e.g. Webmaster"
                                                            value={work.position}
                                                            onChange={(e) => updateWorkExperience(index, 'position', e.target.value)}
                                                        />
                                                    </div>
                                                    <div>
                                                        <label className="text-sm font-medium mb-2 block">Start Date</label>
                                                        <Input
                                                            type="date"
                                                            value={work.start_date}
                                                            onChange={(e) => updateWorkExperience(index, 'start_date', e.target.value)}
                                                        />
                                                    </div>
                                                    <div>
                                                        <label className="text-sm font-medium mb-2 block">End Date (leave empty if current)</label>
                                                        <Input
                                                            type="date"
                                                            value={work.end_date || ''}
                                                            onChange={(e) => updateWorkExperience(index, 'end_date', e.target.value || null)}
                                                        />
                                                    </div>
                                                </div>
                                                <div>
                                                    <label className="text-sm font-medium mb-2 block">Summary</label>
                                                    <textarea
                                                        className="flex min-h-[100px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                                                        placeholder="Describe your role and accomplishments..."
                                                        value={work.summary}
                                                        onChange={(e) => updateWorkExperience(index, 'summary', e.target.value)}
                                                    />
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                    
                                    {profileData.profile.work_experience.length === 0 && (
                                        <div className="text-center py-8 text-muted-foreground">
                                            <p>No work experience entries yet. Click "Add Experience" to get started.</p>
                                        </div>
                                    )}
                                </div>
                            </TabsContent>

                            {/* Skills */}
                            <TabsContent value="skills" className="space-y-8">
                                <h3 className="text-lg font-semibold">Skills</h3>
                                
                                <div className="grid gap-8">
                                    <SkillsEditor
                                        category="languages"
                                        skills={profileData.profile.skills.languages}
                                        title="Programming Languages"
                                        placeholder="e.g. Python, JavaScript, Go"
                                    />
                                    <Separator />
                                    <SkillsEditor
                                        category="frameworks_libraries"
                                        skills={profileData.profile.skills.frameworks_libraries}
                                        title="Frameworks & Libraries"
                                        placeholder="e.g. React, Node.js, FastAPI"
                                    />
                                    <Separator />
                                    <SkillsEditor
                                        category="databases"
                                        skills={profileData.profile.skills.databases}
                                        title="Databases"
                                        placeholder="e.g. MongoDB, PostgreSQL, Redis"
                                    />
                                    <Separator />
                                    <SkillsEditor
                                        category="devops"
                                        skills={profileData.profile.skills.devops}
                                        title="DevOps & Tools"
                                        placeholder="e.g. Docker, AWS, CI/CD"
                                    />
                                    <Separator />
                                    <SkillsEditor
                                        category="platforms"
                                        skills={profileData.profile.skills.platforms}
                                        title="Platforms"
                                        placeholder="e.g. Linux, Windows, macOS"
                                    />
                                    <Separator />
                                    <SkillsEditor
                                        category="other"
                                        skills={profileData.profile.skills.other}
                                        title="Other Skills"
                                        placeholder="e.g. Network Security, OSINT"
                                    />
                                </div>
                            </TabsContent>

                            {/* Social Profiles */}
                            <TabsContent value="profiles" className="space-y-6">
                                <div className="flex items-center justify-between">
                                    <div>
                                        <h3 className="text-lg font-semibold">Social Profiles</h3>
                                        <p className="text-sm text-muted-foreground">Add links to your professional social profiles</p>
                                    </div>
                                    <Button onClick={addProfile} size="sm">
                                        <Plus className="h-4 w-4 mr-2" />
                                        Add Profile
                                    </Button>
                                </div>
                                
                                <div className="space-y-6">
                                    {profileData.profile.basics.profiles.map((profile, index) => (
                                        <div key={profile.id || index} className="border rounded-lg p-4">
                                            <div className="flex justify-between items-start mb-4">
                                                <h4 className="font-medium">Profile #{index + 1}</h4>
                                                <Button 
                                                    variant="outline" 
                                                    size="sm"
                                                    onClick={() => removeProfile(index)}
                                                >
                                                    <X className="h-4 w-4" />
                                                </Button>
                                            </div>
                                            <div className="grid md:grid-cols-2 gap-4">
                                                <div>
                                                    <label className="text-sm font-medium mb-2 block">Network</label>
                                                    <Input
                                                        placeholder="e.g. GitHub, LinkedIn"
                                                        value={profile.network}
                                                        onChange={(e) => updateProfile(index, 'network', e.target.value)}
                                                    />
                                                </div>
                                                <div>
                                                    <label className="text-sm font-medium mb-2 block">Link</label>
                                                    <Input
                                                        placeholder="e.g. https://github.com/username"
                                                        value={profile.link}
                                                        onChange={(e) => updateProfile(index, 'link', e.target.value)}
                                                    />
                                                </div>
                                                <div className="md:col-span-2">
                                                    <label className="text-sm font-medium mb-2 block">Additional Data (optional)</label>
                                                    <textarea
                                                        className="flex min-h-[100px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                                                        placeholder="Paste any additional profile information here..."
                                                        value={profile.data}
                                                        onChange={(e) => updateProfile(index, 'data', e.target.value)}
                                                    />
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                    
                                    {profileData.profile.basics.profiles.length === 0 && (
                                        <div className="text-center py-8 text-muted-foreground">
                                            <p>No social profiles yet. Click "Add Profile" to get started.</p>
                                        </div>
                                    )}
                                </div>
                            </TabsContent>
                        </div>
                    </Tabs>
                </div>
            </div>
        </div>
    );
};

export default ProfileEditor;