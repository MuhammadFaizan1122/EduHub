'use client'

import {
    Box,
    Heading,
    Container,
    Text,
    Stack,
    FormControl,
    FormLabel,
    Input,
    Button,
    useToast,
    Spinner,
    Center,
} from '@chakra-ui/react';
import { useState, useEffect, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Navbar from '@/components/Navbar/Navbar';
import Footer from '@/components/Footer/Footer';
import { api } from '@/lib/api';

function ResetPasswordForm() {
    const searchParams = useSearchParams();
    const [email, setEmail] = useState('');
    const [otp, setOtp] = useState('');
    const [newPassword, setNewPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const toast = useToast();
    const router = useRouter();

    useEffect(() => {
        const emailParam = searchParams.get('email');
        if (emailParam) setEmail(emailParam);
    }, [searchParams]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (newPassword !== confirmPassword) {
            toast({
                title: "Passwords do not match",
                status: "error",
                duration: 3000,
            });
            return;
        }

        setLoading(true);
        try {
            await api.post('/auth/reset-password', { email, otp, newPassword });
            toast({
                title: "Success!",
                description: "Your password has been reset. You can now log in.",
                status: "success",
                duration: 5000,
                isClosable: true,
            });
            router.push('/login');
        } catch (err) {
            toast({
                title: "Error",
                description: err.message || "Failed to reset password. Check your OTP.",
                status: "error",
                duration: 5000,
                isClosable: true,
            });
        } finally {
            setLoading(false);
        }
    };

    return (
        <Box p={8} bg="white" boxShadow="xl" borderRadius="xl" border="1px solid" borderColor="gray.100">
            <Stack spacing={6}>
                <Box textAlign="center">
                    <Heading size="lg" mb={2}>Reset Password</Heading>
                    <Text color="gray.600">Enter the 6-digit code sent to {email || 'your email'} and choose a new password.</Text>
                </Box>

                <form onSubmit={handleSubmit}>
                    <Stack spacing={4}>
                        <FormControl isRequired>
                            <FormLabel>Email Address</FormLabel>
                            <Input
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                readOnly={!!searchParams.get('email')}
                            />
                        </FormControl>

                        <FormControl isRequired>
                            <FormLabel>OTP Code</FormLabel>
                            <Input
                                placeholder="Enter 6-digit code"
                                value={otp}
                                onChange={(e) => setOtp(e.target.value)}
                                maxLength={6}
                                textAlign="center"
                                letterSpacing="1em"
                                fontWeight="bold"
                            />
                        </FormControl>

                        <FormControl isRequired>
                            <FormLabel>New Password</FormLabel>
                            <Input
                                type="password"
                                placeholder="••••••••"
                                value={newPassword}
                                onChange={(e) => setNewPassword(e.target.value)}
                            />
                        </FormControl>

                        <FormControl isRequired>
                            <FormLabel>Confirm New Password</FormLabel>
                            <Input
                                type="password"
                                placeholder="••••••••"
                                value={confirmPassword}
                                onChange={(e) => setConfirmPassword(e.target.value)}
                            />
                        </FormControl>

                        <Button
                            type="submit"
                            colorScheme="purple"
                            size="lg"
                            isLoading={loading}
                            loadingText="Resetting..."
                        >
                            Reset Password
                        </Button>
                    </Stack>
                </form>
            </Stack>
        </Box>
    );
}

export default function ResetPasswordPage() {
    return (
        <Box minH="100vh" display="flex" flexDirection="column">
            <Navbar />
            <Container maxW="container.sm" py={20} flex="1">
                <Suspense fallback={
                    <Center p={10}>
                        <Spinner color="purple.500" size="xl" />
                    </Center>
                }>
                    <ResetPasswordForm />
                </Suspense>
            </Container>
            <Footer />
        </Box>
    );
}
