'use client'

import {
    Box,
    Heading,
    Container,
    Stack,
    Text,
    Avatar,
    Button,
    FormControl,
    FormLabel,
    Input,
    Textarea,
    Select,
    SimpleGrid,
    Divider,
    Flex,
    Spinner,
    Center,
} from '@chakra-ui/react';
import { useState, useEffect } from 'react';
import Navbar from '@/components/Navbar/Navbar';
import Footer from '@/components/Footer/Footer';
import { api } from '@/lib/api';
import { useAuth } from '@/context/AuthContext';

export default function ProfilePage() {
    const { user, token, loading: authLoading } = useAuth();
    const [profile, setProfile] = useState(null);
    const [loading, setLoading] = useState(true);
    const [isEditing, setIsEditing] = useState(false);
    const [formData, setFormData] = useState({ firstName: '', lastName: '', bio: '', dob: '', gender: '' });
    const [selectedFile, setSelectedFile] = useState(null);

    useEffect(() => {
        if (!token) return;
        const fetchProfile = async () => {
            try {
                const data = await api.get('/user/my-profile', token);
                const p = data[0] || {};
                setProfile(p);
                setFormData({
                    firstName: p.firstName || '',
                    lastName: p.lastName || '',
                    bio: p.bio || '',
                    dob: p.dob || '',
                    gender: p.gender || 'other'
                });
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        };
        fetchProfile();
    }, [token]);

    const handleUpdate = async (e) => {
        e.preventDefault();
        const data = new FormData();
        data.append('firstName', formData.firstName);
        data.append('lastName', formData.lastName);
        data.append('email', user?.email);
        data.append('dob', formData.dob || '1990-01-01');
        data.append('gender', formData.gender);
        data.append('bio', formData.bio);
        if (selectedFile) data.append('dp', selectedFile);

        try {
            const updated = await api.patch('/user/update-me', data, token, true);
            setProfile(updated.user);
            setIsEditing(false);
            alert("Profile updated successfully!");
        } catch (err) {
            alert(err.message);
        }
    };

    if (authLoading) return (
        <Box minH="100vh" display="flex" flexDirection="column">
            <Navbar />
            <Center flex="1">
                <Spinner color="purple.500" size="xl" />
            </Center>
            <Footer />
        </Box>
    );

    if (!user && !loading) return (
        <Box minH="100vh" display="flex" flexDirection="column">
            <Navbar />
            <Container py={20} flex="1">
                <Text>Please log in.</Text>
            </Container>
            <Footer />
        </Box>
    );

    return (
        <Box minH="100vh" display="flex" flexDirection="column">
            <Navbar />
            <Container maxW="container.xl" py={12} flex="1">
                <Flex direction={{ base: 'column', md: 'row' }} gap={10} mb={12} align="center">
                    <Avatar
                        size="2xl"
                        name={profile?.firstName ? `${profile.firstName} ${profile.lastName}` : user?.email || 'Student'}
                        src={profile?.dp ? `http://localhost:3000/${profile.dp}` : undefined}
                    />
                    <Stack spacing={2} justify="center">
                        <Heading size="xl">
                            {profile?.firstName ? `${profile.firstName} ${profile.lastName}` : 'Guest Student'}
                        </Heading>
                        <Text color="gray.600">{user?.email}</Text>
                        <Button colorScheme="purple" variant="outline" size="sm" onClick={() => setIsEditing(!isEditing)} maxW="fit-content">
                            {isEditing ? 'Cancel Edit' : 'Edit Profile'}
                        </Button>
                    </Stack>
                </Flex>

                <Divider mb={10} />

                {isEditing ? (
                    <Box maxW="600px">
                        <Stack spacing={6} as="form" onSubmit={handleUpdate}>
                            <SimpleGrid columns={2} spacing={4}>
                                <FormControl isRequired>
                                    <FormLabel>First Name</FormLabel>
                                    <Input value={formData.firstName} onChange={(e) => setFormData({ ...formData, firstName: e.target.value })} />
                                </FormControl>
                                <FormControl isRequired>
                                    <FormLabel>Last Name</FormLabel>
                                    <Input value={formData.lastName} onChange={(e) => setFormData({ ...formData, lastName: e.target.value })} />
                                </FormControl>
                            </SimpleGrid>
                            <FormControl>
                                <FormLabel>Bio</FormLabel>
                                <Textarea value={formData.bio} onChange={(e) => setFormData({ ...formData, bio: e.target.value })} />
                            </FormControl>
                            <SimpleGrid columns={2} spacing={4}>
                                <FormControl isRequired>
                                    <FormLabel>Date of Birth</FormLabel>
                                    <Input type="date" value={formData.dob} onChange={(e) => setFormData({ ...formData, dob: e.target.value })} />
                                </FormControl>
                                <FormControl isRequired>
                                    <FormLabel>Gender</FormLabel>
                                    <Select value={formData.gender} onChange={(e) => setFormData({ ...formData, gender: e.target.value })}>
                                        <option value="male">Male</option>
                                        <option value="female">Female</option>
                                        <option value="other">Other</option>
                                    </Select>
                                </FormControl>
                            </SimpleGrid>
                            <FormControl>
                                <FormLabel>Profile Picture</FormLabel>
                                <Input type="file" p={1} onChange={(e) => setSelectedFile(e.target.files[0])} accept="image/*" />
                            </FormControl>
                            <Button type="submit" colorScheme="purple" size="lg">Save Changes</Button>
                        </Stack>
                    </Box>
                ) : (
                    <SimpleGrid columns={{ base: 1, md: 2 }} spacing={10}>
                        <Stack spacing={8}>
                            <Box>
                                <Heading size="md" mb={4}>About Me</Heading>
                                <Text p={4} bg="gray.50" borderRadius="md">
                                    {profile?.bio || 'You haven\'t added a bio yet.'}
                                </Text>
                            </Box>
                            <SimpleGrid columns={2} spacing={4}>
                                <Box>
                                    <Text fontWeight="bold" color="gray.500" fontSize="sm">Birth Date</Text>
                                    <Text fontWeight="600">{profile?.dob || 'Not set'}</Text>
                                </Box>
                                <Box>
                                    <Text fontWeight="bold" color="gray.500" fontSize="sm">Gender</Text>
                                    <Text fontWeight="600" textTransform="capitalize">{profile?.gender || 'Not set'}</Text>
                                </Box>
                            </SimpleGrid>
                        </Stack>

                        <Stack spacing={8}>
                            <Heading size="md">My Certificates</Heading>
                            <Box p={6} border="1px solid" borderColor="gray.200" borderRadius="lg" bg="white">
                                <Stack direction="row" justify="space-between" align="center">
                                    <Box>
                                        <Text fontWeight="800">Fullstack Web Development</Text>
                                        <Text fontSize="sm" color="gray.500">Issued March 2026</Text>
                                    </Box>
                                    <Button colorScheme="purple" size="sm">Download</Button>
                                </Stack>
                            </Box>
                        </Stack>
                    </SimpleGrid>
                )}
            </Container>
            <Footer />
        </Box>
    );
}
